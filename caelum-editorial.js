/* Mobile editorial layout. Only identifies known sections; all presentation is media-scoped CSS. */
(() => {
  if (window.__caeEditorial) return;
  window.__caeEditorial = true;
  const mq = matchMedia('(max-width:759.98px)');
  const token = 'data-cae-layout';
  const add = (el, key) => {
    if (!el) return;
    const prev = el.getAttribute(token) || '';
    if (!prev.split(' ').includes(key)) el.setAttribute(token, (prev + ' ' + key).trim());
  };
  const q = (s, sel) => s?.querySelector(sel);
  const all = (s, sel) => [...(s?.querySelectorAll(sel) || [])];
  const sec = label => document.querySelector('section[data-screen-label="' + label + '"]');
  const style = (s, prop, str) => all(s, 'div[style]').filter(x => x.style[prop]?.includes(str));
  const grid = (s, size) => style(s, 'gridTemplateColumns', size + 'px');
  const exact = (s, value) => all(s, 'span,p').find(e => !e.children.length && e.textContent.trim() === value);
  const wrap = (s, child) => all(s, child)[0]?.parentElement;
  function store(s, original) {
    if (!s) return;
    const existing = exact(s, 'THE READING ROOM');
    if (existing && original) {
      add(existing.parentElement.parentElement, 'room-original');
      const dup = all(s, 'span').find(e => e.textContent.trim() === 'OFFLINE' && e.parentElement.children.length === 2);
      if (dup) add(dup.parentElement, 'room-duplicate');
      return;
    }
    const row = all(s, 'span').find(e => !e.children.length && e.textContent.trim() === 'STATUS')?.parentElement;
    if (!row || row.children.length !== 2) return;
    add(row, 'room-row');
    add(row.parentElement, 'visit-rows');
    if (q(row, '[data-cae-room-title]')) return;
    const title = document.createElement('span');
    title.setAttribute('data-cae-room-title', '');
    title.textContent = 'THE READING ROOM';
    row.insertBefore(title, row.lastElementChild);
  }
  function layout() {
    if (!mq.matches) return;
    const hero = sec('01 Hero');
    if (hero) {
      for (const el of hero.children) {
        if (el.matches('canvas, img[style*="z-index: -1"], svg[viewBox="0 0 1280 720"], svg[viewBox="0 0 20 20"]') ||
          (el.tagName === 'DIV' && el.style.position === 'absolute' && q(el, 'svg[viewBox="0 0 1000 1000"]'))) add(el, 'hero-decor');
      }
      const copy = q(hero,'h1')?.parentElement;
      if(copy?.style.position === 'relative') add(copy,'hero-copy');
    }
    const reader = sec('02 The Reader');
    const badge = exact(reader, '온라인 상담')?.parentElement?.parentElement;
    add(badge, 'reader-badge');
    if (badge) add(badge.parentElement, 'reader-frame');
    const homeReading = sec('04 Three Celestial Cards');
    const readingCard = q(homeReading, 'a[style*="aspect-ratio"]');
    if (readingCard) {
      add(readingCard.parentElement.parentElement, 'full-grid');
      all(homeReading, 'a[style*="aspect-ratio"]').forEach(a => add(a,'reading-card'));
    }
    const homeStories = sec('12 Question Stories');
    add(wrap(homeStories, 'article'), 'full-grid');
    const asked = exact(homeStories, '올해의 전체 흐름');
    const askedList = asked?.parentElement?.parentElement;
    if (askedList && askedList.childElementCount >= 6) add(askedList, 'asked-grid');
    for (const label of ['16 Reviews','04 Reviews']) {
      const s = sec(label);
      all(s,'article').forEach(a => { add(a.parentElement,'full-grid'); add(a,'review-card'); });
    }
    const archive = sec('03 Story Archive');
    add(wrap(archive, 'article'), 'full-grid');
    const filter = all(archive,'button').find(b => b.textContent.trim() === 'ALL');
    add(filter?.parentElement, 'case-filters');
    all(archive, 'article').forEach(a => add(a, 'case-card'));
    all(homeStories, 'article').forEach(a => {add(a, 'case-card'); add(a, 'home-case');});
    const common = sec('05 Common Questions');
    grid(common,320).forEach(el => {add(el,'full-grid');[...el.children].forEach(c=>add(c,'question-card'));});
    const ask = sec('03 How to Ask');
    grid(ask,300).forEach(el => {add(el,'full-grid');[...el.children].forEach(c=>add(c,'comparison-card'));});
    const categories = sec('03 Categories');
    const topics = all(categories,'div[id]').filter(e => e.style.scrollMarginTop);
    topics.forEach(e=>{ add(e.parentElement,'full-grid');add(e,'topic'); });
    grid(categories,300).forEach(el => {add(el,'full-grid');add(el.parentElement,'category-content');[...el.children].forEach(c=>add(c,'topic-card'));});
    const journey = sec("04 A Question's Journey");
    grid(journey,240).forEach(el => {add(el,'full-grid');[...el.children].forEach(c=>add(c,'journey-card'));});
    for (const s of all(document,'section[data-screen-label]')) {
      if (s.getAttribute('data-screen-label') === '03 Reservation Flow') continue;
      all(s,'svg').filter(e=>e.style.position==='absolute' && e.style.pointerEvents==='none' && e.querySelector('polyline')).forEach(e=>add(e,'module-decor'));
    }
    const deck = sec('11 Celestial Archive');
    all(deck,'button[style*="aspect-ratio"]').forEach(b => {add(b,'deck-card');add(b.parentElement,'deck-grid');});
    const prep = sec('04 Preparation');
    // Dim the decorative illustration, keep the interactive checklist and its state.
    all(prep,'svg[viewBox="0 0 500 500"]').forEach(e=>add(e,'quiet-diagram'));
    // The booking flow is deliberately left in its pre-carousel layout.
    store(sec('16 Visit'),false);
    store(sec('05 Format'),false);
    store(sec('05 Hours and Location'),true);
    const toggle = document.querySelector('button[aria-label="상담 메뉴"],button[aria-label="상담 메뉴 닫기"]');
    if (toggle?.parentElement.style.position === 'fixed') {
      const root = toggle.parentElement;
      add(root, 'mobile-float');
      all(root,'a,button').filter(a=>a!==toggle).forEach(a=>{
        if (!a.hasAttribute('aria-label') && a.textContent.trim()) a.setAttribute('aria-label', Array.from(a.childNodes).filter(n=>n.nodeType===3).map(n=>n.textContent.trim()).filter(Boolean).join(' ') || a.textContent.trim());
        for(const el of a.children){
          if(el.matches('svg,img') || q(el,'svg,img')) add(el,'float-icon');
          else if(el.textContent.trim() && (el.textContent.trim() !== 'TALK' && el.textContent.trim() !== '↑')) add(el,'float-label');
        }
      });
    }
  }
  let pending = 0;
  const schedule = () => { if(!mq.matches || pending) return; pending=requestAnimationFrame(()=>{pending=0; layout();}); };
  const start = () => { layout();new MutationObserver(schedule).observe(document.documentElement,{childList:true,subtree:true});mq.addEventListener('change',schedule); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
