/* ==========================================================
   PEGA VISION – category page template
   Builds a whole topic page (banner, filters, cards, pages, popup,
   right-hand panel) from the page's data file in content/.

   Used by topic.html: topic.html?page=NAME shows content/topics/NAME.json.
   New topic pages are created in Pages CMS (Topic pages → Add).

   Data file fields (edit them in Pages CMS, or by hand):
     title, accent        page title; accent = the word shown in red
     intro                text under the title (**bold**, new lines allowed)
     cta                  banner button text
     banner               banner picture (leave empty for a drawn banner)
     icon                 icon name from js/site.js
     categories           filter buttons ("All" is added automatically)
     projects             [{title, desc, cat, tool, date:'YYYY-MM-DD', views, img, video}]
                          views, img, video, link, linkText optional; video = a YouTube link: the card
                          gets a play button and the popup plays the video; link + linkText = a button
                          in the popup to another website (e.g. where to buy an app)
     about                {title, text}
     tools                [{name, img, icon}]  img = real logo, else the line icon
     panelImg             {src, alt}  optional picture at the bottom of the panel
     sampleNote           optional small note under the cards
     perPage              cards per page
   ========================================================== */
(function () {
  const {esc, icon} = PV;
  const host = document.getElementById('page');
  const contentFile = document.body.dataset.content;
  const notFound = () => { host.outerHTML = `<div class="wrap wide layout"><main class="content"><p class="load-error">This page doesn't exist (any more). <a href="index.html">Go to the home page</a></p></main></div>`; };
  if (!contentFile) notFound();
  else PV.load(contentFile).then(build).catch(err => /\s404$/.test(err.message) ? notFound() : PV.loadFailed(host, err));

  function build(P) {
  if (P.title) document.title = P.title + ' – Pega Vision';
  P.projects = (P.projects || []).filter(Boolean); P.categories = (P.categories || []).filter(Boolean);
  P.about = P.about || {title:'', text:''}; P.icon = P.icon || 'folder'; P.title = P.title || 'New page';
  const perPage = Number(P.perPage) || 8;
  const HUES = [4, 215, 22, 350, 200, 12];   // warm reds/oranges + blues, to match the site colours
  const hasNum = v => v !== '' && v != null && !isNaN(v);
  const hasViews = P.projects.some(p => hasNum(p.views));
  const titleHTML = PV.titleHTML(P.title, P.accent);
  // YouTube: accepts youtube.com/watch?v=…, youtu.be/…, /shorts/…, /embed/…, /live/…
  const ytId = PV.ytId;
  const ytStart = u => { const m = String(u || '').match(/[?&#]t=(\d+)/); return m ? m[1] : ''; };
  const picOf = p => p.img ? PV.src(p.img) : PV.ytThumb(p.video);
  const art = (p, i) => (picOf(p)
    ? `<img src="${esc(picOf(p))}" alt="" loading="lazy">`
    : `<div class="ph" style="--h:${HUES[i % HUES.length]}">${icon(P.icon)}</div>`)
    + (ytId(p.video) ? `<span class="play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span>` : '');

  document.getElementById('page').outerHTML = `
  <div class="wrap wide layout">
    <main class="content" id="top">
      <section class="banner ${P.banner ? '' : 'noimg'}">
        <div class="bg" ${P.banner ? `style="background-image:url('${esc(PV.src(P.banner))}')"` : ''}></div>
        ${P.banner ? '' : icon(P.icon, 'big')}
        <div class="txt">
          <h1>${titleHTML}</h1>
          <p>${PV.fmt(P.intro)}</p>
          <a class="btn" href="#about">${esc(P.cta || 'About this topic')} ${icon('arrow')}</a>
        </div>
      </section>

      <section class="bar" id="gallery" aria-label="Filter and sort">
        <div class="chips" id="chips"></div>
        <div class="views" aria-label="Layout">
          <button id="gridBtn" aria-pressed="true" aria-label="Grid view">${icon('grid')}</button>
          <button id="listBtn" aria-pressed="false" aria-label="List view">${icon('list')}</button>
        </div>
        <label class="sort">
          <select id="sort" aria-label="Sort projects">
            <option value="new">Sort by: Newest</option>
            <option value="old">Sort by: Oldest</option>
            ${hasViews ? '<option value="views">Sort by: Most viewed</option>' : ''}
            <option value="name">Sort by: Name A–Z</option>
          </select>${icon('down')}
        </label>
      </section>

      <section class="cards" id="cards" aria-live="polite"></section>
      <div class="foot-row">
        <p class="count" id="count"></p>
        <nav class="pages" id="pages" aria-label="Pages"></nav>
      </div>
      ${P.sampleNote ? `<p class="sample">${esc(P.sampleNote)}</p>` : ''}
    </main>

    <aside class="info" id="about">
      <div>
        <h2>${esc(P.about.title)}</h2>
        <p>${PV.fmt(P.about.text)}</p>
      </div>
      ${P.tools && P.tools.length ? `<hr>
      <div>
        <h2>My Tools</h2>
        <ul>${P.tools.map(t => `<li>${t.img ? `<img class="logo20" src="${esc(PV.src(t.img))}" alt="">` : icon(t.icon || P.icon)}${esc(t.name)}</li>`).join('')}</ul>
      </div>` : ''}
      ${P.panelImg && P.panelImg.src ? `<img class="pic" src="${esc(PV.src(P.panelImg.src))}" alt="${esc(P.panelImg.alt || '')}">` : ''}
    </aside>
  </div>

  <dialog class="detail" id="detail" aria-labelledby="dTitle">
    <button class="ibtn x" id="dClose" aria-label="Close">${icon('x')}</button>
    <div id="dArt"></div>
    <div class="d-body">
      <span class="tag" id="dCat"></span>
      <h2 id="dTitle"></h2>
      <p id="dDesc"></p>
      <div class="meta" id="dMeta"></div>
      <p class="yt-link" id="dYt"></p>
      <p class="ext-link" id="dLink"></p>
    </div>
  </dialog>`;

  /* ---- state + rendering ---- */
  const state = {cat:'All', sort:'new', page:1, view:'grid'};
  try { state.view = localStorage.getItem('pv-view') || 'grid'; } catch (e) {}
  const $ = id => document.getElementById(id);
  const fmtViews = n => n >= 1000 ? (n / 1000).toFixed(1).replace('.0', '') + 'k' : String(n);
  const metaHTML = p => `
    ${p.tool ? `<span>${icon(P.icon)}${esc(p.tool)}</span>` : ''}
    ${p.date ? `<span>${icon('calendar')}<time datetime="${esc(p.date)}">${esc(p.date)}</time></span>` : ''}
    ${hasNum(p.views) ? `<span>${icon('eye')}${esc(fmtViews(p.views))}</span>` : ''}`;
  const sorters = {
    new:   (a, b) => String(b.date || '').localeCompare(String(a.date || '')),
    old:   (a, b) => String(a.date || '').localeCompare(String(b.date || '')),
    views: (a, b) => (b.views || 0) - (a.views || 0),
    name:  (a, b) => String(a.title || '').localeCompare(String(b.title || '')),
  };
  const indexOf = p => P.projects.indexOf(p);

  $('chips').innerHTML = ['All', ...P.categories].map(c =>
    `<button class="chip" data-cat="${esc(c)}" aria-pressed="${c === 'All'}">${esc(c)}</button>`).join('');

  let shown = [];
  function render() {
    const list = P.projects.filter(p => state.cat === 'All' || p.cat === state.cat).sort(sorters[state.sort]);
    const pages = Math.max(1, Math.ceil(list.length / perPage));
    state.page = Math.min(state.page, pages);
    const start = (state.page - 1) * perPage;
    shown = list.slice(start, start + perPage);

    const cards = $('cards');
    cards.classList.toggle('list', state.view === 'list');
    cards.innerHTML = shown.length ? shown.map((p, i) => `
      <button class="card" data-i="${i}" aria-label="${ytId(p.video) ? 'Play' : 'Open'} ${esc(p.title)}">
        <div class="pic">${art(p, indexOf(p))}</div>
        <div class="body">
          <div class="txt"><h3>${esc(p.title)}</h3><p>${esc(p.desc)}</p></div>
          <div class="meta">${metaHTML(p)}</div>
          <span class="open">${icon('arrow')}</span>
        </div>
      </button>`).join('')
      : `<p class="empty">${state.cat === 'All' ? 'Projects are on their way – check back soon.' : `No ${esc(state.cat.toLowerCase())} projects yet – check back soon.`}</p>`;

    $('count').textContent = list.length
      ? `Showing ${start + 1}–${start + shown.length} of ${list.length} project${list.length > 1 ? 's' : ''}` : '';

    $('pages').innerHTML = pages < 2 ? '' :
      `<button data-p="${state.page - 1}" ${state.page === 1 ? 'disabled' : ''} aria-label="Previous page">${icon('left')}</button>` +
      Array.from({length: pages}, (_, i) => `<button data-p="${i + 1}" ${i + 1 === state.page ? 'aria-current="page"' : ''}>${i + 1}</button>`).join('') +
      `<button data-p="${state.page + 1}" ${state.page === pages ? 'disabled' : ''} aria-label="Next page">${icon('right')}</button>`;

    $('gridBtn').setAttribute('aria-pressed', state.view === 'grid');
    $('listBtn').setAttribute('aria-pressed', state.view === 'list');
  }

  /* ---- events ---- */
  $('chips').addEventListener('click', e => {
    const b = e.target.closest('.chip'); if (!b) return;
    state.cat = b.dataset.cat; state.page = 1;
    document.querySelectorAll('.chip').forEach(c => c.setAttribute('aria-pressed', c === b));
    render();
  });
  $('sort').addEventListener('change', e => { state.sort = e.target.value; state.page = 1; render(); });
  const setView = v => { state.view = v; try { localStorage.setItem('pv-view', v); } catch (e) {} render(); };
  $('gridBtn').addEventListener('click', () => setView('grid'));
  $('listBtn').addEventListener('click', () => setView('list'));
  $('pages').addEventListener('click', e => {
    const b = e.target.closest('button[data-p]'); if (!b || b.disabled) return;
    state.page = Number(b.dataset.p); render();
    $('gallery').scrollIntoView({behavior:'smooth', block:'start'});
  });

  /* ---- detail popup ---- */
  const dlg = $('detail');
  $('cards').addEventListener('click', e => {
    const c = e.target.closest('.card'); if (c) openProject(shown[Number(c.dataset.i)]);
  });
  function openProject(p) {
    const vid = ytId(p.video);
    $('dArt').innerHTML = vid
      ? `<div class="yt"><iframe src="https://www.youtube-nocookie.com/embed/${vid}?autoplay=1&rel=0${ytStart(p.video) ? '&start=' + ytStart(p.video) : ''}" title="${esc(p.title)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>`
      : p.img ? `<img src="${esc(PV.src(p.img))}" alt="${esc(p.title)}">` : art(p, indexOf(p));
    $('dYt').innerHTML = vid ? `<a href="https://www.youtube.com/watch?v=${vid}" target="_blank" rel="noopener">${icon('youtube')}Watch on YouTube</a>` : '';
    const ext = /^(https?:\/\/|mailto:)/i.test(p.link || '') ? p.link : '';   // only real web/mail addresses
    $('dLink').innerHTML = ext ? `<a class="btn" href="${esc(ext)}" target="_blank" rel="noopener">${esc(p.linkText || 'Visit website')} ${icon('arrow')}</a>` : '';
    $('dCat').textContent = p.cat || ''; $('dCat').hidden = !p.cat; $('dTitle').textContent = p.title || ''; $('dDesc').innerHTML = PV.fmt(p.desc);
    $('dMeta').innerHTML = metaHTML(p);
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
  }
  $('dClose').addEventListener('click', () => dlg.close());
  dlg.addEventListener('close', () => { $('dArt').innerHTML = ''; });   // stops the video when the popup closes
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });

  /* ---- add this page's projects to the header search ---- */
  const here = (location.pathname.split('/').pop() || 'topic.html') + location.search;
  PV.addSearch(P.projects.map(p => ({title:p.title, href:`${here.split('#')[0]}#project-${PV.projectKey(p.title)}`, icon:P.icon})));

  render();

  /* ---- a link like topic.html?page=music#project-northern-lights opens that project ---- */
  const openFromHash = () => {
    const m = decodeURIComponent(location.hash).match(/^#project-(.+)$/); if (!m) return;
    const p = P.projects.find(x => PV.projectKey(x.title) === m[1]);
    if (p) openProject(p);
  };
  openFromHash();
  window.addEventListener('hashchange', openFromHash);
  dlg.addEventListener('close', () => { if (/^#project-/.test(location.hash)) history.replaceState(null, '', location.pathname + location.search); });
  }
})();
