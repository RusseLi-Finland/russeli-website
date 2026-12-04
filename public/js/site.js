(function () {
  const body = document.body;
  const root = document.documentElement;
  const safeStorage = {
    get(key) { try { return window.localStorage.getItem(key); } catch (_) { return null; } },
    set(key, value) { try { window.localStorage.setItem(key, value); } catch (_) {} }
  };
  const params = new URLSearchParams(window.location.search);
  const requested = params.get('lang');
  const stored = safeStorage.get('russeli-lang');
  const initial = requested === 'en' || requested === 'fi' ? requested : (stored || 'fi');

  function setLang(lang) {
    const selected = lang === 'en' ? 'en' : 'fi';
    body.classList.toggle('en', selected === 'en');
    root.lang = selected;
    const title = document.querySelector('title');
    if (title) title.textContent = title.dataset[selected === 'en' ? 'titleEn' : 'titleFi'] || title.textContent;
    document.querySelectorAll('[data-aria-fi][data-aria-en]').forEach((el) => {
      el.setAttribute('aria-label', el.dataset[selected === 'en' ? 'ariaEn' : 'ariaFi']);
    });
    safeStorage.set('russeli-lang', selected);
    document.querySelectorAll('[data-lang]').forEach((button) => {
      const active = button.dataset.lang === selected;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }
  setLang(initial);
  document.querySelectorAll('[data-lang]').forEach((button) => {
    button.addEventListener('click', () => setLang(button.dataset.lang));
  });

  const toggle = document.querySelector('.mobile-toggle');
  const nav = document.querySelector('.navlinks');
  function closeMenu() {
    if (!toggle || !nav) return;
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        closeMenu();
        toggle.focus();
      }
    });
    document.addEventListener('click', (event) => {
      if (!nav.contains(event.target) && !toggle.contains(event.target)) closeMenu();
    });
  }

  const intro = document.getElementById('brand-intro');
  if (intro) {
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const seen = safeStorage.get('russeli-intro-seen');
    if (reduceMotion || seen) intro.remove();
    else {
      safeStorage.set('russeli-intro-seen', '1');
      window.setTimeout(() => intro.classList.add('is-leaving'), 1900);
      window.setTimeout(() => intro.remove(), 2500);
    }
  }
  document.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });
})();
