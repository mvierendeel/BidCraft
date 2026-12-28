/* Light or dark, on every page of the website and in the app. The choice is kept in this browser, in the same place where the app keeps it. Without a choice the device decides. */
(() => {
  'use strict';
  const KEY = 'bidcraft-page', root = document.documentElement, light = matchMedia('(prefers-color-scheme:light)'), kept = () => { try { const v = localStorage.getItem(KEY); return v === 'light' || v === 'dark' ? v : ''; } catch (e) { return ''; } };
  let chosen = '';   // for a browser that keeps nothing
  const button = () => document.getElementById('theme'), show = () => { root.dataset.page = kept() || chosen || (light.matches ? 'light' : 'dark'); const b = button(); if (b) { b.hidden = false; b.setAttribute('aria-label', root.dataset.page === 'dark' ? 'Light theme' : 'Dark theme'); } };
  show();
  document.addEventListener('DOMContentLoaded', () => { const b = button(); if (!b) return; show(); b.addEventListener('click', () => { chosen = root.dataset.page === 'dark' ? 'light' : 'dark'; try { localStorage.setItem(KEY, chosen); } catch (e) { /* storage is off */ } show(); }); light.addEventListener('change', show); addEventListener('pageshow', show); addEventListener('storage', show); });
})();
