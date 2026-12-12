const langs = ['ru','kk','en'];
function read(key) { try { return localStorage.getItem(key); } catch { return null; } }
function save(key,value) { try { localStorage.setItem(key,value); } catch {} }
function show(lang) {
  document.documentElement.lang = lang;
  for (const panel of document.querySelectorAll('[data-language]')) {
    panel.hidden = panel.lang !== lang;
    panel.querySelector('select').value = panel.lang;
    if (!panel.hidden) document.title = panel.querySelector('h1').textContent + ' · TRON';
  }
}
const url = new URL(location.href);
const selected = [url.searchParams.get('lang'),read('lang'),navigator.language.split('-')[0],'ru'].find(l => langs.includes(l));
show(selected);
save('lang',selected);
if (read('theme')) document.documentElement.style.colorScheme = read('theme');
document.addEventListener('change', e => {
  if (!e.target.matches('select')) return;
  const lang = e.target.value;
  show(lang); save('lang',lang); url.searchParams.set('lang',lang); history.replaceState(null,'',url);
});
document.addEventListener('click', async e => {
  if (e.target.matches('[data-theme]')) {
    const theme = document.documentElement.style.colorScheme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    document.documentElement.style.colorScheme = theme === 'dark' ? 'light' : 'dark';
    save('theme',document.documentElement.style.colorScheme);
  }
  if (e.target.matches('[data-copy]')) {
    try { await navigator.clipboard.writeText('support.mytron@gmail.com'); e.target.textContent = {ru:'Скопировано',kk:'Көшірілді',en:'Copied'}[document.documentElement.lang]; }
    catch { window.prompt('Email','support.mytron@gmail.com'); }
  }
});
