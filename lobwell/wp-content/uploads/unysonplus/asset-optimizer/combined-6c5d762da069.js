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
PH.tilt_inertia = function (el) {
var max = num(el, 'max-tilt', 14);
var rx = 0, ry = 0, vrx = 0, vry = 0, tx = 0, ty = 0, active = false;
el.style.willChange = 'transform';
function loop() {
vrx += (tx - rx) * 0.15; vrx *= 0.75; rx += vrx; vry += (ty - ry) * 0.15; vry *= 0.75; ry += vry;
TF(el, 'perspective(600px) rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg)');
if (tx === 0 && ty === 0 && Math.abs(rx) < 0.1 && Math.abs(ry) < 0.1 && Math.abs(vrx) < 0.02) { TF(el, 'perspective(600px)'); active = false; return false; }
return true;
}
el.addEventListener('pointermove', function (e) { var r = el.getBoundingClientRect(); var px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5; tx = -py * max * 2; ty = px * max * 2; if (!active) { active = true; add(loop); } });
el.addEventListener('pointerleave', function () { tx = 0; ty = 0; });
};
})();
;