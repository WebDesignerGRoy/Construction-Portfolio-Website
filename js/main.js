/* Roca Group — shared site behaviours */

(function () {
  // Mark active nav link based on current path
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  document.querySelectorAll('[data-nav-link]').forEach((el) => {
    const href = el.getAttribute('href');
    if (!href) return;
    const cleaned = href.replace(/\/+$/, '') || '/';
    const isHome = cleaned === '/' || cleaned === '/index.html';
    const here = (path === '/' || path.endsWith('/index.html'));
    if (isHome && here) el.classList.add('is-active');
    else if (!isHome && path.endsWith(cleaned.replace(/^\//, ''))) el.classList.add('is-active');
  });

  // Scroll state for fixed header
  const header = document.querySelector('.site-header');
  if (header) {
    const onScroll = () => {
      if (window.scrollY > 24) header.classList.add('is-scrolled');
      else header.classList.remove('is-scrolled');
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // Mobile nav toggle
  const toggle = document.querySelector('[data-menu-toggle]');
  const menuIconOpen = document.querySelector('[data-menu-icon-open]');
  const menuIconClose = document.querySelector('[data-menu-icon-close]');
  if (toggle && header) {
    toggle.addEventListener('click', () => {
      const open = header.classList.toggle('is-mobile-open');
      toggle.setAttribute('aria-expanded', String(open));
      if (menuIconOpen) menuIconOpen.style.display = open ? 'none' : '';
      if (menuIconClose) menuIconClose.style.display = open ? '' : 'none';
    });
  }

  // Footer year
  const yearEl = document.querySelector('[data-year]');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Toast helper (global)
  window.showToast = function (msg, kind) {
    let host = document.querySelector('.toast-host');
    if (!host) {
      host = document.createElement('div');
      host.className = 'toast-host';
      document.body.appendChild(host);
    }
    const t = document.createElement('div');
    t.className = 'toast' + (kind ? ' toast--' + kind : '');
    t.textContent = msg;
    host.appendChild(t);
    setTimeout(() => { t.style.opacity = '0'; t.style.transition = 'opacity 200ms'; }, 2800);
    setTimeout(() => t.remove(), 3100);
  };
})();
