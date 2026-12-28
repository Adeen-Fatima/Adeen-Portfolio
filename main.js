(function () {
  'use strict';

  // Replace with your real email before submitting
  const CONTACT_EMAIL = 'adeenfatima2121@gmail.com';

  function initNav() {
    const toggle = document.querySelector('.nav-toggle');
    const nav = document.getElementById('site-nav');
    const links = nav ? [...nav.querySelectorAll('a[href^="#"]')] : [];
    if (!toggle || !nav) return;

    const setOpen = (open) => {
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.textContent = open ? 'Close' : 'Menu';
    };

    toggle.addEventListener('click', () => setOpen(!nav.classList.contains('is-open')));
    nav.addEventListener('click', (e) => {
      if (e.target.closest('a')) setOpen(false);
    });

    // Update active link as user scrolls
    const sections = links.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
    const updateActive = () => {
      const pos = window.scrollY + 140;
      let currentId = sections[0]?.id || 'home';
      for (const sec of sections) {
        if (sec.offsetTop <= pos) currentId = sec.id;
      }
      links.forEach((a) => {
        if (a.getAttribute('href') === '#' + currentId) {
          a.setAttribute('aria-current', 'true');
        } else {
          a.removeAttribute('aria-current');
        }
      });
    };
    window.addEventListener('scroll', updateActive, { passive: true });
    updateActive();
  }

  function initFilters() {
    const btns = [...document.querySelectorAll('[data-filter]')];
    const cards = [...document.querySelectorAll('[data-category]')];
    const status = document.getElementById('filter-status');
    const empty = document.getElementById('no-results');
    const reset = document.getElementById('reset-filter');
    if (!btns.length || !cards.length) return;

    const apply = (filter) => {
      let shown = 0;
      btns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === filter)));
      cards.forEach((card) => {
        const cats = card.dataset.category.split(' ');
        const match = filter === 'all' || cats.includes(filter);
        card.hidden = !match;
        if (match) shown++;
      });
      if (empty) empty.hidden = shown !== 0;
      if (status) {
        status.textContent = shown === 0
          ? 'No projects match this filter.'
          : `Showing ${shown} ${shown === 1 ? 'project' : 'projects'}.`;
      }
    };

    btns.forEach((b) => b.addEventListener('click', () => apply(b.dataset.filter)));
    reset?.addEventListener('click', () => apply('all'));
  }

  function initJournal() {
    const entries = [...document.querySelectorAll('.journal-entry')];
    document.getElementById('expand-all')?.addEventListener('click', () => entries.forEach((d) => (d.open = true)));
    document.getElementById('collapse-all')?.addEventListener('click', () => entries.forEach((d) => (d.open = false)));
  }

  function initContact() {
    const form = document.getElementById('contact-form');
    const status = document.getElementById('form-status');
    if (!form || !status) return;

    const checks = {
      name: (v) => (v.trim().length >= 2 ? '' : 'Enter at least 2 characters.'),
      email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Enter a valid email.'),
      subject: (v) => (v.trim().length >= 3 ? '' : 'Enter a subject.'),
      message: (v) => (v.trim().length >= 10 ? '' : 'Write at least 10 characters.')
    };

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let firstBad = null;
      for (const [name, fn] of Object.entries(checks)) {
        const field = form.elements[name];
        const msg = fn(field.value);
        document.getElementById(name + '-error').textContent = msg;
        field.setAttribute('aria-invalid', String(Boolean(msg)));
        if (msg && !firstBad) firstBad = field;
      }
      if (firstBad) {
        status.className = 'form-status is-error';
        status.textContent = 'Fix the highlighted fields (your text is kept).';
        firstBad.focus();
        return;
      }
      const subject = encodeURIComponent(form.elements.subject.value.trim());
      const body = encodeURIComponent(
        `From: ${form.elements.name.value.trim()} (${form.elements.email.value.trim()})\n\n${form.elements.message.value.trim()}`
      );
      status.className = 'form-status is-success';
      status.textContent = 'Demo draft prepared — no message was sent by this page.';
      window.location.href = `mailto:${encodeURIComponent(CONTACT_EMAIL)}?subject=${subject}&body=${body}`;
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-year]').forEach((el) => (el.textContent = String(new Date().getFullYear())));
    document.querySelectorAll('[data-print]').forEach((b) => b.addEventListener('click', () => window.print()));
    const topBtn = document.getElementById('back-to-top');
    if (topBtn) {
      const onScroll = () => (topBtn.hidden = window.scrollY < 500);
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }
    initNav();
    initFilters();
    initJournal();
    initContact();
  });
})();
