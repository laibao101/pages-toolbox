// Read release metadata from each tool, so the directory follows future releases.
(() => {
  const sources = [
    ['alarm', 'https://laibao101.github.io/vivo-alarm-download/versions.json', true],
    ['widget', 'https://laibao101.github.io/vivo-shift-widget-download/version.json', false],
    ['epd', 'https://laibao101.github.io/hema-shift-calendar-web/version.json', false],
  ];
  sources.forEach(async ([id, url, history]) => {
    const badge = document.querySelector(`[data-version="${id}"]`);
    if (!badge) return;
    try {
      const response = await fetch(url, { cache: 'no-store', signal: AbortSignal.timeout(8000) });
      if (!response.ok) throw new Error('Version metadata unavailable');
      const data = await response.json();
      const release = history ? data[0] : data;
      const version = release && release.versionName;
      if (typeof version !== 'string' || !/^\d+(?:\.\d+){1,3}(?:[-+][A-Za-z0-9.-]+)?$/.test(version)) {
        throw new Error('Invalid version');
      }
      badge.textContent = 'v' + version;
      badge.setAttribute('aria-label', (id === 'epd' ? '网页版本 ' : '当前版本 ') + version);
    } catch {
      // Keep a readable release snapshot when offline or a tool is unavailable.
      badge.title = '暂时无法核对最新版本，显示上次已确认的版本';
    }
  });
})();
