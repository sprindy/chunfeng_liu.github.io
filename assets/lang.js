(() => {
  const STORAGE_KEY = 'site-lang';
  const root = document.documentElement;

  const getLang = () => {
    try {
      return localStorage.getItem(STORAGE_KEY) === 'zh' ? 'zh' : 'en';
    } catch {
      return root.dataset.lang === 'zh' ? 'zh' : 'en';
    }
  };

  const applyLang = (lang, persist = false) => {
    const isZh = lang === 'zh';
    root.dataset.lang = isZh ? 'zh' : 'en';
    root.lang = isZh ? 'zh-CN' : 'en';

    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, isZh ? 'zh' : 'en');
      } catch {
        // Ignore storage errors in private browsing modes.
      }
    }

    const titleAttr = isZh ? root.dataset.titleZh : root.dataset.titleEn;
    if (titleAttr) document.title = titleAttr;

    for (const el of document.querySelectorAll('[data-i18n-zh]')) {
      if (el.dataset.i18nEn === undefined) el.dataset.i18nEn = el.textContent;
      el.textContent = isZh ? el.dataset.i18nZh : el.dataset.i18nEn;
    }

    for (const el of document.querySelectorAll('[data-placeholder-zh]')) {
      if (el.dataset.placeholderEn === undefined) el.dataset.placeholderEn = el.getAttribute('placeholder') || '';
      el.setAttribute('placeholder', isZh ? el.dataset.placeholderZh : el.dataset.placeholderEn);
    }

    for (const el of document.querySelectorAll('[data-aria-label-zh]')) {
      if (el.dataset.ariaLabelEn === undefined) el.dataset.ariaLabelEn = el.getAttribute('aria-label') || '';
      el.setAttribute('aria-label', isZh ? el.dataset.ariaLabelZh : el.dataset.ariaLabelEn);
    }

    for (const btn of document.querySelectorAll('[data-lang-toggle]')) {
      btn.textContent = isZh ? 'EN' : '中文';
      btn.setAttribute('aria-label', isZh ? 'Switch language to English' : '切换为中文');
      btn.setAttribute('aria-pressed', String(isZh));
    }

    window.dispatchEvent(new CustomEvent('site:langchange', { detail: { lang: isZh ? 'zh' : 'en' } }));
  };

  applyLang(getLang(), false);

  for (const btn of document.querySelectorAll('[data-lang-toggle]')) {
    btn.addEventListener('click', () => {
      applyLang(root.dataset.lang === 'zh' ? 'en' : 'zh', true);
    });
  }
})();
