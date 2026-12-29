(function () {
'use strict';
var cfg = window.upwPhysicsCfg || {};
var mql = window.matchMedia || function () { return { matches: false }; };
var REDUCE = cfg.reducedMotion !== false && mql('(prefers-reduced-motion: reduce)').matches;
var isTouch = mql('(hover: none), (pointer: coarse)').matches;
var isMobile = (window.innerWidth || 1024) < 768;
var RAF = window.upwAnimRaf;
function add(fn) { if (RAF) { RAF.add(fn); } }
function remove(fn) { if (RAF) { RAF.remove(fn); } }
function num(el, attr, dflt) { var v = parseFloat(el.getAttribute('data-phys-' + attr)); return isNaN(v) ? dflt : v; }
function TF(el, s) { el.style.transform = s; }
function observe(el, fn) {
el.style.willChange = 'transform';
el.__pvis = false;
function show() { if (!el.__pvis && !document.hidden) { el.__pvis = true; add(fn); } }
function hide() { el.__pvis = false; remove(fn); }
if (window.upwInView) { window.upwInView(el, function (v) { if (v) { show(); } else { hide(); } }, { threshold: 0.01 }); }
else { show(); }
}
function entrance(el, run) {
el.style.willChange = 'transform, opacity';
if (!window.upwInView) { run(); return; }
window.upwInView(el, function (v) { if (v) { run(); } }, { threshold: 0.15, once: true });
}
function springTo(from, to, k, damp, apply, done) {
var x = from, v = 0;
add(function () {
v += (to - x) * k; v *= damp; x += v; apply(x);
if (Math.abs(x - to) < 0.3 && Math.abs(v) < 0.05) { apply(to); if (done) { done(); } return false; }
return true;
});
}
var TAU = Math.PI * 2;
var PH = window.upwPhys || (window.upwPhys = {});
window.upwPhysApi = {
cfg: cfg, num: num, TF: TF, add: add, remove: remove, observe: observe, entrance: entrance,
springTo: springTo, TAU: TAU
};
var POINTER = { spring: 1, attract: 1, repel: 1, orbit_cursor: 1, rubber_band: 1, tilt_inertia: 1 };
function setup(el) {
if (el.__upwPhys) { return; }
var fx = el.getAttribute('data-phys');
if (!fx) { return; }
var fn = PH[fx];
if (!fn) { return; }
el.__upwPhys = true;
if (REDUCE) { return; }
if (cfg.disableMobile && isMobile) { return; }
if (POINTER[fx] && isTouch) { return; }
el.classList.add('sc-phys-ready');
try { fn(el); } catch (e) { }
}
function init() { Array.prototype.forEach.call(document.querySelectorAll('[data-phys]'), setup); }
if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', init); } else { setTimeout(init, 0); }
window.upwPhysRescan = init;
})();
;
(function(){"use strict";
var API=window.upwPhysApi||(window.upwPhysApi={}),PH=window.upwPhys||(window.upwPhys={});
var num=API.num,TF=API.TF,add=API.add,remove=API.remove,observe=API.observe,entrance=API.entrance,springTo=API.springTo,TAU=API.TAU,follow=API.follow,drag=API.drag,reactScale=API.reactScale,bindTrigger=API.bindTrigger;
PH.gravity = function (el) {
var drop = num(el, 'drop', 120), bounce = num(el, 'bounce', 0.5);
TF(el, 'translateY(' + (-drop) + 'px)'); el.style.opacity = '0';
entrance(el, function () {
var y = -drop, v = 0, g = drop * 0.012 + 0.6, op = 0;
add(function () {
v += g; y += v;
if (y >= 0) { y = 0; v = -v * bounce; if (Math.abs(v) < 0.6) { TF(el, 'translateY(0)'); el.style.opacity = '1'; return false; } }
op = Math.min(1, op + 0.14); TF(el, 'translateY(' + y.toFixed(2) + 'px)'); el.style.opacity = op.toFixed(2); return true;
});
});
};
})();
;