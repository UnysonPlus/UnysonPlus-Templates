(function () {
'use strict';
var cfg = window.upwTextCfg || {};
var mql = window.matchMedia || function () { return { matches: false }; };
var reduce = cfg.reducedMotion && mql('(prefers-reduced-motion: reduce)').matches;
function targetsOf(el) {
var list = el.querySelectorAll('h1,h2,h3,h4,h5,h6,p,li,blockquote,.sc-text-target');
return list.length ? Array.prototype.slice.call(list) : [el];
}
function onView(el, cb) {
window.upwInView(el, function (inView) { if (inView) { cb(); } }, { threshold: 0.2, rootMargin: '0px 0px -8% 0px', once: true });
}
function piece(txt) {
var s = document.createElement('span');
s.className = 'upw-text-piece';
s.textContent = txt;
return s;
}
function wrapPieces(target, mode) {
var text = target.textContent, frag = document.createDocumentFragment(), out = [], i;
target.textContent = '';
if (mode === 'words') {
var parts = text.split(/(\s+)/);
for (i = 0; i < parts.length; i++) {
if (parts[i] === '') { continue; }
if (/^\s+$/.test(parts[i])) { frag.appendChild(document.createTextNode(parts[i])); continue; }
var w = piece(parts[i]); frag.appendChild(w); out.push(w);
}
} else {
for (i = 0; i < text.length; i++) {
if (text[i] === ' ') { frag.appendChild(document.createTextNode(' ')); continue; }
var c = piece(text[i]); frag.appendChild(c); out.push(c);
}
}
target.appendChild(frag);
return out;
}
function wrapLines(target) {
var words = wrapPieces(target, 'words');
if (!words.length) { return []; }
for (var i = 0; i < words.length; i++) { words[i]._top = words[i].offsetTop; }
var nodes = Array.prototype.slice.call(target.childNodes);
var lines = [], cur = [], top = null;
for (i = 0; i < nodes.length; i++) {
var n = nodes[i];
if (n.nodeType === 1 && n.classList && n.classList.contains('upw-text-piece')) {
if (top === null) { top = n._top; }
if (Math.abs(n._top - top) > 2) { lines.push(cur); cur = []; top = n._top; }
}
cur.push(n);
}
if (cur.length) { lines.push(cur); }
var lineSpans = [];
for (i = 0; i < lines.length; i++) {
var line = document.createElement('span'); line.className = 'upw-text-line';
for (var j = 0; j < lines[i].length; j++) { line.appendChild(lines[i][j]); }
target.appendChild(line); lineSpans.push(line);
}
return lineSpans;
}
function cssEffect(cls) { return function (el, target) { target.classList.add(cls); }; }
function cssTriggered(cls) {
return function (el, target) {
var t = target; t.classList.add(cls);
if ((el.getAttribute('data-text-trigger') || 'hover') === 'view') { onView(el, function () { t.classList.add('is-on'); }); }
};
}
function bindTriggers(el, play) {
var t = (el.getAttribute('data-text-trigger') || 'view').split(/\s+/).filter(Boolean);
if (!t.length) { t = ['view']; }
var has = function (x) { return t.indexOf(x) >= 0; };
if (has('load')) { play(); }
if (has('view')) { onView(el, play); }
if (has('click')) { el.addEventListener('click', play); }
if (has('hover')) { el.addEventListener('mouseenter', play); }
}
var FLAP = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
var GLYPH = 'ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿ0123456789ABCDEF';
var H = window.upwText || (window.upwText = {});
window.upwTextApi = {
cfg: cfg, reduce: reduce,
targetsOf: targetsOf, onView: onView, piece: piece, wrapPieces: wrapPieces, wrapLines: wrapLines,
cssEffect: cssEffect, cssTriggered: cssTriggered, bindTriggers: bindTriggers,
FLAP: FLAP, GLYPH: GLYPH
};
var REVEAL_IDS = { split_reveal: 1, blur: 1, mask: 1, flip3d: 1, scale: 1, slide: 1, bounce: 1, random: 1, skew: 1 };
function init() {
if (reduce) { return; }
var nodes = document.querySelectorAll('[data-text]');
Array.prototype.forEach.call(nodes, function (wrap) {
if (wrap._upwText) { return; }
var fx = wrap.getAttribute('data-text');
var targets = targetsOf(wrap);
if (REVEAL_IDS[fx] && wrap.getAttribute('data-text-seq') === 'cascade' && targets.length > 1) {
wrap._upwText = true;
try { if (window.upwTextApi.doRevealCascade) { window.upwTextApi.doRevealCascade(wrap, targets, fx); } } catch (e) { }
return;
}
var fn = H[fx];
if (!fn) { return; }
wrap._upwText = true;
targets.forEach(function (target) {
try { fn(wrap, target); } catch (e) { }
});
});
}
function boot() { if (document.fonts && document.fonts.ready) { document.fonts.ready.then(init); } else { setTimeout(init, 0); } }
if (document.readyState !== 'loading') { boot(); } else { document.addEventListener('DOMContentLoaded', boot); }
window.upwTextRescan = init;
})();
;
(function(){"use strict";
var API=window.upwTextApi||(window.upwTextApi={}),H=window.upwText||(window.upwText={});
var reduce=API.reduce,targetsOf=API.targetsOf,onView=API.onView,piece=API.piece,wrapPieces=API.wrapPieces,wrapLines=API.wrapLines,translateFrom=API.translateFrom,doReveal=API.doReveal,cssEffect=API.cssEffect,cssTriggered=API.cssTriggered,FLAP=API.FLAP,GLYPH=API.GLYPH;
H.countup = function (el, target) {
var tw = document.createTreeWalker(target, NodeFilter.SHOW_TEXT, null), t = null, nd;
while ((nd = tw.nextNode())) { if (/\d/.test(nd.nodeValue)) { t = nd; break; } }
if (!t) { return; }
var lead = t.nodeValue.match(/^\s*/)[0], trail = t.nodeValue.match(/\s*$/)[0], raw = t.nodeValue.trim();
var m = raw.match(/^([^\d-]*)(-?[\d.,]+)(.*)$/);
if (!m) { return; }
var pre = m[1], numStr = m[2], suf = m[3];
var decimals = (numStr.split('.')[1] || '').length, hasComma = numStr.indexOf(',') >= 0;
var goal = parseFloat(numStr.replace(/,/g, ''));
if (isNaN(goal)) { return; }
var dur = (parseFloat(el.getAttribute('data-text-duration')) || 1.6) * 1000;
function fmt(n) {
var s = decimals ? n.toFixed(decimals) : Math.round(n).toString();
if (hasComma) { var pp = s.split('.'); pp[0] = pp[0].replace(/\B(?=(\d{3})+(?!\d))/g, ','); s = pp.join('.'); }
return lead + pre + s + suf + trail;
}
t.nodeValue = fmt(0);
var runId = 0;
function run() { var myId = ++runId, start = null; var f = function (tm) { if (myId !== runId) { return false; } if (!start) { start = tm; } var p = Math.min(1, (tm - start) / dur); t.nodeValue = fmt(goal * (1 - Math.pow(1 - p, 3))); if (p >= 1) { t.nodeValue = fmt(goal); return false; } }; if (f(0) !== false) { window.upwAnimRaf.add(f); } }
API.bindTriggers(el, run);
};
})();
;