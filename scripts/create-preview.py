from pathlib import Path
import base64

root = Path(__file__).resolve().parents[1]
css = (root / 'src' / 'styles' / 'app.css').read_text(encoding='utf-8')
logo = base64.b64encode((root / 'public' / 'images' / 'nexoria-logo.svg').read_bytes()).decode('ascii')
icon = base64.b64encode((root / 'public' / 'icons' / 'nexoria-app-icon.svg').read_bytes()).decode('ascii')

html = r'''<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#071a31">
<title>Nexoria – App-Hülle Vorschau</title>
<style>
''' + css + r'''
/* Preview-only layout support */
.skip-link{position:fixed;left:12px;top:10px;z-index:99;transform:translateY(-160%);padding:10px 14px;border-radius:10px;background:var(--gold);color:#071a31;font-weight:800}
.skip-link:focus{transform:translateY(0)}
</style>
</head>
<body>
<a class="skip-link" href="#main-content">Zum Inhalt springen</a>
<div class="app-shell">
<aside class="sidebar" aria-label="Hauptnavigation">
 <button class="brand-lockup" data-page="start" aria-label="Nexoria Startseite">
  <img class="brand-icon" alt="" src="data:image/svg+xml;base64,''' + icon + r'''">
  <span class="brand-copy"><strong>NEXORIA</strong><small>WISSEN · DENKEN · LERNEN</small></span>
 </button>
 <div class="sidebar-caption">DEIN LERNRAUM</div>
 <nav class="nav-list" aria-label="Hauptnavigation">
  <button class="nav-item is-active" data-page="start" aria-current="page"><span aria-hidden="true">⌂</span><span>Start</span><i class="nav-active-indicator"></i></button>
  <button class="nav-item" data-page="wissen"><span aria-hidden="true">▤</span><span>Wissen</span></button>
  <button class="nav-item" data-page="denken"><span aria-hidden="true">◉</span><span>Denken</span></button>
  <button class="nav-item" data-page="lernen"><span aria-hidden="true">⌑</span><span>Lernen</span></button>
  <button class="nav-item" data-page="profil"><span aria-hidden="true">◎</span><span>Profil</span></button>
 </nav>
 <div class="sidebar-bottom">
  <div class="sidebar-note"><span aria-hidden="true">◈</span><span>Deine Angaben bleiben auf diesem Gerät.</span></div>
  <button class="mini-profile" data-page="profil"><span class="avatar avatar-small" id="sidebar-avatar">🧭</span><span class="mini-profile-copy"><strong id="sidebar-name">Dein Profil</strong><small>Persönliche Einstellungen</small></span><span aria-hidden="true">›</span></button>
 </div>
</aside>
<div class="main-column">
 <header class="topbar">
  <div class="topbar-brand"><img alt="" src="data:image/svg+xml;base64,''' + icon + r'''"><span>NEXORIA</span></div>
  <div class="topbar-right"><span class="connection-pill" id="connection-pill"><i class="connection-dot"></i><span id="connection-label">LOKAL FIRST</span></span><button class="topbar-profile" data-page="profil" aria-label="Profil öffnen"><span class="avatar avatar-top" id="top-avatar">🧭</span></button></div>
 </header>
 <main class="main-content" id="main-content" tabindex="-1"></main>
 <footer class="app-footer"><span>NEXORIA <span class="footer-separator">·</span> WISSEN · DENKEN · LERNEN · ENTDECKEN</span><span><span aria-hidden="true">◈</span> Lokal auf diesem Gerät</span></footer>
</div>
<nav class="mobile-nav" aria-label="Hauptnavigation">
 <button class="mobile-nav-item is-active" data-page="start" aria-current="page"><span aria-hidden="true">⌂</span><span>Start</span></button>
 <button class="mobile-nav-item" data-page="wissen"><span aria-hidden="true">▤</span><span>Wissen</span></button>
 <button class="mobile-nav-item" data-page="denken"><span aria-hidden="true">◉</span><span>Denken</span></button>
 <button class="mobile-nav-item" data-page="lernen"><span aria-hidden="true">⌑</span><span>Lernen</span></button>
 <button class="mobile-nav-item" data-page="profil"><span aria-hidden="true">◎</span><span>Profil</span></button>
</nav>
</div>
<script>
(() => {
 const KEY = 'nexoria.profile.v1';
 const defaults = { schemaVersion: 1, name: '', avatar: '🧭', theme: 'dark', textScale: 'normal' };
 const avatars = ['🧭','🚀','🦊','🐬','🦉','🐼','🦁','🐢','🦋','🐙','🌟','🎨'];
 const main = document.getElementById('main-content');
 let profile = {...defaults};
 try { const saved = JSON.parse(localStorage.getItem(KEY) || 'null'); if (saved && typeof saved === 'object') profile = {...defaults, name: typeof saved.name === 'string' ? saved.name.slice(0,24) : '', avatar: avatars.includes(saved.avatar) ? saved.avatar : defaults.avatar, theme: ['dark','light','system'].includes(saved.theme) ? saved.theme : defaults.theme, textScale: ['normal','large','largest'].includes(saved.textScale) ? saved.textScale : defaults.textScale}; } catch {}
 let active = ['start','wissen','denken','lernen','profil'].includes(location.hash.slice(1)) ? location.hash.slice(1) : 'start';
 let storageAvailable = true;
 const meta = {
  wissen: ['Wissenswelten','Entdecke Themen, erweitere dein Wissen und verstehe Zusammenhänge.','Deine Wissenswelten','Die Wissensbereiche werden als eigenständige, erweiterbare Sammlung angelegt. Hier findest du später Themen, Aufgaben und verständliche Erklärungen.','▤'],
  denken: ['Denkraum','Logik, Muster, Strategie und knifflige Herausforderungen.','Dein Denkraum','Hier entstehen Logikaufgaben, Muster, Rätselketten und strategische Herausforderungen. Jede Aufgabe wird später mit einer nachvollziehbaren Erklärung ergänzt.','◉'],
  lernen: ['Lernakademie','Lernziele, Themen und Übungen – passend zu deinem Lernstand.','Deine Lernakademie','Hier werden künftig Lerngebiete, Themen und Lernziele gebündelt. Die Inhalte können schrittweise ergänzt und an deinen Lernstand angepasst werden.','⌑']
 };
 function save(){ try { localStorage.setItem(KEY, JSON.stringify(profile)); storageAvailable=true; } catch { storageAvailable=false; } }
 function applyPrefs(){
  const light = profile.theme === 'light' || (profile.theme === 'system' && matchMedia('(prefers-color-scheme: light)').matches);
  document.documentElement.dataset.theme = light ? 'light' : 'dark';
  document.querySelector('meta[name=\"theme-color\"]')?.setAttribute('content', light ? '#f2f6f9' : '#071a31');
  document.documentElement.dataset.textScale = profile.textScale;
 }
 function updateChrome(){
  document.getElementById('sidebar-avatar').textContent = profile.avatar;
  document.getElementById('top-avatar').textContent = profile.avatar;
  document.getElementById('sidebar-name').textContent = profile.name.trim() || 'Dein Profil';
  const pill=document.getElementById('connection-pill');
  const offline=!navigator.onLine;
  pill.classList.toggle('is-offline',offline);
  document.getElementById('connection-label').textContent=offline?'OFFLINE':'LOKAL FIRST';
 }
 function emptyPage(id){ const m=meta[id]; return `<div class="page-heading"><div class="eyebrow">NEXORIA / ${id.toUpperCase()}</div><h1>${m[0]}</h1><p>${m[1]}</p></div><section class="empty-panel"><div class="empty-icon" aria-hidden="true">${m[4]}</div><div class="empty-copy"><div class="empty-kicker">BEREICH WIRD AUFGEBAUT</div><h2>${m[2]}</h2><p>${m[3]}</p><span class="coming-soon"><span></span> Inhalte folgen schrittweise</span></div></section>`; }
 function startPage(){
  const name=profile.name.trim();
  return `<div class="start-page"><section class="welcome-row"><div><div class="eyebrow">WILLKOMMEN</div><h1 id="welcome-title">${name ? 'Hallo, '+escapeText(name)+'.' : 'Willkommen bei Nexoria.'}</h1><p>Hier beginnt dein nächster Gedanke.</p></div><button class="welcome-avatar" data-page="profil" aria-label="Profil und Einstellungen öffnen"><span>${profile.avatar}</span><small>Profil</small></button></section><section class="brand-stage" aria-label="Nexoria – Wissen, Denken, Lernen, Entdecken"><div class="brand-stage-glow" aria-hidden="true"></div><img class="hero-logo" alt="Nexoria – Wissen, Denken, Lernen, Entdecken" src="data:image/svg+xml;base64,''' + logo + r'''"></section><div class="section-title-row"><div><div class="eyebrow">DEIN ÜBERBLICK</div><h2>Dein Lernraum entsteht.</h2></div><span class="setup-pill">GRUNDGERÜST AKTIV</span></div><div class="home-grid"><section class="home-card continue-card"><div class="home-card-icon" aria-hidden="true">✧</div><div class="home-card-content"><span class="card-overline">WEITERLERNEN</span><h3>Dein nächster Schritt</h3><p>Sobald Lerninhalte bereitstehen, kannst du hier direkt weitermachen.</p><button class="text-action" data-page="wissen">Wissen entdecken <span aria-hidden="true">›</span></button></div></section><section class="home-card progress-card"><div class="home-card-icon muted-icon" aria-hidden="true">◎</div><div class="home-card-content"><span class="card-overline">FORTSCHRITT</span><h3>Dein Lernstand</h3><p>Hier erscheinen später deine Lernentwicklung und persönlichen Erfolge.</p><span class="empty-state-label">Noch keine Lernaktivitäten</span></div></section></div><section class="discover-section"><div class="section-title-row compact-title"><div><div class="eyebrow">DEINE MÖGLICHKEITEN</div><h2>Womit möchtest du starten?</h2></div></div><div class="discover-grid"><button class="discover-card" data-page="wissen"><span class="discover-icon knowledge">▤</span><span class="discover-text"><strong>Wissen</strong><small>Neue Themen entdecken</small></span><span>›</span></button><button class="discover-card" data-page="denken"><span class="discover-icon thinking">◉</span><span class="discover-text"><strong>Denken</strong><small>Knobeln und kombinieren</small></span><span>›</span></button><button class="discover-card" data-page="lernen"><span class="discover-icon learning">⌑</span><span class="discover-text"><strong>Lernen</strong><small>Kompetenzen aufbauen</small></span><span>›</span></button></div></section></div>`;
 }
 function escapeText(text){return text.replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
 function profilePage(){
  const avatarHtml=avatars.map(a=>`<button class="avatar-option ${profile.avatar===a?'selected':''}" data-avatar="${a}" aria-pressed="${profile.avatar===a}" aria-label="Avatar ${a} auswählen">${a}</button>`).join('');
  const themeOptions=[['dark','◐','Dunkel','Dunkles Erscheinungsbild'],['light','☼','Hell','Helles Erscheinungsbild'],['system','▣','System','Geräteeinstellung übernehmen']];
  const themeHtml=themeOptions.map(([v,i,l,d])=>`<button class="theme-option ${profile.theme===v?'selected':''}" data-theme-choice="${v}" aria-pressed="${profile.theme===v}"><span>${i}</span><strong>${l}</strong><small>${d}</small></button>`).join('');
  const scales=[['normal','Standard'],['large','Groß'],['largest','Sehr groß']].map(([v,l])=>`<button class="scale-option ${profile.textScale===v?'selected':''}" data-scale="${v}" aria-pressed="${profile.textScale===v}">${l}</button>`).join('');
  return `<div class="page-heading"><div class="eyebrow">NEXORIA / PROFIL</div><h1>Dein Profil</h1><p>Gestalte deinen persönlichen Lernraum. Deine Angaben werden nur auf diesem Gerät gespeichert.</p></div><section class="profile-intro panel"><div class="profile-avatar-large">${profile.avatar}</div><div><span class="card-overline">DEIN PROFIL</span><h2>${escapeText(profile.name.trim()||'Dein Name')}</h2><p>Ein Profil für diese Installation.</p></div></section><section class="settings-panel panel"><div class="panel-heading"><div class="settings-symbol">◎</div><div><h2>Persönliche Angaben</h2><p>Name und Avatar</p></div></div><label class="field-label" for="profile-name">Anzeigename</label><input id="profile-name" class="text-input" type="text" autocomplete="nickname" maxlength="24" placeholder="Wie möchtest du genannt werden?" value="${escapeText(profile.name)}"><div class="field-row-heading"><span class="field-label">Avatar auswählen</span><span class="field-hint">Nur vorgegebene Motive</span></div><div class="avatar-picker" role="group" aria-label="Avatar auswählen">${avatarHtml}</div></section><section class="settings-panel panel"><div class="panel-heading"><div class="settings-symbol">☼</div><div><h2>Darstellung</h2><p>So sieht Nexoria auf deinem Gerät aus</p></div></div><div class="theme-options" role="group" aria-label="Erscheinungsbild auswählen">${themeHtml}</div><div class="setting-divider"></div><div class="field-row-heading"><span class="field-label">Textgröße</span><span class="field-hint">Kann jederzeit geändert werden</span></div><div class="text-scale-options" role="group" aria-label="Textgröße auswählen">${scales}</div></section><section class="local-data-note" aria-live="polite"><span class="local-status-dot ${storageAvailable?'':'unavailable'}"></span><div><strong>${storageAvailable?'Lokal gespeichert':'Lokale Speicherung nicht verfügbar'}</strong><p>${storageAvailable?'Profilname, Avatar und Einstellungen bleiben in diesem Browser auf diesem Gerät.':'Dein Browser blockiert die Speicherung. Änderungen können nach dem Schließen verloren gehen.'}</p></div><span aria-hidden="true">◈</span></section>`;
 }
 function render(){
  document.querySelectorAll('[data-page]').forEach(btn=>{const on=btn.dataset.page===active;btn.classList.toggle('is-active',on);if(btn.classList.contains('nav-item')||btn.classList.contains('mobile-nav-item')){if(on)btn.setAttribute('aria-current','page');else btn.removeAttribute('aria-current');}});
  document.querySelectorAll('.nav-item').forEach(btn=>{const indicator=btn.querySelector('.nav-active-indicator');if(indicator)indicator.remove();if(btn.dataset.page===active){const i=document.createElement('i');i.className='nav-active-indicator';btn.append(i);}});
  main.innerHTML=active==='start'?startPage():active==='profil'?profilePage():emptyPage(active);
  if(active==='profil') wireProfile();
  main.focus({preventScroll:true});
 }
 function wireProfile(){
  const input=document.getElementById('profile-name');
  input.addEventListener('input',e=>{profile.name=e.target.value.slice(0,24);save();document.querySelector('.profile-intro h2').textContent=profile.name.trim()||'Dein Name';document.getElementById('sidebar-name').textContent=profile.name.trim()||'Dein Profil';});
  main.querySelectorAll('[data-avatar]').forEach(btn=>btn.addEventListener('click',()=>{profile.avatar=btn.dataset.avatar;save();updateChrome();render();}));
  main.querySelectorAll('[data-theme-choice]').forEach(btn=>btn.addEventListener('click',()=>{profile.theme=btn.dataset.themeChoice;save();applyPrefs();render();}));
  main.querySelectorAll('[data-scale]').forEach(btn=>btn.addEventListener('click',()=>{profile.textScale=btn.dataset.scale;save();applyPrefs();render();}));
 }
 function go(page){if(!['start','wissen','denken','lernen','profil'].includes(page))return;active=page;if(location.hash!=='#'+page)location.hash=page;render();window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});}
 document.addEventListener('click',e=>{const btn=e.target.closest('[data-page]');if(btn)go(btn.dataset.page);});
 window.addEventListener('hashchange',()=>{const p=location.hash.slice(1);if(['start','wissen','denken','lernen','profil'].includes(p)){active=p;render();}});
 window.addEventListener('online',updateChrome);window.addEventListener('offline',updateChrome);
 matchMedia('(prefers-color-scheme: light)').addEventListener('change',()=>{if(profile.theme==='system')applyPrefs();});
 applyPrefs();updateChrome();render();
})();
</script>
</body>
</html>
'''

(root / 'nexoria-shell-preview.html').write_text(html, encoding='utf-8')
print('Preview erstellt:', root / 'nexoria-shell-preview.html', 'Bytes:', len(html.encode('utf-8')))
