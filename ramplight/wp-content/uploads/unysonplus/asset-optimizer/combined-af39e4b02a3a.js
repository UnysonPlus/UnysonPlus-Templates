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
var texts = [], out = [], walk = function (n) {
for (var c = n.firstChild; c; c = c.nextSibling) {
if (c.nodeType === 3) { texts.push(c); } else if (c.nodeType === 1 && !/^(SCRIPT|STYLE|TEMPLATE|SVG)$/i.test(c.nodeName)) { walk(c); }
}
};
walk(target);
for (var t = 0; t < texts.length; t++) {
var node = texts[t], text = node.nodeValue, frag = document.createDocumentFragment(), i;
if (!/\S/.test(text)) { continue; }
if (mode === 'words') {
var parts = text.split(/(\s+)/);
for (i = 0; i < parts.length; i++) {
if (parts[i] === '') { continue; }
if (/^\s+$/.test(parts[i])) { frag.appendChild(document.createTextNode(parts[i])); continue; }
var w = piece(parts[i]); frag.appendChild(w); out.push(w);
}
} else {
var chars = Array.from ? Array.from(text) : text.split('');
for (i = 0; i < chars.length; i++) {
if (/\s/.test(chars[i])) { frag.appendChild(document.createTextNode(chars[i])); continue; }
var c = piece(chars[i]); frag.appendChild(c); out.push(c);
}
}
node.parentNode.replaceChild(frag, node);
}
return out;
}
function wrapLines(target) {
var words = wrapPieces(target, 'words');
if (!words.length) { return []; }
var leaves = [], walk = function (n, chain) {
for (var c = n.firstChild; c; c = c.nextSibling) {
if (c.nodeType === 1 && !(c.classList && c.classList.contains('upw-text-piece')) && c.getElementsByClassName('upw-text-piece').length) { walk(c, chain.concat([c])); }
else { leaves.push({ n: c, chain: chain }); }
}
};
walk(target, []);
var line = -1, top = null, i;
for (i = 0; i < leaves.length; i++) {
var n = leaves[i].n;
if (n.nodeType === 1 && n.classList && n.classList.contains('upw-text-piece')) {
var r = n.getBoundingClientRect();
if (top === null || r.top > top + r.height * 0.5) { line++; top = r.top; }
}
leaves[i].line = Math.max(line, 0);
}
var lineSpans = [], cur = null, stack = [], used = [];
for (i = 0; i < leaves.length; i++) {
var L = leaves[i];
if (!cur || L.line !== lineSpans.length - 1) {
cur = document.createElement('span'); cur.className = 'upw-text-line';
lineSpans.push(cur); stack = [];
}
var k = 0;
while (k < stack.length && k < L.chain.length && stack[k].orig === L.chain[k]) { k++; }
stack.length = k;
for (; k < L.chain.length; k++) {
var o = L.chain[k], cl = o.cloneNode(false);
if (used.indexOf(o) >= 0) { cl.removeAttribute('id'); } else { used.push(o); }
(k ? stack[k - 1].el : cur).appendChild(cl);
stack.push({ orig: o, el: cl });
}
(stack.length ? stack[stack.length - 1].el : cur).appendChild(L.n);
}
target.textContent = '';
for (i = 0; i < lineSpans.length; i++) { target.appendChild(lineSpans[i]); }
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