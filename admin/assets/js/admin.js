(() => {
    'use strict';

    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    const openButton = document.getElementById('sidebar-open');
    const closeButton = document.getElementById('sidebar-close');

    const setSidebarOpen = (open) => {
        if (!sidebar || !overlay) return;
        sidebar.classList.toggle('is-open', open);
        overlay.classList.toggle('hidden', !open);
        overlay.setAttribute('aria-hidden', String(!open));
        if (open) closeButton?.focus();
        else openButton?.focus();
    };

    openButton?.addEventListener('click', () => setSidebarOpen(true));
    closeButton?.addEventListener('click', () => setSidebarOpen(false));
    overlay?.addEventListener('click', () => setSidebarOpen(false));

    const closeMenus = (except = null) => {
        document.querySelectorAll('[data-dropdown]').forEach((button) => {
            const menu = document.getElementById(button.dataset.dropdown);
            if (!menu || menu === except) return;
            menu.classList.add('hidden');
            button.setAttribute('aria-expanded', 'false');
            button.querySelector('svg:last-child')?.classList.remove('rotate-180');
        });

        const languageMenu = document.getElementById('lang-menu');
        const languageToggle = document.getElementById('lang-toggle');
        if (languageMenu && languageMenu !== except) {
            languageMenu.classList.add('hidden');
            languageToggle?.setAttribute('aria-expanded', 'false');
        }
    };

    document.querySelectorAll('[data-dropdown]').forEach((button) => {
        const menu = document.getElementById(button.dataset.dropdown);
        if (!menu) return;

        // Keep the active section expanded after page navigation.
        if (menu.querySelector('a.bg-brand\\/10, a.text-brand')) {
            menu.classList.remove('hidden');
            button.setAttribute('aria-expanded', 'true');
            button.querySelector('svg:last-child')?.classList.add('rotate-180');
        } else {
            button.setAttribute('aria-expanded', 'false');
        }

        button.addEventListener('click', () => {
            const opening = menu.classList.contains('hidden');
            closeMenus(menu);
            menu.classList.toggle('hidden', !opening);
            button.setAttribute('aria-expanded', String(opening));
            button.querySelector('svg:last-child')?.classList.toggle('rotate-180', opening);
        });
    });

    const languageToggle = document.getElementById('lang-toggle');
    const languageMenu = document.getElementById('lang-menu');
    const languageLinks = Array.from(document.querySelectorAll('[data-admin-language]'));

    const selectEditorLanguage = (code, activateTab) => {
        if (!/^(en|fr|es|de)$/.test(code)) return;
        try { window.localStorage.setItem('admin-editor-language', code); } catch (_) {}

        const label = languageToggle?.querySelector('span');
        if (label) label.textContent = code.toUpperCase();

        languageLinks.forEach((link) => {
            const selected = link.dataset.adminLanguage === code;
            link.classList.toggle('bg-brand/10', selected);
            link.classList.toggle('text-brand', selected);
            link.classList.toggle('font-medium', selected);
            link.setAttribute('aria-current', selected ? 'true' : 'false');
        });

        if (activateTab) {
            const tab = document.querySelector(`.lang-tab[data-lang="${code}"]`);
            tab?.click();
        }
    };

    let preferredLanguage = '';
    try { preferredLanguage = window.localStorage.getItem('admin-editor-language') || ''; } catch (_) {}
    if (preferredLanguage) selectEditorLanguage(preferredLanguage, true);

    languageToggle?.addEventListener('click', () => {
        if (!languageMenu) return;
        const opening = languageMenu.classList.contains('hidden');
        closeMenus(languageMenu);
        languageMenu.classList.toggle('hidden', !opening);
        languageToggle.setAttribute('aria-expanded', String(opening));
    });

    languageLinks.forEach((link) => {
        link.addEventListener('click', (event) => {
            event.preventDefault();
            selectEditorLanguage(link.dataset.adminLanguage, true);
            closeMenus();
        });
    });

    document.addEventListener('click', (event) => {
        if (!event.target.closest('[data-dropdown], #lang-toggle, #lang-menu')) closeMenus();
    });

    document.addEventListener('keydown', (event) => {
        if (event.key !== 'Escape') return;
        closeMenus();
        if (sidebar?.classList.contains('is-open')) setSidebarOpen(false);
    });

    sidebar?.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            if (window.matchMedia('(max-width: 1023px)').matches) setSidebarOpen(false);
        });
    });

    const confirmation = document.getElementById('admin-confirmation');
    const confirmationTitle = document.getElementById('admin-confirm-title');
    const confirmationMessage = document.getElementById('admin-confirm-message');
    const confirmationSubmit = document.getElementById('admin-confirm-submit');
    let pendingConfirmationForm = null;
    let pendingConfirmationTrigger = null;
    let confirmationReturnFocus = null;

    const closeConfirmation = () => {
        if (!confirmation) return;
        confirmation.classList.add('hidden');
        confirmation.classList.remove('flex');
        confirmation.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('modal-open');
        pendingConfirmationForm = null;
        pendingConfirmationTrigger = null;
        confirmationReturnFocus?.focus?.();
        confirmationReturnFocus = null;
    };

    document.addEventListener('submit', (event) => {
        const form = event.target;
        if (!(form instanceof HTMLFormElement) || form.dataset.confirmed === 'true') return;
        const trigger = form.matches('form[data-confirm-title]') ? form : event.submitter?.closest?.('[data-confirm-title]');
        if (!trigger) return;
        if (!confirmation || !confirmationSubmit) return;

        event.preventDefault();
        pendingConfirmationForm = form;
        pendingConfirmationTrigger = trigger;
        confirmationReturnFocus = trigger instanceof HTMLElement ? trigger : document.activeElement;
        confirmationTitle.textContent = trigger.dataset.confirmTitle || 'Confirm this action';
        confirmationMessage.textContent = trigger.dataset.confirmMessage || 'Are you sure you want to continue?';
        confirmationSubmit.textContent = trigger.dataset.confirmLabel || 'Continue';
        confirmationSubmit.className = trigger.dataset.confirmKind === 'danger'
            ? 'admin-button admin-button-danger'
            : 'admin-button admin-button-primary';
        confirmation.classList.remove('hidden');
        confirmation.classList.add('flex');
        confirmation.setAttribute('aria-hidden', 'false');
        document.body.classList.add('modal-open');
        confirmationSubmit.focus();
    });

    confirmation?.querySelectorAll('[data-confirm-cancel]').forEach((button) => button.addEventListener('click', closeConfirmation));
    confirmationSubmit?.addEventListener('click', () => {
        const form = pendingConfirmationForm;
        if (!form) return;
        const trigger = pendingConfirmationTrigger;
        form.dataset.confirmed = 'true';
        closeConfirmation();
        if (typeof form.requestSubmit === 'function') form.requestSubmit(trigger instanceof HTMLElement && trigger.form === form ? trigger : undefined);
        else HTMLFormElement.prototype.submit.call(form);
    });
    confirmation?.addEventListener('click', (event) => {
        if (event.target === confirmation) closeConfirmation();
    });
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && confirmation && !confirmation.classList.contains('hidden')) closeConfirmation();
    });
})();
