/* ==========================================================
   PEGA VISION – shared script for every page
   Draws the header + footer, holds the icon set, and runs
   the menu, search, light/dark switch and "coming soon" toast.

   A page only needs:
     <body data-page="home">          (home, about, or a topic page's name)
     <div id="site-header"></div> ... <div id="site-footer"></div>
     <script src="js/site.js"></script>  before its own script

   Texts and pictures live in the content/ folder (edited with Pages CMS).
   The menu, social links and copyright line come from content/site.json.
   Topic pages are files in content/topics/; topic.html?page=NAME shows
   content/topics/NAME.json.
   ========================================================== */
(function () {


  /* ---- ICON SET (Feather-style line icons) ---- */
  const ICONS = {
    home:'<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
    box:'<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>',
    film:'<rect x="2" y="2" width="20" height="20" rx="2.2"/><path d="M7 2v20M17 2v20M2 12h20M2 7h5M2 17h5M17 17h5M17 7h5"/>',
    code:'<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
    camera:'<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>',
    music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
    game:'<path d="M6 11h4M8 9v4M15 12h.01M18 10h.01"/><path d="M17.3 5H6.7a4 4 0 0 0-3.95 3.4L2 14.6A3 3 0 0 0 7.4 17l1.2-1.6a2 2 0 0 1 1.6-.8h3.6a2 2 0 0 1 1.6.8l1.2 1.6a3 3 0 0 0 5.4-2.4l-.75-6.2A4 4 0 0 0 17.3 5z"/>',
    tool:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
    pen:'<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>',
    search:'<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
    sun:'<circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>',
    moon:'<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',
    user:'<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    pin:'<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
    heart:'<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>',
    globe:'<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
    youtube:'<path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/>',
    github:'<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>',
    facebook:'<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
    linkedin:'<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
    mail:'<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>',
    arrow:'<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
    award:'<circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>',
    chat:'<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>',
    menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
    x:'<path d="M18 6 6 18M6 6l12 12"/>',
    image:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>',
    folder:'<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>',
    terminal:'<polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/>',
    download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
    grid:'<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>',
    list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
    left:'<polyline points="15 18 9 12 15 6"/>',
    right:'<polyline points="9 18 15 12 9 6"/>',
    down:'<polyline points="6 9 12 15 18 9"/>',
    mic:'<path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><path d="M12 19v4M8 23h8"/>',
    sliders:'<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
    printer:'<polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
    zap:'<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
    layers:'<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
    aperture:'<circle cx="12" cy="12" r="10"/><path d="M14.31 8l5.74 9.94M9.69 8h11.48M7.38 12l5.74-9.94M9.69 16L3.95 6.06M14.31 16H2.83M16.62 12l-5.74 9.94"/>',
    feather:'<path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"/><path d="M16 8L2 22M17.5 15H9"/>',
    cpu:'<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>',
    pencil:'<path d="M17 3a2.83 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/>',
    monitor:'<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
    calendar:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    eye:'<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
  };

  /* ---- helpers shared with page scripts (window.PV) ---- */
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const icon = (n, cls = '') => `<svg class="ico ${cls}" aria-hidden="true"><use href="#i-${n}"/></svg>`;
  const fmtDate = d => { const [y,m,day] = d.split('-').map(Number); return new Date(y, m - 1, day).toLocaleDateString('en-US', {month:'short', day:'numeric', year:'numeric'}); };
  let toastTimer;
  const toast = msg => {
    let t = document.getElementById('toast');
    if (!t) { t = document.createElement('div'); t.id = 'toast'; t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
  };
  /* content helpers */
  const src = p => p ? String(p).replace(/^\/+/, '') : '';              // image paths: always relative to the site
  // text formatting: **bold**, line breaks, [link text](https://…) and plain web addresses become links
  const A = (href, text) => `<a class="tlink" href="${href}" target="_blank" rel="noopener">${text}</a>`;
  const fmt = t => esc(t)
    .replace(/\[([^\]\n]+)\]\((https?:\/\/[^\s)]+)\)/g, (m, text, href) => A(href, text))
    .replace(/(^|[\s(])(https?:\/\/[^\s<]+?)([.,!?;:)]*)(?=\s|$|<)/g, (m, pre, href, tail) => pre + A(href, href.replace(/^https?:\/\/(www\.)?/, '')) + tail)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\n/g, '<br>');
  const paras = t => String(t || '').split(/\n\s*\n/).filter(x => x.trim()).map(x => `<p>${fmt(x.trim())}</p>`).join('');
  const titleHTML = (title, accent, underline) => {                   // red accent word + optional underlined word
    let h = esc(title || '');
    if (accent) h = h.replace(esc(accent), `<span>${esc(accent)}</span>`);
    if (underline) h = h.replace(esc(underline), `<span class="ul">${esc(underline)}</span>`);
    return h;
  };
  const url = u => /^(https?:\/\/|mailto:|#|[\w.\/-]+(#[\w-]*)?$)/i.test(u || '') ? u : '#';   // only normal links
  const load = path => fetch(path, {cache: 'no-cache'}).then(r => { if (!r.ok) throw new Error(path + ' ' + r.status); return r.json(); });
  const loadFailed = (el, err) => {
    console.error(err);
    if (el) el.innerHTML = `<p class="load-error">This content could not be loaded.${location.protocol === 'file:' ? ' Pages opened straight from your disk can\'t read the content files – open the site through a web server or on GitHub Pages.' : ' Please try reloading the page.'}</p>`;
  };
  const siteData = load('content/site.json').catch(err => { console.error(err); return {social: [], copyright: 'Pega Vision'}; });

  /* topic pages: content/topics/NAME.json is shown at topic.html?page=NAME */
  const slugOf = p => String(p || '').split('/').pop().replace(/\.json$/i, '');
  const pageHref = p => slugOf(p) ? `topic.html?page=${encodeURIComponent(slugOf(p))}` : '#';
  // the main menu, from content/site.json; Home always comes first
  const menu = siteData.then(d => (d.menu || []).filter(m => m && m.page).map(m => ({
    slug: slugOf(m.page), label: m.label || slugOf(m.page), icon: m.icon || 'folder', href: pageHref(m.page)})));
  const menuFor = p => menu.then(list => list.find(m => m.slug === slugOf(p)) || {slug: slugOf(p), label: slugOf(p), icon: 'folder', href: pageHref(p)});

  const searchItems = [{title:'Home', href:'index.html', icon:'home'}, {title:'About me', href:'about.html', icon:'user'}];
  menu.then(list => searchItems.push(...list.map(m => ({title:m.label, href:m.href, icon:m.icon}))));
  // projects: a link to one project is topic.html?page=NAME#project-KEY (KEY made from its title)
  const projectKey = t => String(t || '').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9æøå]+/g, '-').replace(/^-+|-+$/g, '');
  const projectHref = (page, title) => `${pageHref(page)}#project-${encodeURIComponent(projectKey(title))}`;
  // YouTube links: youtube.com/watch?v=…, youtu.be/…, /shorts/…, /embed/…, /live/…
  const ytId = u => { const m = String(u || '').match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/|v\/))([\w-]{11})/); return m ? m[1] : ''; };
  const ytThumb = u => ytId(u) ? `https://i.ytimg.com/vi/${ytId(u)}/hqdefault.jpg` : '';

  window.PV = { esc, icon, fmtDate, toast, src, url, fmt, paras, titleHTML, load, loadFailed, siteData,
                slugOf, pageHref, menu, menuFor, projectKey, projectHref, ytId, ytThumb,
                addSearch: items => searchItems.push(...items) };

  /* ---- inject icon sprite ---- */
  const sprite = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  sprite.setAttribute('aria-hidden', 'true');
  sprite.style.cssText = 'position:absolute;width:0;height:0';
  sprite.innerHTML = Object.entries(ICONS).map(([k, v]) => `<symbol id="i-${k}" viewBox="0 0 24 24">${v}</symbol>`).join('');
  document.body.prepend(sprite);

  const page = () => document.body.dataset.page || 'home';
  const navLink = (href, ic, label, on) => `<a href="${esc(href)}"${on ? ' class="on" aria-current="page"' : ''}>${icon(ic)}${esc(label)}</a>`;

  /* ---- header ---- */
  const header = document.getElementById('site-header');
  if (header) header.outerHTML = `
  <header class="top">
    <div class="wrap">
      <a href="index.html" class="logo" aria-label="Pega Vision home">
        <img class="logo-dark" src="images/icons/logo.png" alt="Pega Vision">
        <img class="logo-light" src="images/icons/logo-light.png" alt="Pega Vision">
      </a>
      <nav class="nav" id="nav" aria-label="Main">
        ${navLink('index.html', 'home', 'Home', page() === 'home')}
      </nav>
      <div class="tools">
        <button class="ibtn" id="searchBtn" aria-label="Search" aria-expanded="false">${icon('search')}</button>
        <span class="sep"></span>
        <button class="ibtn" id="themeBtn" aria-label="Switch light/dark">${icon('sun')}</button>
        <button class="ibtn" id="menuBtn" aria-label="Menu" aria-expanded="false">${icon('menu')}</button>
      </div>
      <div class="search" id="search" role="dialog" aria-label="Search">
        <input id="q" type="search" placeholder="Search projects and topics…" autocomplete="off">
        <ul id="results"></ul>
      </div>
    </div>
  </header>`;

  /* ---- footer ---- */
  const footer = document.getElementById('site-footer');
  if (footer) footer.outerHTML = `
  <footer class="foot" id="contact">
    <div class="wrap">
      <a class="contact" href="#" data-soon="Contact">${icon('chat')}Contact</a>
      <div class="social" id="footSocial"></div>
    </div>
  </footer>
  <p class="copy" id="copyLine"></p>`;
  siteData.then(d => {
    const fs = document.getElementById('footSocial');
    if (fs) fs.innerHTML = (d.social || []).map(x => `<a href="${esc(url(x.url))}" aria-label="${esc(x.label)}">${icon(x.icon)}</a>`).join('');
    const cl = document.getElementById('copyLine');
    if (cl) cl.textContent = `© ${new Date().getFullYear()} ${d.copyright || ''}`;
  });

  /* ---- "coming soon" links ---- */
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-soon]');
    if (a) { e.preventDefault(); toast(`${a.dataset.soon} – coming soon`); }
  });

  /* ---- mobile menu ---- */
  const nav = document.getElementById('nav'), menuBtn = document.getElementById('menuBtn');
  const setMenu = open => { nav.classList.toggle('open', open); menuBtn.setAttribute('aria-expanded', open); menuBtn.innerHTML = icon(open ? 'x' : 'menu'); };
  menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  // topic pages are added to the menu once content/site.json has loaded
  menu.then(list => nav.insertAdjacentHTML('beforeend', list.map(m => navLink(m.href, m.icon, m.label, m.slug === page())).join('')));

  /* ---- light / dark (remembered) ---- */
  const themeBtn = document.getElementById('themeBtn');
  const applyTheme = light => { document.documentElement.classList.toggle('light', light); themeBtn.innerHTML = icon(light ? 'moon' : 'sun'); };
  let saved = null; try { saved = localStorage.getItem('theme'); } catch (e) {}
  applyTheme(saved === 'light');
  themeBtn.addEventListener('click', () => {
    const light = !document.documentElement.classList.contains('light');
    applyTheme(light); try { localStorage.setItem('theme', light ? 'light' : 'dark'); } catch (e) {}
  });

  /* ---- search ---- */
  const box = document.getElementById('search'), q = document.getElementById('q'), res = document.getElementById('results'), sBtn = document.getElementById('searchBtn');
  const render = () => {
    const term = q.value.trim().toLowerCase();
    const hits = searchItems.filter(i => i.title.toLowerCase().includes(term)).slice(0, 12);
    res.innerHTML = hits.length
      ? hits.map(i => `<li><a ${i.href ? `href="${esc(i.href)}"` : `href="#" data-soon="${esc(i.title)}"`}>${icon(i.icon)}${esc(i.title)}</a></li>`).join('')
      : '<li class="none">Nothing found</li>';
  };
  const toggleSearch = open => { box.classList.toggle('open', open); sBtn.setAttribute('aria-expanded', open); if (open) { render(); q.focus(); } };
  sBtn.addEventListener('click', () => toggleSearch(!box.classList.contains('open')));
  q.addEventListener('input', render);
  res.addEventListener('click', () => toggleSearch(false));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') toggleSearch(false); });
  document.addEventListener('click', e => { if (box.classList.contains('open') && !box.contains(e.target) && !sBtn.contains(e.target)) toggleSearch(false); });
})();
