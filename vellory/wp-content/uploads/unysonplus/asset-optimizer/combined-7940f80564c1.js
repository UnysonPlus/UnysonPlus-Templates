(function () {
'use strict';
var VERT = 'attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
var FRAG = [
'precision highp float;',
'varying vec2 v;',
'uniform sampler2D a, b;',
'uniform float t, as;',
'uniform vec2 n, sa, sb;',
'uniform vec3 c;',
'float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }',
'float ns(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);',
'  return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }',
'float fb(vec2 p){ float s = 0., w = .5; for (int i = 0; i < 5; i++) { s += w * ns(p); p = p * 2.03 + 7.; w *= .5; } return s; }',
'void main(){',
'  vec2 ua = (v - .5) * sa + .5; ua.y = 1. - ua.y;',
'  vec2 ub = (v - .5) * sb + .5; ub.y = 1. - ub.y;',
'  if (t >= 1.) { gl_FragColor = texture2D(b, ub); return; }',
'  vec2 q = (v - n) * vec2(as, 1.);',
'  float f = fb(q * 3.2 + vec2(t * 1.1, -t * .7) + fb(q * 5. - t) * 1.3);',
'  float d = length(q) / max(as, 1.) * 1.02 + (f - .5) * .62;',
'  float e = t * 1.75 - .36;',
'  float k = smoothstep(e + .1, e - .12, d);',
'  vec3 col = mix(texture2D(a, ua).rgb, texture2D(b, ub).rgb, k);',
'  float m = smoothstep(.42, .0, abs(d - e - .02)) * (.55 + .65 * f) * smoothstep(0., .1, t) * smoothstep(1., .72, t);',
'  gl_FragColor = vec4(mix(col, c, clamp(m, 0., 1.)), 1.);',
'}'
].join('\n');
function readCfg(section) {
try { return JSON.parse(window.atob(section.getAttribute('data-story-mist') || '')) || {}; } catch (e) { return {}; }
}
function isPhone() { return !!(window.matchMedia && window.matchMedia('(max-width: 767px)').matches); }
function pick(cfg) {
var phone = isPhone() && cfg.phone && cfg.phone.length;
return {
list: phone ? cfg.phone : (cfg.pics || []),
x: +(phone ? cfg.px : cfg.x), y: +(phone ? cfg.py : cfg.y)
};
}
function firstImg(node) { return node.tagName === 'IMG' ? node : node.querySelector('img'); }
function bestSrc(im) {
var best = im.getAttribute('src') || im.getAttribute('data-src') || im.currentSrc || '', bw = 0;
String(im.getAttribute('srcset') || im.getAttribute('data-srcset') || '').split(',').forEach(function (c) {
var m = c.trim().match(/^(\S+)\s+(\d+(?:\.\d+)?)([wx])$/), n = m ? (m[3] === 'x' ? m[2] * 1000 : +m[2]) : 0;
if (n > bw) { bw = n; best = m[1]; }
});
return best;
}
function rgb(s) {
var m;
s = String(s || '').trim();
if ((m = s.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i))) {
var hx = m[1].length === 3 ? m[1].replace(/./g, '$&$&') : m[1];
return [parseInt(hx.slice(0, 2), 16) / 255, parseInt(hx.slice(2, 4), 16) / 255, parseInt(hx.slice(4, 6), 16) / 255];
}
if ((m = s.match(/rgba?\(\s*([\d.]+)[ ,]+([\d.]+)[ ,]+([\d.]+)/i))) { return [m[1] / 255, m[2] / 255, m[3] / 255]; }
return [1, 0.985, 0.97];
}
function cover(iw, ih, cw, ch) { var ir = iw / ih, cr = cw / ch; return ir > cr ? [cr / ir, 1] : [1, ir / cr]; }
function makeInstance(ctx) {
var section = ctx.section, cfg = readCfg(section), p = pick(cfg), list = p.list.slice(), own = [];
var stage = section.classList.contains('upw-story--stage');
if (!list.length) {
ctx.layers.forEach(function (l) {
var im = firstImg(l);
if (im) { own.push(im); }
list.push(im ? bestSrc(im) : '');
});
}
if (!list.some(Boolean)) { return null; }
var dur = Math.max(0.3, +cfg.dur || 1.7), col = rgb(cfg.colour);
var RAF = window.upwAnimRaf;
var wrap = document.createElement('div');
wrap.className = stage ? 'upw-story-backdrop upw-story-mist' : 'upw-story-mist upw-story-mist--panel';
wrap.setAttribute('aria-hidden', 'true');
var still = document.createElement('img');
still.className = 'upw-story-mist__still';
still.alt = '';
still.decoding = 'async';
var canvas = document.createElement('canvas');
canvas.className = 'upw-story-mist__canvas';
wrap.appendChild(still);
wrap.appendChild(canvas);
var host = ctx.media, bd = stage ? host.querySelector(':scope > .upw-story-backdrop') : null;
if (bd) { host.insertBefore(wrap, bd.nextSibling); }
else if (stage) { host.insertBefore(wrap, host.firstChild); }
else {
if (getComputedStyle(host).position === 'static') { host.style.position = 'relative'; }
host.appendChild(wrap);
}
section.classList.add('upw-story--mist');
if (stage) { section.classList.add('upw-story--has-backdrop'); }
own.forEach(function (im) { im.classList.add('upw-story-mist-src'); });
var gl = null, prog = null, buf = null, U = {};
try { gl = canvas.getContext('webgl', { alpha: false, antialias: false, premultipliedAlpha: false }); } catch (e) { gl = null; }
function sh(type, src) { var o = gl.createShader(type); gl.shaderSource(o, src); gl.compileShader(o); return gl.getShaderParameter(o, gl.COMPILE_STATUS) ? o : null; }
if (gl) {
var vs = sh(gl.VERTEX_SHADER, VERT), fs = sh(gl.FRAGMENT_SHADER, FRAG);
if (vs && fs) {
prog = gl.createProgram();
gl.attachShader(prog, vs); gl.attachShader(prog, fs);
gl.bindAttribLocation(prog, 0, 'p');
gl.linkProgram(prog);
if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { prog = null; }
}
if (prog) {
gl.useProgram(prog);
buf = gl.createBuffer();
gl.bindBuffer(gl.ARRAY_BUFFER, buf);
gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
gl.enableVertexAttribArray(0);
gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
['a', 'b', 't', 'as', 'n', 'sa', 'sb', 'c'].forEach(function (k) { U[k] = gl.getUniformLocation(prog, k); });
gl.uniform1i(U.a, 0); gl.uniform1i(U.b, 1);
gl.uniform3f(U.c, col[0], col[1], col[2]);
} else { gl = null; }
}
if (!gl && canvas.parentNode) { canvas.parentNode.removeChild(canvas); }
var imgs = [], tex = [], ready = [], from = 0, to = 0, t = 1, last = null, dead = false, loaded = false, w = 0, h = 0;
function at(i) { return Math.max(0, Math.min(list.length - 1, i)); }
function glOff() {
if (!gl) { return; }
try { tex.forEach(function (x) { if (x) { gl.deleteTexture(x); } }); if (buf) { gl.deleteBuffer(buf); } if (prog) { gl.deleteProgram(prog); } } catch (e) {}
gl = null;
if (canvas.parentNode) { canvas.parentNode.removeChild(canvas); }
wrap.classList.remove('is-gl');
}
canvas.addEventListener('webglcontextlost', function (e) { e.preventDefault(); RAF.remove(frame); glOff(); still.src = list[to] || still.src; });
function upload(i) {
if (!gl || !imgs[i] || !imgs[i].naturalWidth) { return; }
try {
var x = tex[i] || gl.createTexture();
gl.activeTexture(gl.TEXTURE2);
gl.bindTexture(gl.TEXTURE_2D, x);
gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, imgs[i]);
gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
tex[i] = x; ready[i] = true;
} catch (e) { glOff(); }
}
function load() {
if (loaded || dead) { return; }
loaded = true;
list.forEach(function (src, i) {
if (!src) { return; }
var im = new Image();
im.decoding = 'async';
im.onload = function () {
if (dead) { return; }
upload(i);
if (i === to) { still.src = src; draw(); }
};
im.src = src;
imgs[i] = im;
});
if (list[to]) { still.src = list[to]; }
}
function size() {
if (dead) { return; }
var r = wrap.getBoundingClientRect(), q = Math.min(window.devicePixelRatio || 1, 1.5);
w = Math.max(1, Math.round(r.width)); h = Math.max(1, Math.round(r.height));
if (gl) {
canvas.width = Math.round(w * q); canvas.height = Math.round(h * q);
gl.viewport(0, 0, canvas.width, canvas.height);
}
draw();
}
function draw() {
if (!gl || dead || !ready[to]) { return; }
var A = ready[from] ? from : to;
var ib = imgs[to], ia = imgs[A];
var sa = cover(ia.naturalWidth, ia.naturalHeight, w, h), sb = cover(ib.naturalWidth, ib.naturalHeight, w, h);
gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex[A]);
gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, tex[to]);
gl.uniform1f(U.t, Math.min(1, t));
gl.uniform1f(U.as, w / h);
gl.uniform2f(U.sa, sa[0], sa[1]);
gl.uniform2f(U.sb, sb[0], sb[1]);
gl.uniform2f(U.n, 0.5 + ((isNaN(p.x) ? 0.5 : p.x) - 0.5) / sb[0], 0.5 - ((isNaN(p.y) ? 0.5 : p.y) - 0.5) / sb[1]);
gl.drawArrays(gl.TRIANGLES, 0, 3);
wrap.classList.add('is-gl');
}
function frame(ts) {
if (dead) { return false; }
if (last === null) { last = ts; }
t += Math.min(0.06, (ts - last) / 1000) / dur;
last = ts;
if (t >= 1) { t = 1; from = to; still.src = list[to]; draw(); return false; }
draw();
}
function onResize() { size(); }
window.addEventListener('resize', onResize);
var stopNear = null;
if (typeof window.upwInView === 'function') {
stopNear = window.upwInView(section, function (on) { if (on) { load(); } }, { rootMargin: '250% 0px', once: true });
} else if ('IntersectionObserver' in window) {
var io = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { io.disconnect(); load(); } }, { rootMargin: '250% 0px' });
io.observe(section);
stopNear = function () { io.disconnect(); };
} else { load(); }
size();
return {
go: function (i) {
i = at(i);
if (dead || i === to) { return; }
load();
if (!list[i]) { return; }
var smooth = gl && ready[i] && ready[to];
from = to; to = i;
if (!smooth) { t = 1; from = to; still.src = list[i]; draw(); return; }
t = 0; last = null;
RAF.remove(frame); RAF.add(frame);
},
dispose: function () {
if (dead) { return; }
RAF.remove(frame);
glOff();
dead = true;
window.removeEventListener('resize', onResize);
if (typeof stopNear === 'function') { try { stopNear(); } catch (e) {} }
if (wrap.parentNode) { wrap.parentNode.removeChild(wrap); }
own.forEach(function (im) { im.classList.remove('upw-story-mist-src'); });
section.classList.remove('upw-story--mist');
}
};
}
(window.upwStoryFx = window.upwStoryFx || {}).mist = {
onActivate: function (layer, i, ctx) {
var section = ctx.section;
if (section.__upwMistFailed) { return; }
var inst = section.__upwMist;
if (!inst) {
inst = makeInstance(ctx);
if (!inst) { section.__upwMistFailed = true; return; }
section.__upwMist = inst;
(section.__upwStoryCleanup = section.__upwStoryCleanup || []).push(function () { inst.dispose(); section.__upwMist = null; });
}
inst.go(i);
},
onPlain: function (section, scenes) {
var p = pick(readCfg(section));
if (!p.list.length || !scenes || !scenes.length) { return; }
section.classList.add('upw-story--mist-plain');
scenes.forEach(function (s, k) {
var src = p.list[Math.min(k, p.list.length - 1)];
if (!src) { return; }
s.classList.add('upw-story-mist-scene');
s.style.backgroundImage = 'url("' + String(src).replace(/["\\\n\r]/g, '') + '")';
s.style.backgroundPosition = (Math.round((isNaN(p.x) ? 0.5 : p.x) * 100)) + '% ' + (Math.round((isNaN(p.y) ? 0.5 : p.y) * 100)) + '%';
});
}
};
})();
;
(function () {
'use strict';
var cfg = window.upwStoryCfg || {};
var mql = window.matchMedia || function () { return { matches: false }; };
var reduce = cfg.reducedMotion !== false && (window.upwReduceMotion ? window.upwReduceMotion() : mql('(prefers-reduced-motion: reduce)').matches);
var isMobile = window.upwIsMobile ? window.upwIsMobile() : ((window.innerWidth || 1024) < 768);
var FX = window.upwStoryFx || (window.upwStoryFx = {});
function contentKids(node) {
var n = node, flex = n && n.classList.contains('fw-flexbox') ? window.upwHostItems(n) : null;
if (flex && flex.items.length > 1) { return flex.items; }
if (flex) { n = flex.items[0] || n; }
while (n && n.children && n.children.length === 1 && n.children[0].nodeType === 1) {
n = n.children[0];
}
return n ? Array.prototype.filter.call(n.children, function (c) { return c.nodeType === 1; }) : [];
}
function rowOf(el, wrap) {
var flex = window.upwHostItems ? window.upwHostItems(el) : null;
if (flex) {
var box = flex.box;
var pre = wrap ? box.querySelector(':scope > .upw-story-stage') : null;
if (pre) {
return { row: pre, cols: Array.prototype.filter.call(pre.children, function (c) {
return c.nodeType === 1 && /(^|\s)upw-story-scene(\s|$)/.test(c.className);
}), flex: true };
}
if (wrap && box === el && flex.items.length) {
box = document.createElement('div');
el.insertBefore(box, flex.items[0]);
flex.items.forEach(function (c) { box.appendChild(c); });
}
return { row: box, cols: flex.items, flex: true };
}
var row = el.querySelector('.fw-row') || el.querySelector('[class*="fw-row"]');
return row ? { row: row, cols: Array.prototype.filter.call(row.children, function (c) {
return c.nodeType === 1 && /(^|\s)fw-col/.test(c.className);
}) } : null;
}
var tracked = [];
function buildBackdrop(el, bcfg, teardown) {
var wrap = document.createElement('div');
wrap.className = 'upw-story-backdrop';
wrap.setAttribute('aria-hidden', 'true');
var api = { update: function () {} };
var list = bcfg.type === 'sequence' && bcfg.frames && bcfg.frames.length > 1 ? bcfg.frames : [];
if (bcfg.type === 'sequence' && !list.length && bcfg.pattern) {
for (var f = 0; f < Math.max(2, bcfg.count | 0); f++) {
var num = String((bcfg.start | 0) + f);
while (num.length < (bcfg.pad | 0)) { num = '0' + num; }
list.push(bcfg.pattern.replace('%d', num));
}
}
var restAt = bcfg.rest | 0;
if (list.length && bcfg.phone && bcfg.phone.length > 1 && mql('(max-width: 767px)').matches) { list = bcfg.phone; restAt = bcfg.phoneRest | 0; }
var rest = list.length - 1;
while (rest > 0 && list[rest - 1] === list[list.length - 1]) { rest--; }
if (restAt > 0 && restAt < rest) { rest = restAt; }
if (list.length && window.upwFrames) {
var canvas = document.createElement('canvas');
wrap.appendChild(canvas);
var ctx2d = canvas.getContext('2d');
var want = 0, shown = -1, cw = 0, ch = 0;
var paint = function () {
var i = film.nearest(want), img = film.pic[i];
if (i < 0 || i === shown) { return; }
if (!cw) {
var dpr = Math.min(2, window.devicePixelRatio || 1);
cw = (canvas.clientWidth * dpr) | 0; ch = (canvas.clientHeight * dpr) | 0;
if (!cw || !ch) { cw = 0; return; }
if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; }
}
var iw = img.naturalWidth || img.width, ih = img.naturalHeight || img.height;
if (!iw || !ih) { return; }
var s = (bcfg.fit === 'contain' ? Math.min : Math.max)(cw / iw, ch / ih);
shown = i;
ctx2d.clearRect(0, 0, cw, ch);
ctx2d.drawImage(img, (cw - iw * s) / 2, (ch - ih * s) / 2, iw * s, ih * s);
pub.index = i; pub.size = [iw, ih]; pub.atEnd = (i >= rest);
try { el.dispatchEvent(new CustomEvent('upw:story-frame', { detail: { index: i, count: list.length, atEnd: pub.atEnd } })); } catch (e) {}
};
var pub = el.__storyFilm = { wrap: wrap, canvas: canvas, fit: bcfg.fit === 'contain' ? 'contain' : 'cover', count: list.length, restFrom: rest, index: -1, size: null, atEnd: false, hold: false, repaint: function () { api.update(lastP); } };
var lastP = 0;
var film = window.upwFrames({ el: el, frames: list, wait: true, paint: paint });
var started = false;
api.update = function (p) {
lastP = p;
want = Math.max(0, Math.min(list.length - 1, Math.round(p * (list.length - 1))));
if (pub.hold && shown >= rest && want < rest) { want = shown; }
film.focus(want);
if (!started) { started = true; film.load(want); }
paint();
};
var onResize = function () { cw = 0; shown = -1; paint(); };
window.addEventListener('resize', onResize);
teardown.push(function () { window.removeEventListener('resize', onResize); film.stop(); });
} else if (bcfg.type === 'video' && bcfg.url) {
var video = document.createElement('video');
video.muted = true; video.playsInline = true; video.preload = 'auto';
video.src = bcfg.url;
video.style.objectFit = bcfg.fit || 'cover';
wrap.appendChild(video);
var seekReady = false;
video.addEventListener('loadedmetadata', function () { seekReady = true; });
var lastT = -1;
api.update = function (p) {
if (!seekReady || !isFinite(video.duration)) { return; }
var t = p * video.duration;
if (Math.abs(t - lastT) < 0.033) { return; }
lastT = t;
try { video.currentTime = t; } catch (e) {}
};
} else if (bcfg.type === 'image' && bcfg.url) {
var im = document.createElement('img');
im.src = bcfg.url; im.alt = '';
im.style.objectFit = bcfg.fit || 'cover';
wrap.appendChild(im);
el.__storyFilm = { wrap: wrap, img: im, fit: bcfg.fit === 'contain' ? 'contain' : 'cover', count: 1, restFrom: 0, index: 0, size: null, atEnd: true, hold: false, repaint: function () {} };
im.addEventListener('load', function () { el.__storyFilm.size = [im.naturalWidth, im.naturalHeight]; try { el.dispatchEvent(new CustomEvent('upw:story-frame', { detail: { index: 0, count: 1, atEnd: true } })); } catch (e) {} });
}
return { el: wrap, update: api.update };
}
function buildMenu(el, row, beats, teardown) {
var mcfg = {};
try { mcfg = JSON.parse(window.atob(el.getAttribute('data-story-menu') || '')); } catch (e) {}
var names = mcfg.names || [];
var nav = document.createElement('nav');
nav.className = 'upw-story-menu';
nav.setAttribute('aria-label', mcfg.label || 'Scenes');
if (mcfg.colour) { nav.style.setProperty('--story-menu-on', mcfg.colour); }
var items = beats.map(function (s, k) {
var h = s.querySelector('h1, h2, h3, h4, h5, h6');
var b = document.createElement('button');
var t = document.createElement('span');
b.type = 'button';
t.textContent = names[k] || (h && h.textContent.trim()) || (mcfg.scene || 'Scene %d').replace('%d', k + 1);
b.appendChild(t);
b.addEventListener('click', function () { go(k); });
nav.appendChild(b);
return b;
});
el.classList.add('upw-story--menu');
if (mcfg.all) { nav.classList.add('is-all'); }
row.appendChild(nav);
var stacked = false, on = -1;
function measure() {
stacked = getComputedStyle(row).position.indexOf('sticky') < 0;
nav.classList.toggle('is-stacked', stacked);
nav.classList.remove('is-compact');
if (!mcfg.all && (window.innerWidth < 768 || items.some(function (b) { return b.firstChild.scrollWidth > b.firstChild.clientWidth + 1; }))) { nav.classList.add('is-compact'); }
if (stacked && !el.classList.contains('upw-story--has-backdrop')) {
for (var n = row, c = ''; n && n.nodeType === 1; n = n.parentElement) {
c = getComputedStyle(n).backgroundColor;
if (c && c !== 'transparent' && !/, ?0\)$/.test(c)) { break; }
c = '';
}
nav.style.setProperty('--story-menu-bg', c || '#fff');
}
}
function go(k) {
var y;
if (stacked) { y = beats[k].getBoundingClientRect().top + window.pageYOffset; }
else {
var run = Math.max(1, el.offsetHeight - (window.innerHeight || 1));
y = el.getBoundingClientRect().top + window.pageYOffset + (k ? run * (k + 0.5) / beats.length : 1);
}
if (window.__upwLenis && typeof window.__upwLenis.scrollTo === 'function') { window.__upwLenis.scrollTo(y); }
else { window.scrollTo({ top: y, behavior: 'smooth' }); }
}
measure();
window.addEventListener('resize', measure);
if (document.fonts && document.fonts.ready) { document.fonts.ready.then(measure); }
teardown.push(function () { window.removeEventListener('resize', measure); });
return { update: function (vh, p) {
var i = Math.min(beats.length - 1, Math.floor(p * beats.length));
var parts = beats.map(function (s, k) { return p * beats.length - k; });
if (stacked) {
i = 0;
parts = beats.map(function (s, k) {
var b = s.getBoundingClientRect(), f = (vh / 2 - b.top) / (b.height || 1);
if (f >= 0) { i = k; }
return f;
});
}
items.forEach(function (b, k) {
var f = Math.max(0, Math.min(1, parts[k])).toFixed(3);
if (b.__f !== f) { b.__f = f; b.style.setProperty('--f', f); }
});
if (i === on) { return; }
on = i;
items.forEach(function (b, k) {
b.classList.toggle('is-active', k === i);
if (k === i) { b.setAttribute('aria-current', 'true'); } else { b.removeAttribute('aria-current'); }
});
} };
}
function setupStage(el, teardown) {
var prog = el.getAttribute('data-story-progress') || 'dots';
var sceneLen = parseFloat(el.getAttribute('data-story-scenelen')) || 1;
var found = rowOf(el, true);
if (!found || found.cols.length < 1) { return false; }
var row = found.row, scenes = found.cols;
var persistScenes = scenes.filter(function (s) {
return /(^|\s)upw-story-persist(\s|$)/.test(s.className) || (s.querySelector && s.querySelector('.upw-story-persist'));
});
var beats = scenes.filter(function (s) { return persistScenes.indexOf(s) === -1; });
if (beats.length < 1) { beats = scenes; persistScenes = []; }
beats.forEach(function (s, k) { s.__beatIndex = k; });
el.classList.add('upw-story--boot', 'upw-story--stage');
document.documentElement.classList.add('upw-fullbleed');
if (!window.__upwSbw) {
window.__upwSbw = function () {
var h = document.documentElement, w = Math.max(0, window.innerWidth - h.clientWidth);
h.style.setProperty('--upw-sbw', w + 'px');
};
window.__upwSbw();
if ('ResizeObserver' in window) { new ResizeObserver(window.__upwSbw).observe(document.documentElement); }
window.addEventListener('resize', window.__upwSbw, { passive: true });
}
el.style.setProperty('--story-top', (parseFloat(el.getAttribute('data-story-top')) || 0) + 'px');
el.style.setProperty('--story-h', (parseFloat(el.getAttribute('data-story-h')) || 100) + 'vh');
el.style.setProperty('--story-trans', (parseFloat(el.getAttribute('data-story-trans')) || 0.6) + 's');
el.style.setProperty('--story-intensity', (parseFloat(el.getAttribute('data-story-intensity')) || 0.5));
el.style.height = 'calc(' + (beats.length * sceneLen * 100) + 'vh + var(--story-h, 100vh))';
row.classList.add('upw-story-stage');
if (found.flex) { row.classList.add('upw-story-stage--flex'); }
scenes.forEach(function (s) { s.classList.add('upw-story-layer', 'upw-story-scene'); });
scenes.forEach(function (s) {
if (/(^|\s)fw-(flex|grid|free)(\s|$)/.test(s.className)) { return; }
var run = [];
var flush = function () {
if (run.length > 1) {
var wrap = document.createElement('div');
wrap.className = 'upw-story-cta-row';
run[0].parentNode.insertBefore(wrap, run[0]);
run.forEach(function (n) { wrap.appendChild(n); });
}
run = [];
};
Array.prototype.slice.call(s.children).forEach(function (c) {
if (c.nodeType === 1 && /^(a|button)$/i.test(c.tagName)) { run.push(c); } else { flush(); }
});
flush();
});
for (var anc = row.parentElement; anc && anc !== el; anc = anc.parentElement) {
anc.style.height = '100%';
}
var backdrop = null;
var braw = el.getAttribute('data-story-backdrop');
if (braw) {
try { backdrop = buildBackdrop(el, JSON.parse(window.atob(braw)), teardown); } catch (e) { backdrop = null; }
if (backdrop) { row.insertBefore(backdrop.el, row.firstChild); }
}
var rail = null, dots = [];
var menu = prog === 'menu' ? buildMenu(el, row, beats, teardown) : null;
if (prog !== 'none' && !menu) {
rail = document.createElement('div');
rail.className = 'upw-story-progress upw-story-progress--' + (prog === 'bar' ? 'bar' : 'dots');
rail.setAttribute('aria-hidden', 'true');
if (prog === 'bar') {
rail.__isBar = true;
var fill = document.createElement('span'); fill.className = 'upw-story-progress__fill';
rail.appendChild(fill);
} else {
beats.forEach(function (s, k) {
var d = document.createElement('button');
d.type = 'button'; d.className = 'upw-story-dot';
d.addEventListener('click', function () {
var vh = window.innerHeight || 1;
var y = el.getBoundingClientRect().top + window.pageYOffset + k * sceneLen * vh + 2;
if (window.__upwLenis && typeof window.__upwLenis.scrollTo === 'function') { window.__upwLenis.scrollTo(y); }
else { window.scrollTo({ top: y, behavior: 'smooth' }); }
});
rail.appendChild(d); dots.push(d);
});
}
row.appendChild(rail);
}
var style = el.getAttribute('data-story-style') || 'crossfade';
var def = FX[style] || null;
var ctx = { intensity: parseFloat(el.getAttribute('data-story-intensity')) || 0.5, layers: beats, steps: beats, media: row, section: el };
el.__storyBeats = beats.length;
persistScenes.forEach(function (s) {
s.classList.add('upw-story-scene--persist');
var marker = (s.querySelector && s.querySelector('.upw-story-persist')) || s;
var cls = (marker.className || '') + ' ' + (s.className || '');
var mf = cls.match(/upw-persist-from-(\d+)/), mt = cls.match(/upw-persist-to-(\d+)/);
s.__pFrom = mf ? parseInt(mf[1], 10) : 0;
s.__pTo = mt ? parseInt(mt[1], 10) : (beats.length - 1);
});
var current = -1;
function activate(i) {
i = Math.max(0, Math.min(beats.length - 1, i));
if (i === current) { return; }
current = i;
beats.forEach(function (s, k) {
s.classList.toggle('is-active', k === i);
s.classList.toggle('is-past', k < i);
});
persistScenes.forEach(function (s) { s.classList.toggle('is-active', i >= s.__pFrom && i <= s.__pTo); });
if (rail && !rail.__isBar) { dots.forEach(function (d, k) { d.classList.toggle('is-active', k === i); }); }
if (def && typeof def.onActivate === 'function') {
try { def.onActivate(beats[i], i, ctx); } catch (e) {}
}
}
var exitFade = el.getAttribute('data-story-exit') === 'fade';
var exitAt = parseFloat(el.getAttribute('data-story-exit-at'));
if (isNaN(exitAt)) { exitAt = 0.78; }
var inView = true, lastFade = -1;
var bdMotion = el.getAttribute('data-story-bd-motion') || 'none';
var bdMedia = ( bdMotion !== 'none' && backdrop && backdrop.el ) ? backdrop.el : null;
var bdApply = function () {};
if ( bdMedia ) {
var bdDir = el.getAttribute('data-story-bd-dir') || 'left';
var bdInt = Math.max(0, Math.min(100, parseFloat(el.getAttribute('data-story-bd-intensity')) || 50)) / 100;
var bdPan = ( bdMotion === 'pan' || bdMotion === 'pan_dolly' );
var bdDolly = ( bdMotion === 'dolly' || bdMotion === 'pan_dolly' );
var panMax = 11 * bdInt;
var yawMax = 6 * bdInt;
var arcMax = 2.2 * bdInt;
var dollyMax = 0.14 * bdInt;
var baseScale = 1.05 + ( bdPan ? ( panMax * 2 / 100 + yawMax / 60 ) : 0 );
bdMedia.style.willChange = 'transform';
bdMedia.style.transformOrigin = '50% 50%';
bdApply = function ( p ) {
var sc = baseScale + ( bdDolly ? p * dollyMax : 0 );
var tx = 0, ty = 0, ry = 0, rx = 0;
if ( bdPan ) {
var d = ( 0.5 - p ) * 2;
var arc = Math.sin( p * Math.PI ) * arcMax;
if ( bdDir === 'left' ) { tx = d * panMax; ry = -d * yawMax; ty = -arc; }
else if ( bdDir === 'right' ) { tx = -d * panMax; ry = d * yawMax; ty = -arc; }
else if ( bdDir === 'up' ) { ty = d * panMax; rx = d * yawMax; tx = arc; }
else { ty = -d * panMax; rx = -d * yawMax; tx = arc; }
}
bdMedia.style.transform = 'perspective(1400px) translate(' + tx.toFixed(3) + '%,' + ty.toFixed(3) + '%) rotateY(' + ry.toFixed(3) + 'deg) rotateX(' + rx.toFixed(3) + 'deg) scale(' + sc.toFixed(4) + ')';
};
}
var lastP = -1;
function frame() {
var r = el.getBoundingClientRect();
var vh = window.innerHeight || 1;
var runway = Math.max(1, r.height - vh);
var p = Math.max(0, Math.min(1, -r.top / runway));
if (p === lastP) { return; }
lastP = p;
if (menu) { menu.update(vh, p); }
el.__storyProgress = p;
el.style.setProperty('--story-progress', p.toFixed(4));
activate(Math.min(beats.length - 1, Math.floor(p * beats.length)));
if (rail && rail.__isBar) { rail.firstChild.style.transform = 'scaleY(' + p + ')'; }
if (backdrop) { backdrop.update(p); }
bdApply(p);
if (def && def.scrub && typeof def.onProgress === 'function') {
try { def.onProgress(el, p, ctx); } catch (e) {}
}
if (exitFade) {
var f = p <= exitAt ? 0 : (p - exitAt) / (1 - exitAt);
f = f * f * (3 - 2 * f);
if (f !== lastFade) { row.style.opacity = String(1 - f); lastFade = f; }
}
}
function run() {
if (!inView) { return; }
window.upwAnimRaf.add(frame);
}
function stop() { window.upwAnimRaf.remove(frame); }
var offView = window.upwInView(el, function (v) { inView = v; if (inView) { run(); } else { stop(); } }, { threshold: 0 });
teardown.push(function () { stop(); offView(); });
activate(0);
if (menu) { menu.update(window.innerHeight || 1, 0); }
if (backdrop) { var at0 = el.getBoundingClientRect(); backdrop.update(Math.max(0, Math.min(1, -at0.top / Math.max(1, at0.height - (window.innerHeight || 1))))); }
bdApply(0);
requestAnimationFrame(function () {
requestAnimationFrame(function () { el.classList.remove('upw-story--boot'); });
});
return true;
}
function setup(el) {
if (el.__storyReady) { return; }
el.__storyReady = true;
var teardown = [];
var style = el.getAttribute('data-story-style') || 'crossfade';
var side = el.getAttribute('data-story-side') || 'left';
var at = parseFloat(el.getAttribute('data-story-at')) || 50;
var prog = el.getAttribute('data-story-progress') || 'dots';
var plain = function () {
el.classList.add('upw-story--plain');
var pd = FX[style];
if (pd && typeof pd.onPlain === 'function') { try { var pf = rowOf(el, false); pd.onPlain(el, pf ? pf.cols : []); } catch (e) {} }
};
if (reduce || (cfg.disableMobile && isMobile)) { plain(); return; }
if (el.getAttribute('data-story-layout') === 'stage') {
if (setupStage(el, teardown)) {
el.__storyTeardown = function () {
teardown.forEach(function (f) { try { f(); } catch (e) {} });
(el.__upwStoryCleanup || []).forEach(function (f) { try { f(); } catch (e) {} });
el.__upwStoryCleanup = [];
};
tracked.push(el);
} else { plain(); }
return;
}
var found = rowOf(el, false);
if (!found) { return; }
var row = found.row, cols = found.cols;
if (cols.length < 2) { return; }
var mediaCol = (side === 'right') ? cols[cols.length - 1] : cols[0];
var stepCols = cols.filter(function (c) { return c !== mediaCol; });
var layers = contentKids(mediaCol);
var steps = [];
stepCols.forEach(function (c) { steps = steps.concat(contentKids(c)); });
if (!layers.length || !steps.length) { return; }
el.style.setProperty('--story-top', (parseFloat(el.getAttribute('data-story-top')) || 0) + 'px');
el.style.setProperty('--story-h', (parseFloat(el.getAttribute('data-story-h')) || 100) + 'vh');
el.style.setProperty('--story-trans', (parseFloat(el.getAttribute('data-story-trans')) || 0.6) + 's');
el.style.setProperty('--story-intensity', (parseFloat(el.getAttribute('data-story-intensity')) || 0.5));
if (found.flex) {
row.classList.add('upw-story-row');
cols.forEach(function (c) {
if (!/(^|\s)fw-(span|fifth|w|grow|col)-/.test(c.className) && getComputedStyle(c).flexBasis === 'auto') { c.classList.add('upw-story-even'); }
});
}
mediaCol.classList.add('upw-story-media');
if (layers[0] && layers[0].parentNode) { layers[0].parentNode.classList.add('upw-story-layers'); }
layers.forEach(function (l) { l.classList.add('upw-story-layer'); });
stepCols.forEach(function (c) { c.classList.add('upw-story-steps'); });
steps.forEach(function (s) { s.classList.add('upw-story-step'); });
var def = FX[style] || null;
var ctx = { intensity: parseFloat(el.getAttribute('data-story-intensity')) || 0.5, layers: layers, steps: steps, media: mediaCol, section: el };
var progressMedia = !!(def && def.mediaMode === 'progress');
var current = -1;
function activate(i) {
i = Math.max(0, Math.min(steps.length - 1, i));
if (i === current) { return; }
current = i;
var mediaIdx = (steps.length <= layers.length)
? Math.min(i, layers.length - 1)
: Math.min(layers.length - 1, Math.floor(i * layers.length / steps.length));
if (!progressMedia) {
layers.forEach(function (l, k) { l.classList.toggle('is-active', k === mediaIdx); });
}
steps.forEach(function (s, k) { s.classList.toggle('is-active', k === i); });
if (rail) { updateRail(i); }
if (def && typeof def.onActivate === 'function') {
try { def.onActivate(layers[mediaIdx], i, ctx); } catch (e) {}
}
}
var rail = null, dots = [];
function updateRail(i) {
if (rail.__isBar) { rail.firstChild.style.transform = 'scaleY(' + ((i) / Math.max(1, steps.length - 1)) + ')'; return; }
dots.forEach(function (d, k) { d.classList.toggle('is-active', k === i); });
}
if (prog !== 'none') {
rail = document.createElement('div');
rail.className = 'upw-story-progress upw-story-progress--' + (prog === 'bar' ? 'bar' : 'dots');
rail.setAttribute('aria-hidden', 'true');
if (prog === 'bar') {
rail.__isBar = true;
var fill = document.createElement('span'); fill.className = 'upw-story-progress__fill';
rail.appendChild(fill);
} else {
steps.forEach(function (s, k) {
var d = document.createElement('button');
d.type = 'button'; d.className = 'upw-story-dot';
d.addEventListener('click', function () { scrollToStep(s); });
rail.appendChild(d); dots.push(d);
});
}
el.appendChild(rail);
}
function scrollToStep(s) {
var top = parseFloat(el.getAttribute('data-story-top')) || 0;
if (window.__upwLenis && typeof window.__upwLenis.scrollTo === 'function') {
window.__upwLenis.scrollTo(s, { offset: -top });
} else {
s.scrollIntoView({ behavior: 'smooth', block: 'center' });
}
}
var band = '-' + at + '% 0px -' + (100 - at) + '% 0px';
steps.forEach(function (st) {
var offStep = window.upwInView(st, function (v) { if (v) { activate(steps.indexOf(st)); } }, { rootMargin: band, threshold: 0 });
teardown.push(offStep);
});
activate(0);
if (def && def.scrub && typeof def.onProgress === 'function') {
var inView = true, lastP = -1;
function frame() {
var r = el.getBoundingClientRect();
var p = Math.max(0, Math.min(1, (window.innerHeight - r.top) / ((r.height + window.innerHeight) || 1)));
if (p === lastP) { return; }
lastP = p;
try { def.onProgress(el, p, ctx); } catch (e) {}
}
function run() {
if (!inView) { return; }
window.upwAnimRaf.add(frame);
}
function stop() { window.upwAnimRaf.remove(frame); }
var offScrub = window.upwInView(el, function (v) { inView = v; if (inView) { run(); } else { stop(); } }, { threshold: 0 });
teardown.push(function () { stop(); offScrub(); });
}
el.__storyTeardown = function () {
teardown.forEach(function (f) { try { f(); } catch (e) {} });
(el.__upwStoryCleanup || []).forEach(function (f) { try { f(); } catch (e) {} });
el.__upwStoryCleanup = [];
};
tracked.push(el);
}
function init() {
for (var t = tracked.length - 1; t >= 0; t--) {
if (!document.documentElement.contains(tracked[t])) {
try { tracked[t].__storyTeardown(); } catch (e) {}
tracked.splice(t, 1);
}
}
var els = document.querySelectorAll('.upw-story');
for (var i = 0; i < els.length; i++) { setup(els[i]); }
}
if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', init); } else { init(); }
window.upwStoryRescan = init;
})();
;