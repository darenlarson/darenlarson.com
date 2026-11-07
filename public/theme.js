// Runs in <head> before first paint: apply a saved light/dark choice so the page doesn't flash.
try {
  var t = localStorage.getItem('theme');
  if (t === 'light' || t === 'dark') document.documentElement.dataset.theme = t;
} catch (e) {}
