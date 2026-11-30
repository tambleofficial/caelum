/* 카엘룸 타로 — 모바일에서만 도는 보정 스크립트 (PC 는 건드리지 않습니다)
 * 1) 오른쪽 아래 떠 있는 버튼: 글을 가리지 않게 아이콘만 남김
 * 2) 길게 늘어진 카드 묶음(상담 분야·사례·후기): 옆으로 넘기는 카드로
 * 3) 들쭉날쭉한 알약 버튼 묶음: 2열로 가지런히
 * 4) 라벨 + 값이 좌우로 떨어져 있던 줄: 위아래로 붙여서 읽기 쉽게
 */
(function () {
  if (window.__caeM) return;
  window.__caeM = 1;
  var MOBILE = function () { return window.matchMedia('(max-width: 759.98px)').matches; };
  var mark = 'data-cae-m';

  function done(el, key) {
    var v = el.getAttribute(mark) || '';
    if (v.indexOf(key) >= 0) return true;
    el.setAttribute(mark, v + ' ' + key);
    return false;
  }

  /* 1) 떠 있는 버튼 → 아이콘만 */
  function floatBar() {
    var boxes = [].slice.call(document.querySelectorAll('div,nav'));
    for (var i = 0; i < boxes.length; i++) {
      var b = boxes[i];
      if (getComputedStyle(b).position !== 'fixed') continue;
      var r = b.getBoundingClientRect();
      if (r.width < 90 || r.width > 260 || r.height < 120) continue;
      var links = b.querySelectorAll('a');
      if (links.length < 2) continue;
      if (done(b, 'float')) continue;
      b.style.setProperty('gap', '8px', 'important');
      for (var j = 0; j < links.length; j++) {
        var a = links[j];
        a.style.setProperty('width', '44px', 'important');
        a.style.setProperty('height', '44px', 'important');
        a.style.setProperty('min-width', '44px', 'important');
        a.style.setProperty('padding', '0', 'important');
        a.style.setProperty('border-radius', '50%', 'important');
        a.style.setProperty('justify-content', 'center', 'important');
        a.style.setProperty('overflow', 'hidden', 'important');
        a.style.setProperty('font-size', '0', 'important');
        a.style.setProperty('gap', '0', 'important');
        var kids = a.children;
        for (var k = 0; k < kids.length; k++) {
          var c = kids[k];
          var hasIcon = c.querySelector && (c.querySelector('svg,img') || c.tagName === 'SVG' || c.tagName === 'IMG');
          var cs = getComputedStyle(c);
          var isIcon = hasIcon || c.tagName === 'SVG' || c.tagName === 'IMG' || cs.backgroundImage !== 'none' || (c.getBoundingClientRect().width <= 34 && c.getBoundingClientRect().height <= 34 && !(c.textContent || '').trim());
          if (!isIcon && (c.textContent || '').trim()) c.style.setProperty('display', 'none', 'important');
          if (isIcon) { c.style.setProperty('font-size', '0', 'important'); var ic = c.querySelector && c.querySelector('svg,img'); if (ic) { ic.style.setProperty('width', '20px', 'important'); ic.style.setProperty('height', '20px', 'important'); } }
        }
      }
    }
  }

  /* 2) 세로로 길게 늘어진 카드 묶음 → 옆으로 넘기는 카드 */
  function swipeCards() {
    var all = [].slice.call(document.querySelectorAll('div,ul,section > div'));
    for (var i = 0; i < all.length; i++) {
      var box = all[i];
      var kids = [].slice.call(box.children).filter(function (c) { return c.nodeType === 1; });
      if (kids.length < 3 || kids.length > 10) continue;
      var cs = getComputedStyle(box);
      if (cs.display !== 'flex' && cs.display !== 'grid') continue;
      if (cs.display === 'flex' && cs.flexDirection !== 'column') continue;
      if (cs.display === 'grid' && cs.gridTemplateColumns.split(' ').length > 1) continue;
      var tag = kids[0].tagName, ok = true, tall = 0;
      for (var j = 0; j < kids.length; j++) {
        var kr = kids[j].getBoundingClientRect(), ks = getComputedStyle(kids[j]);
        if (kids[j].tagName !== tag) { ok = false; break; }
        var rounded = parseFloat(ks.borderRadius) >= 10;
        if (!rounded) { var inner = kids[j].querySelector('a,article,[style*="border-radius"]'); if (inner && parseFloat(getComputedStyle(inner).borderRadius) >= 10) rounded = true; }
        if (!rounded) { ok = false; break; }
        if (kr.height < 180) { ok = false; break; }
        tall += kr.height;
      }
      if (!ok || tall < 700) continue;
      if (done(box, 'swipe')) continue;
      box.style.setProperty('display', 'flex', 'important');
      box.style.setProperty('flex-direction', 'row', 'important');
      box.style.setProperty('flex-wrap', 'nowrap', 'important');
      box.style.setProperty('overflow-x', 'auto', 'important');
      box.style.setProperty('gap', '12px', 'important');
      box.style.setProperty('scroll-snap-type', 'x mandatory', 'important');
      box.style.setProperty('margin-left', '-20px', 'important');
      box.style.setProperty('margin-right', '-20px', 'important');
      box.style.setProperty('padding-left', '20px', 'important');
      box.style.setProperty('padding-right', '20px', 'important');
      box.style.setProperty('padding-bottom', '10px', 'important');
      box.style.setProperty('scrollbar-width', 'none', 'important');
      for (var m = 0; m < kids.length; m++) {
        kids[m].style.setProperty('flex', '0 0 84%', 'important');
        kids[m].style.setProperty('width', '84%', 'important');
        kids[m].style.setProperty('min-width', '0', 'important');
        kids[m].style.setProperty('scroll-snap-align', 'start', 'important');
      }
    }
  }

  /* 3) 들쭉날쭉한 알약 버튼 묶음 → 2열 */
  function pillGrid() {
    var all = [].slice.call(document.querySelectorAll('div,ul'));
    for (var i = 0; i < all.length; i++) {
      var box = all[i];
      var cs = getComputedStyle(box);
      if (cs.display !== 'flex' || cs.flexWrap !== 'wrap') continue;
      var kids = [].slice.call(box.children).filter(function (c) { return c.nodeType === 1; });
      if (kids.length < 3) continue;
      var ok = true;
      for (var j = 0; j < kids.length; j++) {
        var ks = getComputedStyle(kids[j]), kr = kids[j].getBoundingClientRect();
        if (parseFloat(ks.borderRadius) < 18 || kr.height > 70 || kr.height < 26) { ok = false; break; }
      }
      if (!ok) continue;
      if (done(box, 'pill')) continue;
      box.style.setProperty('display', 'grid', 'important');
      box.style.setProperty('grid-template-columns', 'repeat(2, minmax(0, 1fr))', 'important');
      box.style.setProperty('gap', '8px', 'important');
      for (var m = 0; m < kids.length; m++) {
        kids[m].style.setProperty('width', '100%', 'important');
        kids[m].style.setProperty('min-height', '46px', 'important');
        kids[m].style.setProperty('padding', '0 10px', 'important');
        kids[m].style.setProperty('justify-content', 'center', 'important');
        kids[m].style.setProperty('text-align', 'center', 'important');
        kids[m].style.setProperty('font-size', '13px', 'important');
        kids[m].style.setProperty('white-space', 'nowrap', 'important');
        kids[m].style.setProperty('overflow', 'hidden', 'important');
      }
    }
  }

  /* 4) 라벨 + 값이 좌우로 떨어진 줄 → 위아래로 */
  function stackRows() {
    var all = [].slice.call(document.querySelectorAll('div'));
    for (var i = 0; i < all.length; i++) {
      var box = all[i], cs = getComputedStyle(box);
      var two = cs.display === 'grid' && cs.gridTemplateColumns.split(' ').length === 2;
      if (!two) continue;
      var kids = [].slice.call(box.children).filter(function (c) { return c.nodeType === 1; });
      if (kids.length !== 2) continue;
      var w = box.getBoundingClientRect().width;
      if (w < 240) continue;
      var first = kids[0].getBoundingClientRect().width;
      if (first > w * 0.55) continue;
      if (done(box, 'stack')) continue;
      box.style.setProperty('grid-template-columns', '1fr', 'important');
      box.style.setProperty('gap', '6px', 'important');
    }
  }

  /* 5) 장식용 큰 동그라미: 자리만 차지하지 않게 줄이기 */
  function shrinkCircles() {
    var all = [].slice.call(document.querySelectorAll('div,span'));
    for (var i = 0; i < all.length; i++) {
      var el = all[i], cs = getComputedStyle(el), r = el.getBoundingClientRect();
      if (parseFloat(cs.borderRadius) < r.width / 2 - 2) continue;
      if (r.width < 92 || r.width > 200) continue;
      if (Math.abs(r.width - r.height) > 6) continue;
      if ((el.textContent || '').trim().length > 3) continue;
      if (done(el, 'circle')) continue;
      el.style.setProperty('width', '62px', 'important');
      el.style.setProperty('height', '62px', 'important');
      el.style.setProperty('flex', '0 0 62px', 'important');
    }
  }

  function run() {
    if (!MOBILE()) return;
    try { floatBar(); } catch (e) {}
    try { swipeCards(); } catch (e) {}
    try { pillGrid(); } catch (e) {}
    try { stackRows(); } catch (e) {}
    try { shrinkCircles(); } catch (e) {}
  }

  function boot() {
    run();
    setTimeout(run, 700);
    setTimeout(run, 1800);
    setTimeout(run, 3500);
    var t = null;
    new MutationObserver(function () { clearTimeout(t); t = setTimeout(run, 400); })
      .observe(document.documentElement, { childList: true, subtree: true });
    window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(run, 300); });
  }

  if (document.readyState === 'complete') boot();
  else window.addEventListener('load', boot);
})();
