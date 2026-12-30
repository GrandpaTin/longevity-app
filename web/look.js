// Runs before the first drawing. See src/look.ts.
try {
  var look = (localStorage.getItem('longevity-look') || '').split(' '), root = document.documentElement;
  if (look[0] === 'light' || look[0] === 'dark') root.dataset.appTheme = look[0];
  if (look[1]) root.dataset.text = look[1];
} catch (e) { /* The app sets both itself a moment later. */ }
