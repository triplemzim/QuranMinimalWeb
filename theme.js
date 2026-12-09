(function () {
  'use strict';
  const key = 'quranminimal-color-theme';
  const root = document.documentElement;
  const media = window.matchMedia('(prefers-color-scheme: dark)');
  let preference = 'system';
  try { const saved = localStorage.getItem(key); if (saved === 'light' || saved === 'dark') preference = saved; } catch (_) {}
  function apply() {
    const theme = preference === 'system' ? (media.matches ? 'dark' : 'light') : preference;
    root.dataset.theme = theme;
    root.dataset.themePreference = preference;
    root.style.colorScheme = theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = theme === 'dark' ? '#152323' : '#FAF9F5';
    document.querySelectorAll('[data-theme-choice]').forEach(item => item.setAttribute('aria-checked', String(item.dataset.themeChoice === preference)));
  }
  apply();
  if (media.addEventListener) media.addEventListener('change', apply); else media.addListener(apply);
  document.addEventListener('DOMContentLoaded', function () {
    const trigger = document.getElementById('theme-trigger');
    const menu = document.getElementById('theme-menu');
    if (!trigger || !menu) return;
    const items = [...menu.querySelectorAll('[data-theme-choice]')];
    apply();
    function close(returnFocus) { menu.hidden = true; trigger.setAttribute('aria-expanded', 'false'); if (returnFocus) trigger.focus(); }
    function open(index) { menu.hidden = false; trigger.setAttribute('aria-expanded', 'true'); items[index ?? items.findIndex(item => item.dataset.themeChoice === preference)].focus(); }
    trigger.addEventListener('click', () => menu.hidden ? open() : close(true));
    trigger.addEventListener('keydown', event => {
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') { event.preventDefault(); open(event.key === 'ArrowDown' ? 0 : items.length - 1); }
    });
    menu.addEventListener('keydown', event => {
      const current = items.indexOf(document.activeElement);
      let next;
      if (event.key === 'ArrowDown') next = (current + 1) % items.length;
      if (event.key === 'ArrowUp') next = (current - 1 + items.length) % items.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = items.length - 1;
      if (next !== undefined) { event.preventDefault(); items[next].focus(); }
      if (event.key === 'Escape') { event.preventDefault(); close(true); }
      if (event.key === 'Tab') close(false);
    });
    items.forEach(item => item.addEventListener('click', () => {
      preference = item.dataset.themeChoice;
      try { if (preference === 'system') localStorage.removeItem(key); else localStorage.setItem(key, preference); } catch (_) {}
      apply(); close(true);
    }));
    document.addEventListener('click', event => { if (!menu.hidden && !event.target.closest('.theme-picker')) close(false); });
    document.addEventListener('focusin', event => { if (!menu.hidden && !event.target.closest('.theme-picker')) close(false); });
  });
})();
