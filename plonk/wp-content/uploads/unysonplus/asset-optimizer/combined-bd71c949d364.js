(window.upwStackFx = window.upwStackFx || {}).stack = function (i, cp, prevCp, ctx) {
var I = ctx.intensity, center = ctx.center, parts = [], opacity = null, filter = '', origin = 'center top';
parts.push('scale(' + (1 - I * 0.12 * cp).toFixed(4) + ')');
return { transform: parts.length ? parts.join(' ') : 'none', opacity: opacity, filter: filter, origin: origin };
};
;
(function () {
'use strict';
if (typeof window === 'undefined' || typeof document === 'undefined') return;
var cfg = window.upwStickyStackCfg || {};
function reducedMotion() { return cfg.reducedMotion && (window.upwReduceMotion ? window.upwReduceMotion() : (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)); }
function isMobile() { return cfg.disableMobile && (window.upwIsMobile ? window.upwIsMobile() : (window.matchMedia && window.matchMedia('(max-width: 767px)').matches)); }
function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
function num(el, attr, dflt) { var v = parseFloat(el.getAttribute(attr)); return isNaN(v) ? dflt : v; }
var AWAY = { peel: 1, push: 1 };
function skipped(c) { return c.classList.contains('upw-ss-skip') || !!c.querySelector(':scope > .upw-ss-skip, :scope > * > .upw-ss-skip'); }
function cardsOf(sec) {
var found = window.upwHostItems ? window.upwHostItems(sec) : null;
if (found) {
var items = found.items.slice(sec.getAttribute('data-ss-skip-first') === '1' ? 1 : 0).filter(function (c) { return !skipped(c); });
if (items.length < 2) { return []; }
var a = items[0].getBoundingClientRect(), b = items[1].getBoundingClientRect();
if (b.top < a.bottom - 1 && Math.abs(b.left - a.left) > 1) { found.box.classList.add('upw-ss-col'); }
return items;
}
var row = sec.querySelector('.fw-row') || sec.querySelector('.upw-row') || sec;
var cols = Array.prototype.slice.call(row.querySelectorAll(':scope > [class*="fw-col"]'));
if (sec.getAttribute('data-ss-skip-first') === '1' && cols.length) { cols = cols.slice(1); }
cols = cols.filter(function (c) { return !skipped(c); });
if (cols.length >= 2) return cols;
return Array.prototype.slice.call(sec.children).filter(function (c) { return c.offsetHeight > 40; });
}
function initSection(sec) {
if (sec._upwSs) { return; }
var cards = cardsOf(sec);
if (cards.length < 2) return;
sec._upwSs = true;
var style = sec.getAttribute('data-ss-style') || 'stack';
var offset = num(sec, 'data-ss-offset', 40);
var gap = num(sec, 'data-ss-gap', 18);
var intensity = clamp(num(sec, 'data-ss-intensity', 0.5), 0, 1);
var n = cards.length, center = (n - 1) / 2, away = !!AWAY[style];
var fx = window.upwStackFx && window.upwStackFx[style];
cards.forEach(function (card, i) {
card.classList.add('upw-ss-card');
card.style.position = 'sticky';
card.style.top = (offset + i * gap) + 'px';
card.style.zIndex = String(away ? (n - i) : (i + 1));
card.style.willChange = 'transform, opacity, filter';
});
function cover(i) {
if (i < 0) return 1;
if (i >= n - 1) return 0;
var cr = cards[i].getBoundingClientRect(), nr = cards[i + 1].getBoundingClientRect();
var visible = nr.top - cr.top;
return 1 - clamp(cr.height ? visible / cr.height : 0, 0, 1);
}
var ctx = { intensity: intensity, center: center };
function tick() {
if (!fx) { return; }
var sr = sec.getBoundingClientRect();
if (sr.bottom < -200 || sr.top > (window.innerHeight || 0) + 200) { return; }
var covers = [];
for (var i = 0; i < n; i++) { covers[i] = cover(i); }
var prev = 1;
for (var j = 0; j < n; j++) {
var s = fx(j, covers[j], prev, ctx) || {};
var card = cards[j];
card.style.transform = s.transform || 'none';
card.style.transformOrigin = s.origin || 'center top';
card.style.opacity = s.opacity == null ? '' : String(s.opacity.toFixed(3));
card.style.filter = s.filter || '';
prev = covers[j];
}
}
var lastY = -1;
function frame() {
if (!document.documentElement.contains(sec)) { return false; }
var y = window.upwAnimRaf.scrollY;
if (y === lastY) { return; }
lastY = y;
tick();
}
function onResize() { if (!document.documentElement.contains(sec)) { window.removeEventListener('resize', onResize); return; } lastY = -1; }
window.addEventListener('resize', onResize, { passive: true });
window.upwAnimRaf.add(frame);
tick();
}
function init() {
if (reducedMotion() || isMobile()) return;
var els = document.querySelectorAll('.upw-sticky-stack');
Array.prototype.forEach.call(els, initSection);
}
if (document.readyState !== 'loading') { setTimeout(init, 0); } else { document.addEventListener('DOMContentLoaded', init); }
window.upwSsRescan = init;
})();
;