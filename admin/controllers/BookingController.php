<?php
/**
 * Booking Controller
 * Handles booking management operations
 */

namespace FunnyExcursions\Admin\Controllers;

use FunnyExcursions\Admin\Core\Database;
use FunnyExcursions\Admin\Core\Flash;
use FunnyExcursions\Admin\Core\Auth;
use FunnyExcursions\Admin\Core\Csrf;
use FunnyExcursions\Admin\Core\Helpers;

class BookingController
{
    private $validStatuses = ['pending', 'confirmed', 'cancelled', 'completed'];
    
    public function __construct()
    {
        Auth::requireRole('super_admin', 'admin', 'editor');
    }
    
    /**
     * List bookings with filters and pagination
     */
    public function index(): void
    {
        $page = max(1, (int)($_GET['page'] ?? 1));
        $perPage = 20;
        $status = $_GET['status'] ?? '';
        $search = trim($_GET['search'] ?? '');
        
        $where = '1=1';
        $params = [];
        
        if ($status && in_array($status, $this->validStatuses)) {
            $where .= ' AND b.status = :status';
            $params['status'] = $status;
        }
        
        if ($search) {
            $where .= ' AND (
                b.reference LIKE :search 
                OR b.customer_name LIKE :search 
                OR b.customer_email LIKE :search 
                OR b.customer_phone LIKE :search
                OR b.product_title LIKE :search
            )';
            $params['search'] = "%{$search}%";
        }
        
        // Get total count
        $total = (int)Database::fetchColumn(
            "SELECT COUNT(*) FROM booking_requests b WHERE {$where}",
            $params
        );
        
        // Get bookings
        $offset = ($page - 1) * $perPage;
        $bookings = Database::fetchAll(
            "SELECT b.* FROM booking_requests b WHERE {$where} ORDER BY b.created_at DESC LIMIT {$perPage} OFFSET {$offset}",
            $params
        );
        
        $title = 'Bookings';
        $currentPage = 'bookings';
        $description = 'View and manage customer booking requests';
        $exportParams = [];
        if ($search !== '') $exportParams['search'] = $search;
        if (in_array($status, $this->validStatuses, true)) $exportParams['status'] = $status;
        $headerActions = '<a href="' . route('exports/bookings', $exportParams) . '" class="border border-line bg-white text-ink px-4 py-2 rounded-xl font-medium hover:bg-mist transition">Export CSV</a>';
        ob_start();
        require __DIR__ . '/../views/bookings/list.php';
        $content = ob_get_clean();
        require __DIR__ . '/../views/layouts/main.php';
    }
    
    /**
     * View booking details
     */
    public function view(string $id): void
    {
        $booking = Database::fetch(
            "SELECT b.* FROM booking_requests b WHERE b.id = :id",
            ['id' => $id]
        );
        
        if (!$booking) {
            http_response_code(404);
            exit('Booking not found');
        }
        
        // Get status history
        $history = Database::fetchAll(
            "SELECT bh.*, u.username FROM booking_request_history bh
             LEFT JOIN admin_users u ON bh.changed_by = u.id
             WHERE bh.booking_id = :id ORDER BY bh.created_at ASC",
            ['id' => $id]
        );
        
        $title = 'Booking Details';
        $currentPage = 'bookings';
        $description = 'Review and update this booking request';
        ob_start();
        require __DIR__ . '/../views/bookings/view.php';
        $content = ob_get_clean();
        require __DIR__ . '/../views/layouts/main.php';
    }

    /** Permanently remove a booking request and its status history. */
    public function delete(string $id): void
    {
        if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
            http_response_code(405);
            exit('Method not allowed');
        }

        Csrf::requireValid();
        Auth::requireRole('super_admin', 'admin');

        $booking = Database::fetch(
            'SELECT id, reference FROM booking_requests WHERE id = :id',
            ['id' => $id]
        );
        if (!$booking) {
            Flash::error('Booking not found.');
            Helpers::redirect(route('bookings'));
        }

        try {
            Database::beginTransaction();
            Database::delete('booking_request_history', 'booking_id = :id', ['id' => $id]);
            Database::delete('booking_requests', 'id = :id', ['id' => $id]);
            Database::commit();

            Flash::success('Booking ' . $booking['reference'] . ' permanently deleted.');
        } catch (\Throwable $e) {
            Database::rollBack();
            error_log('Booking deletion failed: ' . $e->getMessage());
            Flash::error('Could not delete this booking. Please try again.');
        }

        Helpers::redirect(route('bookings'));
    }
    
    /**
     * Update booking status
     */
    public function updateStatus(string $id): void
    {
        if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
            http_response_code(405);
            exit('Method not allowed');
        }
        
        Csrf::requireValid();
        
        $booking = Database::fetch("SELECT * FROM booking_requests WHERE id = :id", ['id' => $id]);
        
        if (!$booking) {
            http_response_code(404);
            exit('Booking not found');
        }
        
        $newStatus = $_POST['status'] ?? '';
        $notes = trim($_POST['notes'] ?? '');
        
        if (!in_array($newStatus, $this->validStatuses)) {
            Flash::error('Invalid status');
            Helpers::redirect(route('bookings/{id}', ['id' => $id]));
        }
        
        if ($newStatus === $booking['status']) {
            Flash::warning('Status is already ' . ucfirst($newStatus));
            Helpers::redirect(route('bookings/{id}', ['id' => $id]));
        }
        
        try {
            Database::beginTransaction();
            
            // Update booking status
            Database::update('booking_requests', ['status' => $newStatus], 'id = :id', ['id' => $id]);
            
            // Add to history
            Database::insert('booking_request_history', [
                'booking_id' => $id,
                'status' => $newStatus,
                'notes' => $notes,
                'changed_by' => Auth::id(),
            ]);
            
            Database::commit();
            
            Flash::success('Booking status updated to ' . ucfirst($newStatus));
            Helpers::redirect(route('bookings/{id}', ['id' => $id]));
            
        } catch (\Exception $e) {
            Database::rollBack();
            Flash::error('Failed to update status: ' . $e->getMessage());
            Helpers::redirect(route('bookings/{id}', ['id' => $id]));
        }
    }
}
