(function () {
'use strict';
function ready(fn) {
if (document.readyState !== 'loading') { fn(); }
else { document.addEventListener('DOMContentLoaded', fn); }
}
ready(function () {
document.addEventListener('click', function (e) {
var link = e.target.closest('.toplink');
if (!link) { return; }
e.preventDefault();
window.scrollTo({ top: 0, behavior: 'smooth' });
});
});
document.addEventListener('click', function (event) {
var link = event.target.closest('a[href^="#"]');
if (!link) { return; }
var hash = link.getAttribute('href');
if (!hash || hash.length < 2) { return; }
var target = null;
try { target = document.querySelector(hash); } catch (e) { return; }
if (target) {
event.preventDefault();
var top = target.getBoundingClientRect().top + window.pageYOffset - 190;
window.scrollTo({ top: top, behavior: 'smooth' });
}
});
window.addEventListener('scroll', function () {
var masthead = document.getElementById('masthead');
if (!masthead) { return; }
masthead.classList.toggle('sticky', window.pageYOffset >= 100);
});
ready(function () {
Array.prototype.forEach.call(document.querySelectorAll('.menu-item-has-children'), function (item) {
item.addEventListener('mouseenter', function () {
Array.prototype.forEach.call(item.querySelectorAll('.dropdown-menu'), function (m) { m.classList.add('show'); });
});
item.addEventListener('mouseleave', function () {
Array.prototype.forEach.call(item.querySelectorAll('.dropdown-menu'), function (m) { m.classList.remove('show'); });
});
});
});
})();
(function() {
if (!eventListenerOptionsSupported()) {
return;
}
var PASSIVE_EVENTS = { scroll: 1, wheel: 1, mousewheel: 1, touchstart: 1, touchmove: 1 };
var superMethod = EventTarget.prototype.addEventListener;
EventTarget.prototype.addEventListener = function(type, listener, options) {
if (PASSIVE_EVENTS[type] && (options === undefined || typeof options === 'boolean')) {
options = { capture: !!options, passive: true };
}
return superMethod.call(this, type, listener, options);
};
function eventListenerOptionsSupported() {
var supported = false;
try {
var opts = Object.defineProperty({}, 'passive', {
get: function() {
supported = true;
}
});
window.addEventListener('test', null, opts);
window.removeEventListener('test', null, opts);
} catch (e) {}
return supported;
}
})();
(function () {
function ready(fn) {
if (document.readyState !== 'loading') { fn(); }
else { document.addEventListener('DOMContentLoaded', fn); }
}
ready(function () {
var body = document.body;
if (!body) { return; }
var inField = function (el) {
return !!(el && el.closest && el.closest('input, textarea, select, [contenteditable], [contenteditable="true"]'));
};
if (body.classList.contains('up-nocontext')) {
document.addEventListener('contextmenu', function (e) {
if (!inField(e.target)) { e.preventDefault(); }
});
}
if (body.classList.contains('up-nocopy')) {
var block = function (e) { if (!inField(e.target)) { e.preventDefault(); } };
document.addEventListener('copy', block);
document.addEventListener('cut', block);
}
});
})();
;
(function () {
'use strict';
var DRAWER_ID = 'primary-navigation-drawer';
var DRAWER_OPEN = 'is-open';
var BODY_LOCK = 'menu-drawer-open';
var SUBMENU_OPEN = 'is-open';
var drawer = document.getElementById( DRAWER_ID );
var header = document.getElementById( 'masthead' );
var lastTrigger = null;
function stripBootstrapDropdownAttrs() {
var nodes = document.querySelectorAll( '.primary-menu [data-bs-toggle="dropdown"]' );
Array.prototype.forEach.call( nodes, function ( el ) {
el.removeAttribute( 'data-bs-toggle' );
el.classList.remove( 'dropdown-toggle' );
} );
}
function openDrawer( triggerEl ) {
if ( ! drawer ) { return; }
lastTrigger = triggerEl || document.activeElement;
drawer.hidden = false;
drawer.classList.remove( 'is-closing' );
drawer.setAttribute( 'aria-hidden', 'false' );
void drawer.offsetWidth;
drawer.classList.add( DRAWER_OPEN );
document.body.classList.add( BODY_LOCK );
Array.prototype.forEach.call(
document.querySelectorAll( '[aria-controls="' + DRAWER_ID + '"]' ),
function ( btn ) { btn.setAttribute( 'aria-expanded', 'true' ); }
);
var firstFocusable = getFocusable( drawer )[0];
if ( firstFocusable ) { firstFocusable.focus(); }
document.addEventListener( 'keydown', onDrawerKeydown );
}
function closeDrawer() {
if ( ! drawer ) { return; }
var isConcentric = drawer.classList.contains( 'primary-navigation-drawer--concentric' );
var reduceMotion = window.matchMedia && window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches;
drawer.classList.remove( DRAWER_OPEN );
if ( isConcentric && ! reduceMotion ) { drawer.classList.add( 'is-closing' ); }
drawer.setAttribute( 'aria-hidden', 'true' );
document.body.classList.remove( BODY_LOCK );
Array.prototype.forEach.call(
document.querySelectorAll( '[aria-controls="' + DRAWER_ID + '"]' ),
function ( btn ) { btn.setAttribute( 'aria-expanded', 'false' ); }
);
document.removeEventListener( 'keydown', onDrawerKeydown );
var hideDelay = 250;
if ( isConcentric && ! reduceMotion ) {
var count = drawer.querySelectorAll( '.primary-menu > li' ).length || 5;
hideDelay = ( count - 1 ) * 60 + 550 + 120;
}
window.setTimeout( function () {
if ( ! drawer.classList.contains( DRAWER_OPEN ) ) {
drawer.hidden = true;
drawer.classList.remove( 'is-closing' );
if ( lastTrigger && typeof lastTrigger.focus === 'function' ) {
lastTrigger.focus();
}
}
}, hideDelay );
}
function onDrawerKeydown( e ) {
if ( e.key === 'Escape' ) { e.preventDefault(); closeDrawer(); return; }
if ( e.key !== 'Tab' ) { return; }
var focusables = getFocusable( drawer );
if ( focusables.length === 0 ) { return; }
var first = focusables[0];
var last = focusables[ focusables.length - 1 ];
if ( e.shiftKey && document.activeElement === first ) {
e.preventDefault(); last.focus();
} else if ( ! e.shiftKey && document.activeElement === last ) {
e.preventDefault(); first.focus();
}
}
function getFocusable( root ) {
var selector = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
return Array.prototype.filter.call(
root.querySelectorAll( selector ),
function ( el ) { return el.offsetParent !== null; }
);
}
function bindDrawer() {
if ( ! drawer ) { return; }
Array.prototype.forEach.call(
document.querySelectorAll( '[aria-controls="' + DRAWER_ID + '"]' ),
function ( btn ) {
btn.addEventListener( 'click', function ( e ) {
e.preventDefault();
if ( drawer.classList.contains( DRAWER_OPEN ) ) { closeDrawer(); }
else { openDrawer( btn ); }
} );
}
);
Array.prototype.forEach.call(
drawer.querySelectorAll( '[data-drawer-close]' ),
function ( el ) { el.addEventListener( 'click', closeDrawer ); }
);
if ( ! drawer.classList.contains( 'primary-navigation-drawer--no-close-on-click' ) ) {
drawer.addEventListener( 'click', function ( e ) {
var a = e.target.closest && e.target.closest( 'a[href]' );
if ( ! a || ! drawer.contains( a ) ) { return; }
if ( a.classList.contains( 'submenu-back-btn' ) ) { return; }
var href = a.getAttribute( 'href' ) || '';
if ( href === '' || href === '#' ) { return; }
var li = a.closest( '.menu-item-has-children' );
if ( li && a === li.querySelector( ':scope > a' )
&& drawer.classList.contains( 'primary-navigation-drawer--parent-toggle' ) ) { return; }
closeDrawer();
} );
}
if ( ! drawer.classList.contains( 'primary-navigation-drawer--no-swipe' ) ) {
var panel = drawer.querySelector( '.primary-navigation-drawer__panel' );
if ( panel ) {
var sx = 0, sy = 0, track = false;
panel.addEventListener( 'touchstart', function ( e ) {
if ( e.touches.length !== 1 ) { track = false; return; }
sx = e.touches[0].clientX; sy = e.touches[0].clientY; track = true;
}, { passive: true } );
panel.addEventListener( 'touchend', function ( e ) {
if ( ! track ) { return; }
track = false;
var dx = e.changedTouches[0].clientX - sx;
var dy = e.changedTouches[0].clientY - sy;
if ( Math.abs( dx ) < 60 || Math.abs( dy ) > Math.abs( dx ) ) { return; }
var isLeft = drawer.classList.contains( 'primary-navigation-drawer--left' );
if ( ( isLeft && dx < 0 ) || ( ! isLeft && dx > 0 ) ) { closeDrawer(); }
}, { passive: true } );
}
}
}
function bindDropdowns() {
var parents = document.querySelectorAll( '.primary-menu .menu-item-has-children' );
Array.prototype.forEach.call( parents, function ( parent ) {
var anchor = parent.querySelector( ':scope > a' );
if ( ! anchor ) { return; }
var drawerEl = parent.closest( '#' + DRAWER_ID );
if ( drawerEl ) {
var modeMatch = drawerEl.className.match( /primary-navigation-drawer--submenu-([\w-]+)/ );
var mode = modeMatch ? modeMatch[1] : 'accordion';
var parentTog = drawerEl.classList.contains( 'primary-navigation-drawer--parent-toggle' );
var submenu = parent.querySelector( ':scope > .sub-menu, :scope > .mega-menu' );
if ( mode === 'expand-all' || ! submenu ) { return; }
var btn = document.createElement( 'button' );
btn.type = 'button';
btn.className = 'submenu-toggle';
btn.setAttribute( 'aria-expanded', 'false' );
btn.setAttribute( 'aria-label', 'Toggle submenu' );
parent.insertBefore( btn, anchor.nextSibling );
if ( mode === 'flyout' ) {
var back = document.createElement( 'li' );
back.className = 'submenu-back';
var backBtn = document.createElement( 'button' );
backBtn.type = 'button';
backBtn.className = 'submenu-back-btn';
backBtn.textContent = '‹ ' + ( anchor.textContent || 'Back' ).trim();
back.appendChild( backBtn );
submenu.insertBefore( back, submenu.firstChild );
var openFly = function ( e ) {
e.preventDefault();
submenu.classList.add( 'is-flyout-open' );
btn.setAttribute( 'aria-expanded', 'true' );
};
btn.addEventListener( 'click', openFly );
backBtn.addEventListener( 'click', function ( e ) {
e.preventDefault();
submenu.classList.remove( 'is-flyout-open' );
btn.setAttribute( 'aria-expanded', 'false' );
} );
if ( parentTog ) { anchor.addEventListener( 'click', openFly ); }
return;
}
var toggleAccordion = function ( e ) {
e.preventDefault();
var open = parent.classList.toggle( SUBMENU_OPEN );
btn.setAttribute( 'aria-expanded', open ? 'true' : 'false' );
};
btn.addEventListener( 'click', toggleAccordion );
if ( parentTog ) { anchor.addEventListener( 'click', toggleAccordion ); }
return;
}
var setExpanded = function ( open ) {
anchor.setAttribute( 'aria-expanded', open ? 'true' : 'false' );
};
parent.addEventListener( 'focusin', function () { setExpanded( true ); } );
parent.addEventListener( 'focusout', function ( e ) {
if ( ! parent.contains( e.relatedTarget ) ) { setExpanded( false ); }
} );
parent.addEventListener( 'mouseenter', function () { setExpanded( true ); } );
parent.addEventListener( 'mouseleave', function () { setExpanded( false ); } );
} );
document.addEventListener( 'click', function ( e ) {
if ( ! e.target.closest( '.primary-menu .menu-item-has-children' ) ) {
closeAllDropdowns();
}
} );
document.addEventListener( 'keydown', function ( e ) {
if ( e.key === 'Escape' ) { closeAllDropdowns(); }
} );
}
function closeAllDropdowns() {
Array.prototype.forEach.call(
document.querySelectorAll( '.primary-menu .menu-item-has-children.' + SUBMENU_OPEN ),
function ( el ) {
if ( el.closest( '#' + DRAWER_ID ) ) { return; }
el.classList.remove( SUBMENU_OPEN );
}
);
}
function bindStickyShadow() {
if ( ! header || ! header.classList.contains( 'header-sticky' ) ) { return; }
if ( ! ( 'IntersectionObserver' in window ) ) { return; }
var sentinel = document.createElement( 'div' );
sentinel.style.cssText = 'position:absolute;top:0;left:0;width:1px;height:1px;pointer-events:none;';
header.parentNode.insertBefore( sentinel, header );
var io = new IntersectionObserver( function ( entries ) {
header.classList.toggle( 'is-stuck', ! entries[0].isIntersecting );
}, { threshold: 0 } );
io.observe( sentinel );
}
function initRingMenus() {
Array.prototype.forEach.call(
document.querySelectorAll( '.primary-navigation-drawer--overlay .primary-menu' ),
function ( ul ) {
var count = ul.children.length;
ul.style.setProperty( '--count', count );
var disc = ul.closest( '.primary-navigation-drawer__disc' );
if ( disc ) { disc.style.setProperty( '--count', count ); }
var concentric = !! ul.closest( '.primary-navigation-drawer--concentric' );
Array.prototype.forEach.call( ul.children, function ( li, idx ) {
li.style.setProperty( '--i', idx );
if ( concentric ) { wrapConcentricLabel( li ); }
} );
}
);
sizeConcentricRings();
}
function wrapConcentricLabel( li ) {
var a = null;
Array.prototype.some.call( li.children, function ( c ) {
if ( c.tagName === 'A' ) { a = c; return true; }
return false;
} );
if ( ! a || a.querySelector( '.cc-label' ) ) { return; }
var span = document.createElement( 'span' );
span.className = 'cc-label';
while ( a.firstChild ) { span.appendChild( a.firstChild ); }
a.appendChild( span );
}
function sizeConcentricRings() {
var uls = document.querySelectorAll( '.primary-navigation-drawer--concentric .primary-menu' );
if ( ! uls.length ) { return; }
var offRaw = getComputedStyle( document.body ).getPropertyValue( '--admin-bar-offset' );
var off = parseInt( offRaw, 10 ) || 0;
var h = window.innerHeight - off;
var reach = Math.ceil( Math.sqrt(
window.innerWidth * window.innerWidth + h * h
) ) + 2;
Array.prototype.forEach.call(
uls,
function ( ul ) { ul.style.setProperty( '--reach', reach + 'px' ); }
);
}
function initScrollSpy() {
if ( ! document.body.classList.contains( 'nav-scrollspy' ) ) { return; }
if ( ! ( 'IntersectionObserver' in window ) ) { return; }
var reduce = window.matchMedia && window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches;
var byId = {};
var sections = [];
var spyLis = [];
function headerOffset() {
var off = 0;
var h = document.querySelector( '.site-header' );
if ( h ) {
var pos = getComputedStyle( h ).position;
if ( h.classList.contains( 'header-sticky' ) || h.classList.contains( 'is-stuck' ) || pos === 'fixed' || pos === 'sticky' ) {
off += h.offsetHeight;
}
}
var bar = document.getElementById( 'wpadminbar' );
if ( bar ) { off += bar.offsetHeight; }
return off;
}
Array.prototype.forEach.call( document.querySelectorAll( '.primary-menu a[href*="#"]' ), function ( a ) {
if ( ! a.hash || a.hash === '#' ) { return; }
if ( a.pathname && a.pathname.replace( /^\/?/, '/' ) !== location.pathname.replace( /^\/?/, '/' ) ) { return; }
var id;
try { id = decodeURIComponent( a.hash.slice( 1 ) ); } catch ( e ) { id = a.hash.slice( 1 ); }
var el = document.getElementById( id );
if ( ! el ) { return; }
if ( ! byId[ id ] ) { byId[ id ] = { el: el, lis: [] }; sections.push( byId[ id ] ); }
var li = a.closest( 'li' );
if ( li ) {
byId[ id ].lis.push( li );
if ( spyLis.indexOf( li ) === -1 ) { spyLis.push( li ); }
}
a.addEventListener( 'click', function ( ev ) {
ev.preventDefault();
var off = headerOffset();
if ( window.__upwLenis ) {
window.__upwLenis.scrollTo( el, { offset: -off } );
} else {
window.scrollTo( { top: el.getBoundingClientRect().top + window.pageYOffset - off, behavior: reduce ? 'auto' : 'smooth' } );
}
if ( typeof closeDrawer === 'function' && drawer && drawer.classList.contains( DRAWER_OPEN ) ) { closeDrawer(); }
if ( history.replaceState ) { history.replaceState( null, '', a.hash ); }
} );
} );
if ( ! sections.length ) { return; }
document.documentElement.classList.add( 'nav-scrollspy' );
sections.sort( function ( a, b ) {
return ( a.el.compareDocumentPosition( b.el ) & Node.DOCUMENT_POSITION_FOLLOWING ) ? -1 : 1;
} );
function setActive( el ) {
spyLis.forEach( function ( li ) { li.classList.remove( 'current-menu-item' ); } );
var target = null;
sections.forEach( function ( s ) { if ( s.el === el ) { target = s; } } );
if ( ! target ) { return; }
target.lis.forEach( function ( li ) {
li.classList.add( 'current-menu-item' );
var parent = li.parentElement ? li.parentElement.closest( 'li' ) : null;
if ( parent ) { parent.classList.add( 'current-menu-item' ); }
} );
}
function pick() {
var line = headerOffset() + Math.round( window.innerHeight * 0.28 );
var active = sections[0].el;
for ( var i = 0; i < sections.length; i++ ) {
if ( sections[ i ].el.getBoundingClientRect().top <= line ) { active = sections[ i ].el; }
}
setActive( active );
}
var ticking = false;
function onScroll() {
if ( ticking ) { return; }
ticking = true;
window.requestAnimationFrame( function () { ticking = false; pick(); } );
}
window.addEventListener( 'scroll', onScroll, { passive: true } );
window.addEventListener( 'resize', onScroll, { passive: true } );
pick();
}
function init() {
stripBootstrapDropdownAttrs();
bindDrawer();
bindDropdowns();
bindStickyShadow();
initRingMenus();
initScrollSpy();
}
if ( document.readyState === 'loading' ) {
document.addEventListener( 'DOMContentLoaded', init );
} else {
init();
}
window.addEventListener( 'resize', sizeConcentricRings );
})();
( function () {
'use strict';
var CLS = 'header-nav-overflow';
var header = document.getElementById( 'masthead' );
if ( ! header ) { return; }
var row = header.querySelector( '.header-main .header-row' );
if ( ! row || ! row.querySelector( '.header-element--menu, .header-element--menu_area' ) ||
! row.querySelector( '.menu-toggle' ) || ! document.getElementById( 'primary-navigation-drawer' ) ) { return; }
function visible( el ) { return el.offsetWidth > 0 || el.offsetHeight > 0; }
function overflows() {
var cols = Array.prototype.filter.call( row.querySelectorAll( ':scope > .header-col' ), visible );
var rowRect = row.getBoundingClientRect();
for ( var c = 0; c < cols.length; c++ ) {
var colRect = cols[ c ].getBoundingClientRect();
if ( colRect.right > rowRect.right + 1 || colRect.left < rowRect.left - 1 ) { return true; }
}
for ( var i = 1; i < cols.length; i++ ) {
if ( cols[ i - 1 ].getBoundingClientRect().right > cols[ i ].getBoundingClientRect().left + 1 ) { return true; }
}
var menus = Array.prototype.filter.call(
row.querySelectorAll( '.header-element--menu ul, .header-element--menu_area ul' ),
function ( ul ) { return ! ( ul.parentElement && ul.parentElement.closest( 'ul' ) ); }
);
for ( var m = 0; m < menus.length; m++ ) {
var items = Array.prototype.filter.call( menus[ m ].children, function ( li ) { return li.tagName === 'LI' && visible( li ); } );
if ( items.length > 1 && items[ items.length - 1 ].offsetTop > items[ 0 ].offsetTop + items[ 0 ].offsetHeight / 2 ) { return true; }
if ( items.length ) {
var listRect = menus[ m ].getBoundingClientRect();
for ( var it = 0; it < items.length; it++ ) {
var itemRect = items[ it ].getBoundingClientRect();
if ( itemRect.right > listRect.right + 1 || itemRect.left < listRect.left - 1 ) { return true; }
}
}
}
return false;
}
function check() {
header.classList.remove( CLS );
var menu = row.querySelector( '.header-element--menu, .header-element--menu_area' );
if ( ! visible( menu ) ) { return; }
if ( overflows() ) { header.classList.add( CLS ); }
}
var raf = 0;
function schedule() {
if ( raf ) { return; }
raf = window.requestAnimationFrame( function () { raf = 0; check(); } );
}
check();
window.addEventListener( 'resize', schedule, { passive: true } );
window.addEventListener( 'load', schedule );
if ( document.fonts && document.fonts.ready ) { document.fonts.ready.then( schedule ); }
} )();
( function () {
'use strict';
function closeAll( except ) {
var open = document.querySelectorAll( '.header-search.is-open' );
for ( var i = 0; i < open.length; i++ ) {
if ( open[ i ] === except ) { continue; }
open[ i ].classList.remove( 'is-open' );
var t = open[ i ].querySelector( '.header-search-toggle' );
if ( t ) { t.setAttribute( 'aria-expanded', 'false' ); }
}
}
document.addEventListener( 'click', function ( e ) {
var toggle = e.target.closest ? e.target.closest( '.header-search-toggle' ) : null;
if ( toggle ) {
var wrap = toggle.closest( '.header-search' );
closeAll( wrap );
var isOpen = wrap.classList.toggle( 'is-open' );
toggle.setAttribute( 'aria-expanded', isOpen ? 'true' : 'false' );
if ( isOpen ) { var inp = wrap.querySelector( '.header-search-input' ); if ( inp ) { inp.focus(); } }
return;
}
if ( ! ( e.target.closest && e.target.closest( '.header-search' ) ) ) { closeAll( null ); }
} );
document.addEventListener( 'keydown', function ( e ) {
if ( e.key !== 'Escape' && e.keyCode !== 27 ) { return; }
var open = document.querySelector( '.header-search.is-open' );
if ( ! open ) { return; }
open.classList.remove( 'is-open' );
var t = open.querySelector( '.header-search-toggle' );
if ( t ) { t.setAttribute( 'aria-expanded', 'false' ); t.focus(); }
} );
} )();
( function () {
if ( ! document.body || document.body.className.indexOf( 'menu-style-sliding' ) === -1 ) { return; }
var reduce = window.matchMedia && window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches;
function initMenu( menu ) {
if ( menu.querySelector( ':scope > .menu-slider' ) ) { return; }
var slider = document.createElement( 'span' );
slider.className = 'menu-slider';
if ( reduce ) { slider.style.transition = 'none'; }
menu.appendChild( slider );
function linkOf( item ) { return item ? item.querySelector( ':scope > a' ) : null; }
function current() {
var it = menu.querySelector( ':scope > .current-menu-item' )
|| menu.querySelector( ':scope > .current-menu-ancestor' )
|| menu.querySelector( ':scope > .menu-item' );
return linkOf( it );
}
function moveTo( a ) {
if ( ! a ) { return; }
var m = menu.getBoundingClientRect(), r = a.getBoundingClientRect();
slider.style.left = ( r.left - m.left ) + 'px';
slider.style.top = ( r.top - m.top ) + 'px';
slider.style.width = r.width + 'px';
slider.style.height = r.height + 'px';
}
function snap( a ) {
menu.classList.add( 'has-slider' );
var prev = slider.style.transition;
slider.style.transition = 'none';
moveTo( a );
void slider.offsetWidth;
if ( ! reduce ) { slider.style.transition = prev; }
}
snap( current() );
Array.prototype.forEach.call( menu.querySelectorAll( ':scope > .menu-item' ), function ( item ) {
item.addEventListener( 'mouseenter', function () { moveTo( linkOf( item ) ); } );
var a = linkOf( item );
if ( a ) { a.addEventListener( 'focus', function () { moveTo( a ); } ); }
} );
menu.addEventListener( 'mouseleave', function () { moveTo( current() ); } );
var rt;
window.addEventListener( 'resize', function () { clearTimeout( rt ); rt = setTimeout( function () { snap( current() ); }, 120 ); } );
}
function init() {
Array.prototype.forEach.call( document.querySelectorAll( '.site-header .primary-menu' ), initMenu );
}
if ( document.readyState === 'loading' ) { document.addEventListener( 'DOMContentLoaded', init ); } else { init(); }
} )();
;
( function () {
'use strict';
var header = document.getElementById( 'masthead' );
if ( ! header || ! header.classList.contains( 'site-header--hide' ) ) {
return;
}
if ( window.matchMedia && window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches ) {
return;
}
var lastY = window.pageYOffset || document.documentElement.scrollTop || 0;
var ticking = false;
function headerBusy() {
return header.contains( document.activeElement ) ||
!! header.querySelector( '[aria-expanded="true"]' );
}
function update() {
var y = window.pageYOffset || document.documentElement.scrollTop || 0;
var threshold = Math.max( header.offsetHeight || 0, 60 );
if ( y > lastY && y > threshold && ! headerBusy() ) {
header.classList.add( 'is-hidden' );
} else {
header.classList.remove( 'is-hidden' );
}
lastY = y < 0 ? 0 : y;
ticking = false;
}
window.addEventListener( 'scroll', function () {
if ( ! ticking ) {
window.requestAnimationFrame( update );
ticking = true;
}
}, { passive: true } );
}() );
;
(function () {
'use strict';
function init() {
var floating = document.querySelector( '.scroll-to-top' );
var inline = document.querySelectorAll( '.footer-back-to-top, .toplink' );
Array.prototype.forEach.call( inline, function ( btn ) {
btn.addEventListener( 'click', function ( e ) {
e.preventDefault();
scrollToTop();
} );
} );
if ( ! floating ) { return; }
var offsetVal = parseFloat( floating.getAttribute( 'data-offset' ) );
if ( isNaN( offsetVal ) ) { offsetVal = 300; }
var offsetUnit = floating.getAttribute( 'data-offset-unit' ) === 'vh' ? 'vh' : 'px';
var offset = 300;
var ticking = false;
var ring = floating.querySelector( '.scroll-to-top__ring-fill' );
var ringLen = 0;
if ( ring && typeof ring.getTotalLength === 'function' ) {
ringLen = ring.getTotalLength();
ring.style.strokeDasharray = String( ringLen );
ring.style.strokeDashoffset = String( ringLen );
}
function computeOffset() {
offset = offsetUnit === 'vh'
? ( offsetVal / 100 ) * ( window.innerHeight || document.documentElement.clientHeight || 0 )
: offsetVal;
}
function update() {
ticking = false;
var y = window.scrollY || window.pageYOffset || 0;
if ( y > offset ) {
floating.hidden = false;
floating.classList.add( 'is-visible' );
} else {
floating.classList.remove( 'is-visible' );
}
if ( ring ) {
var max = ( document.documentElement.scrollHeight - window.innerHeight ) || 1;
var p = Math.min( 1, Math.max( 0, y / max ) );
ring.style.strokeDashoffset = String( ringLen * ( 1 - p ) );
}
}
function onScroll() {
if ( ticking ) { return; }
ticking = true;
window.requestAnimationFrame( update );
}
floating.addEventListener( 'click', function ( e ) {
e.preventDefault();
scrollToTop();
} );
window.addEventListener( 'scroll', onScroll, { passive: true } );
window.addEventListener( 'resize', function () { computeOffset(); update(); }, { passive: true } );
computeOffset();
update();
}
function scrollToTop() {
var reduce = window.matchMedia && window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches;
if ( window.__upwLenis && typeof window.__upwLenis.scrollTo === 'function' ) {
window.__upwLenis.scrollTo( 0, { immediate: reduce } );
return;
}
try {
window.scrollTo( { top: 0, behavior: reduce ? 'auto' : 'smooth' } );
} catch ( err ) {
window.scrollTo( 0, 0 );
}
}
if ( document.readyState === 'loading' ) {
document.addEventListener( 'DOMContentLoaded', init );
} else {
init();
}
})();
;
(function(){"use strict";var b=/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/ ]{11})/i,m=1.777777;function E(o){var t=o.getAttribute("data-background-options")||o.getAttribute("data-wallpaper-options");if(!t)return null;try{return JSON.parse(t)}catch(e){return null}}function u(o){var t=document.createElement("div");return t.className="fs-background-media fs-background-animated "+o,t.style.left="0",t.style.width="100%",t.style.height="100%",t}function r(o){o.offsetHeight,o.style.opacity="1"}function c(o,t){var e=u("fs-background-image fs-background-native"),a=new Image;return a.onload=function(){r(e)},a.src=t,e.style.backgroundImage="url('"+t+"')",o.appendChild(e),a.complete&&r(e),e}function y(o,t){var e=u("fs-background-video"),a=document.createElement("video");a.muted=t.mute!==!1,a.loop=!!t.loop,a.setAttribute("playsinline",""),a.muted&&a.setAttribute("muted",""),a.style.width="100%",a.style.height="100%",a.style.objectFit="cover",a.preload=t.autoPlay!==!1?"auto":"metadata",["webm","mp4","ogg"].forEach(function(i){if(t.source[i]){var n=document.createElement("source");n.src=t.source[i],n.type="video/"+i,a.appendChild(n)}}),a.addEventListener("loadedmetadata",function(){if(r(e),t.autoPlay!==!1){var i=a.play();i&&i.catch&&i.catch(function(){})}}),e.appendChild(a),o.appendChild(e)}var p=!1,l=[];function k(o){if(window.YT&&window.YT.Player){o();return}if(l.push(o),!p){p=!0;var t=window.onYouTubeIframeAPIReady;if(window.onYouTubeIframeAPIReady=function(){typeof t=="function"&&t();var a=l.slice();l=[],a.forEach(function(i){i()})},!document.querySelector("script[src*='youtube.com/iframe_api']")){var e=document.createElement("script");e.src="https://www.youtube.com/iframe_api",document.head.appendChild(e)}}}var P=0;function A(o,t){var e=o.clientWidth,a=o.clientHeight,i=a*m,n=a;i<e&&(i=e,n=e/m),t.style.width=Math.ceil(i)+"px",t.style.height=Math.ceil(n)+"px",t.style.left=-(i-e)/2+"px",t.style.top=-(n-a)/2+"px"}function I(o,t,e,a){var i=u("fs-background-embed"),n="fs-bg-yt-"+P++,g=document.createElement("div");g.id=n,i.appendChild(g),t.appendChild(i);var s=function(){A(o,i)};s(),window.addEventListener("resize",s),k(function(){var f=!1,d=new window.YT.Player(n,{videoId:a,playerVars:{controls:0,rel:0,showinfo:0,wmode:"transparent",enablejsapi:1,version:3,playerapiid:n,loop:e.loop?1:0,autoplay:1,mute:e.mute!==!1?1:0,playsinline:1,origin:window.location.protocol+"//"+window.location.host},events:{onReady:function(){e.mute!==!1&&d.mute(),e.autoPlay!==!1&&d.playVideo()},onStateChange:function(w){!f&&w.data===window.YT.PlayerState.PLAYING?(f=!0,e.autoPlay===!1&&d.pauseVideo(),r(i),s()):e.loop&&f&&w.data===window.YT.PlayerState.ENDED&&d.playVideo(),i.classList.add("fs-background-ready")}}})})}function v(){return!!(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)}function T(o){if(!o.classList.contains("fs-background-element")){var t=E(o);if(!(!t||typeof t!="object"||!t.source)){var e=t.source;typeof e=="string"&&(e={poster:e},t.source=e),o.classList.add("fs-background","fs-background-element");var a=document.createElement("div");a.className="fs-background-container",o.appendChild(a);var i=typeof e.video=="string"?e.video.match(b):null;if(i){var n=e.poster||"https://img.youtube.com/vi/"+i[1]+"/0.jpg";c(a,n),v()||I(o,a,t,i[1])}else e.mp4||e.webm||e.ogg?(e.poster&&c(a,e.poster),v()?e.poster||y(a,Object.assign({},t,{autoPlay:!1})):y(a,t)):e.poster&&c(a,e.poster)}}}function h(){Array.prototype.forEach.call(document.querySelectorAll(".background-video"),T)}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",h):h()})();
;
(function () {
'use strict';
if (!window.upwReduceMotion) {
window.upwReduceMotion = function () {
return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
};
}
if (!window.upwIsMobile) {
window.upwIsMobile = function () {
return !!(window.matchMedia && window.matchMedia('(max-width: 767px)').matches);
};
}
if (!window.upwEase) {
var EASE_CACHE = {};
var bezier = function (x1, y1, x2, y2) {
x1 = Math.max(0, Math.min(1, x1)); x2 = Math.max(0, Math.min(1, x2));
var bx = function (t) { var u = 1 - t; return 3 * x1 * t * u * u + 3 * x2 * t * t * u + t * t * t; };
var by = function (t) { var u = 1 - t; return 3 * y1 * t * u * u + 3 * y2 * t * t * u + t * t * t; };
return function (x) {
if (x <= 0) { return 0; }
if (x >= 1) { return 1; }
var lo = 0, hi = 1;
for (var i = 0; i < 24; i++) { var m = (lo + hi) / 2; if (bx(m) < x) { lo = m; } else { hi = m; } }
return by((lo + hi) / 2);
};
};
var KW = { ease: [0.25, 0.1, 0.25, 1], 'ease-in': [0.42, 0, 1, 1], 'ease-out': [0, 0, 0.58, 1], 'ease-in-out': [0.42, 0, 0.58, 1] };
var powIn = function (p) { return function (t) { return Math.pow(t, p); }; };
var mkOut = function (g) { return function (t) { return 1 - g(1 - t); }; };
var mkInOut = function (g) { return function (t) { return t < 0.5 ? g(t * 2) / 2 : 1 - g((1 - t) * 2) / 2; }; };
var NAMED = {
power1: powIn(2), quad: powIn(2), power2: powIn(3), cubic: powIn(3), power3: powIn(4), quart: powIn(4),
power4: powIn(5), quint: powIn(5), strong: powIn(5),
sine: function (t) { return 1 - Math.cos(t * Math.PI / 2); },
expo: function (t) { return t === 0 ? 0 : Math.pow(2, 10 * (t - 1)); },
circ: function (t) { return 1 - Math.sqrt(1 - t * t); }
};
var backIn = function (b) { b = isNaN(b) ? 1.70158 : b; return function (t) { return t * t * ((b + 1) * t - b); }; };
var elasticOut = function (a, p) {
a = isNaN(a) ? 1 : Math.max(1, a); p = isNaN(p) ? 0.3 : p;
var o = p / (2 * Math.PI) * Math.asin(1 / a);
return function (t) { return t === 0 || t === 1 ? t : a * Math.pow(2, -10 * t) * Math.sin((t - o) * (2 * Math.PI) / p) + 1; };
};
var bounceOut = function (t) {
var n = 7.5625, d = 2.75;
if (t < 1 / d) { return n * t * t; }
if (t < 2 / d) { t -= 1.5 / d; return n * t * t + 0.75; }
if (t < 2.5 / d) { t -= 2.25 / d; return n * t * t + 0.9375; }
t -= 2.625 / d; return n * t * t + 0.984375;
};
var named = function (css) {
var m = /^([a-z0-9]+)(?:\.(in|out|inOut))?(?:\(([^)]*)\))?$/i.exec(css);
if (!m) { return null; }
var kind = m[1].toLowerCase(), dir = m[2] || 'out', args = (m[3] || '').split(',').map(parseFloat), g = null;
if (NAMED[kind]) { g = NAMED[kind]; }
else if (kind === 'back') { g = backIn(args[0]); }
else if (kind === 'elastic') { g = mkOut(elasticOut(args[0], args[1])); }
else if (kind === 'bounce') { g = mkOut(bounceOut); }
if (!g) { return null; }
return dir === 'in' ? g : (dir === 'inOut' ? mkInOut(g) : mkOut(g));
};
window.upwEase = function (css) {
css = String(css || '').trim();
if (!css) { return null; }
if (EASE_CACHE[css]) { return EASE_CACHE[css]; }
var f = null, m, inner;
if (css === 'linear' || css === 'none') {
f = function (t) { return t; };
} else if (KW[css]) {
f = bezier.apply(null, KW[css]);
} else if ((m = /^cubic-bezier\(([^)]*)\)$/.exec(css))) {
var c = m[1].split(',').map(Number);
if (c.length === 4 && !c.some(isNaN)) { f = bezier(c[0], c[1], c[2], c[3]); }
} else if ((m = /^linear\(([^)]*)\)$/.exec(css))) {
inner = m[1].split(',').map(function (p) { var q = p.trim().split(/\s+/); return { v: Number(q[0]), x: q[1] ? parseFloat(q[1]) / 100 : null }; });
if (inner.length >= 2 && !inner.some(function (p) { return isNaN(p.v); })) {
if (inner[0].x === null) { inner[0].x = 0; }
if (inner[inner.length - 1].x === null) { inner[inner.length - 1].x = 1; }
for (var i = 1; i < inner.length; i++) {
if (inner[i].x !== null) { continue; }
var j = i; while (inner[j].x === null) { j++; }
for (var k = i; k < j; k++) { inner[k].x = inner[i - 1].x + (inner[j].x - inner[i - 1].x) * (k - i + 1) / (j - i + 1); }
}
f = function (t) {
if (t <= 0) { return inner[0].v; }
if (t >= 1) { return inner[inner.length - 1].v; }
for (var n = 1; n < inner.length; n++) {
if (t <= inner[n].x) {
var a = inner[n - 1], b = inner[n], w = b.x - a.x;
return w > 0 ? a.v + (b.v - a.v) * (t - a.x) / w : b.v;
}
}
return 1;
};
}
} else if ((m = /^steps\(\s*(\d+)\s*(?:,\s*([a-z-]+))?\s*\)$/.exec(css))) {
var n = Math.max(1, parseInt(m[1], 10)), start = m[2] === 'jump-start' || m[2] === 'start';
f = function (t) { return t >= 1 ? 1 : Math.min(1, (start ? Math.floor(t * n) + 1 : Math.floor(t * n)) / n); };
} else {
f = named(css);
}
if (f) { EASE_CACHE[css] = f; }
return f;
};
}
if (!window.upwScrollProgress) {
window.upwScrollProgress = function (el, opts) {
opts = opts || {};
var r = el.getBoundingClientRect();
var vh = window.innerHeight || document.documentElement.clientHeight || 1;
var h = r.height || el.offsetHeight || 1;
var p;
if (opts.pin) {
var stageH = (typeof opts.stageH === 'number') ? opts.stageH : vh;
var align = (opts.align == null) ? 'top' : opts.align;
var stick = (align === 'center') ? Math.max(0, (vh - stageH) / 2)
: (typeof align === 'number' ? align : 0);
p = (stick - r.top) / Math.max(1, h - stageH);
} else {
p = (vh - r.top) / (vh + h);
}
return p < 0 ? 0 : (p > 1 ? 1 : p);
};
}
if (!window.upwInView) {
var IO_POOL = {};
window.upwInView = function (el, cb, opts) {
opts = opts || {};
var none = function () {};
if (!el || typeof cb !== 'function') { return none; }
if (!('IntersectionObserver' in window)) { cb(true, null); return none; }
var th = opts.threshold == null ? 0 : opts.threshold, rm = opts.rootMargin || '0px';
var key = (opts.root ? '' : (Array.isArray(th) ? th.join(',') : String(th)) + '|' + rm), g = key ? IO_POOL[key] : null;
if (!g) {
g = { list: new Map(), last: new Map() };
g.io = new IntersectionObserver(function (entries) {
entries.forEach(function (en) {
g.last.set(en.target, en);
var hs = g.list.get(en.target);
if (hs) { hs.slice().forEach(function (h) { h(en); }); }
});
}, { threshold: th, rootMargin: rm, root: opts.root || null });
if (key) { IO_POOL[key] = g; }
}
var done = false;
var off = function () {
if (done) { return; }
done = true;
var hs = g.list.get(el);
if (!hs) { return; }
var i = hs.indexOf(h);
if (i >= 0) { hs.splice(i, 1); }
if (!hs.length) { g.list.delete(el); g.last.delete(el); g.io.unobserve(el); }
};
var h = function (en) {
if (done) { return; }
try { cb(en.isIntersecting, en); } catch (e) { setTimeout(function () { throw e; }); }
if (opts.once && en.isIntersecting) { off(); }
};
var hs = g.list.get(el);
if (!hs) {
g.list.set(el, [h]);
g.io.observe(el);
} else {
hs.push(h);
var last = g.last.get(el);
if (last) { setTimeout(function () { h(last); }, 0); }
}
return off;
};
}
if (window.upwAnimRaf) { return; }
var fns = [], id = 0, ticking = false;
function drop(fn) { var j = fns.indexOf(fn); if (j >= 0) { fns.splice(j, 1); } }
function tick(t) {
id = 0;
ticking = true;
api.scrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
api.vh = window.innerHeight || document.documentElement.clientHeight || 0;
var list = fns.slice();
for (var i = list.length - 1; i >= 0; i--) {
var fn = list[i];
if (fns.indexOf(fn) < 0) { continue; }
try { if (fn(t) === false) { drop(fn); } }
catch (e) { drop(fn); }
}
ticking = false;
if (fns.length && !document.hidden) { id = requestAnimationFrame(tick); }
}
function start() {
if (!id && !ticking && fns.length && !document.hidden) { id = requestAnimationFrame(tick); }
}
document.addEventListener('visibilitychange', function () { if (!document.hidden) { start(); } });
var api = {
scrollY: window.pageYOffset || document.documentElement.scrollTop || 0,
vh: window.innerHeight || document.documentElement.clientHeight || 0,
add: function (fn) { if (typeof fn === 'function' && fns.indexOf(fn) < 0) { fns.push(fn); start(); } return fn; },
remove: function (fn) { var i = fns.indexOf(fn); if (i >= 0) { fns.splice(i, 1); } }
};
window.upwAnimRaf = api;
})();
;
( function () {
'use strict';
var VERT = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
var FRAG = [
'precision highp float;',
'uniform sampler2D A,AM,B,BM,V;uniform vec2 res;uniform vec4 fit;uniform vec2 alp;uniform float clip,mixB,asp,under;',
'uniform vec3 sp[2],sb[2],edge;uniform vec4 bg0,nl0,bg[4],nl[4];uniform vec3 rip[4];',
'float hi(vec3 c){return max(c.r,max(c.g,c.b));}',
'float lo(vec3 c){return min(c.r,min(c.g,c.b));}',
'vec3 recol(vec3 c,vec3 s,vec3 t){',
' float cr=hi(s)-lo(s);',
' float a=clamp((hi(c)-lo(c))/max(cr,.02),0.,1.28);',
' vec3 p=a*t+max(lo(c)-a*lo(s),0.);',
' vec3 L=vec3(.299,.587,.114);float l=dot(c,L),ls=max(dot(s,L),.03),g=l/ls;',
' vec3 q=t*min(g,1.2)+max(l-ls*1.2,0.);',
' return mix(q,p,smoothstep(.10,.28,cr/max(hi(s),.05)));}',
'vec2 key(vec4 m,float al){return al>.5?vec2(0.,m.a):vec2(min(max(m.r-m.b,0.),1.-m.g),m.g);}',
'void main(){',
' vec2 p=vec2(gl_FragCoord.x,res.y-gl_FragCoord.y),u=(p-fit.xy)/fit.zw,q=clamp(u,.001,.999);',
' vec3 c=mix(texture2D(A,q).rgb,texture2D(B,q).rgb,mixB);',
' vec2 k=mix(key(texture2D(AM,q),alp.x),key(texture2D(BM,q),alp.y),mixB);',
' if(clip>0.){float y=clamp(q.y/3.,.0005,.3328);',
'  c=mix(c,texture2D(V,vec2(q.x,y)).rgb,clip);',
'  k=mix(k,vec2(texture2D(V,vec2(q.x,y+1./3.)).g,texture2D(V,vec2(q.x,y+2./3.)).g),clip);}',
' vec4 b=bg0,n=nl0;vec2 r=vec2(1.,asp);',
' for(int i=0;i<4;i++){float w=1.-smoothstep(rip[i].z-.16,rip[i].z,distance(u*r,rip[i].xy*r));b=mix(b,bg[i],w);n=mix(n,nl[i],w);}',
' float K=smoothstep(.03,.97,k.x),N=min(smoothstep(.03,.97,k.y),1.-K);',
' vec3 s1=mix(sp[0],sp[1],mixB),s2=mix(sb[0],sb[1],mixB);',
' vec3 o=c*K+mix(c,recol(c,s2,b.rgb),b.a)*(1.-K-N)+mix(c,recol(c,s1,n.rgb),n.a)*N;',
' float al=1.;',
' if(under>.5){float f=smoothstep(.86,1.,u.y)*b.a;o=mix(o,recol(edge,s2,b.rgb),f);al=u.y>1.?b.a:1.;}',
' gl_FragColor=vec4(o*al,al);}'
].join( '\n' );
function program( gl ) {
var p = gl.createProgram(), u = {};
[ [ gl.VERTEX_SHADER, VERT ], [ gl.FRAGMENT_SHADER, FRAG ] ].forEach( function ( s ) {
var o = gl.createShader( s[ 0 ] );
gl.shaderSource( o, s[ 1 ] );
gl.compileShader( o );
if ( ! gl.getShaderParameter( o, gl.COMPILE_STATUS ) && ! gl.isContextLost() && window.console ) {
console.warn( 'Shade Picker: ' + gl.getShaderInfoLog( o ) );
}
gl.attachShader( p, o );
} );
gl.bindAttribLocation( p, 0, 'a' );
gl.linkProgram( p );
if ( ! gl.getProgramParameter( p, gl.LINK_STATUS ) ) { return null; }
for ( var i = 0, n = gl.getProgramParameter( p, gl.ACTIVE_UNIFORMS ); i < n; i++ ) {
var name = gl.getActiveUniform( p, i ).name;
u[ name.replace( '[0]', '' ) ] = gl.getUniformLocation( p, name );
}
return { p: p, u: u };
}
function rgb( css, root ) {
if ( ! css ) { return null; }
var el = document.createElement( 'i' );
el.style.color = css;
if ( ! el.style.color ) { return null; }
el.style.transition = 'none';
root.appendChild( el );
var got = getComputedStyle( el ).color;
root.removeChild( el );
var x = document.createElement( 'canvas' ).getContext( '2d' );
x.fillStyle = got;
x.fillRect( 0, 0, 1, 1 );
var d = x.getImageData( 0, 0, 1, 1 ).data;
return [ d[ 0 ] / 255, d[ 1 ] / 255, d[ 2 ] / 255 ];
}
function css( c ) { return 'rgb(' + c.map( function ( v ) { return Math.round( v * 255 ); } ).join( ',' ) + ')'; }
function lum( c ) {
var l = c.map( function ( v ) { return v <= .03928 ? v / 12.92 : Math.pow( ( v + .055 ) / 1.055, 2.4 ); } );
return .2126 * l[ 0 ] + .7152 * l[ 1 ] + .0722 * l[ 2 ];
}
function contrast( a, b ) {
var x = lum( a ), y = lum( b );
return ( Math.max( x, y ) + .05 ) / ( Math.min( x, y ) + .05 );
}
function readable( c, on ) {
var end = lum( on ) > .18 ? 0 : 1;
for ( var k = 0; k < 1; k += .1 ) {
var t = c.map( function ( v ) { return v + ( end - v ) * k; } );
if ( contrast( t, on ) >= 4.5 ) { return t; }
}
return [ end, end, end ];
}
function load( src, set, sizes ) {
return new Promise( function ( ok, no ) {
var i = new Image();
i.decoding = 'async';
i.onload = function () { ok( i ); };
i.onerror = no;
if ( set ) { i.sizes = sizes; i.srcset = set; }
i.src = src;
} );
}
function pixels( img, w, h ) {
var c = document.createElement( 'canvas' );
c.width = w;
c.height = h;
var x = c.getContext( '2d', { willReadFrequently: true } );
x.drawImage( img, 0, 0, w, h );
return x.getImageData( 0, 0, w, h ).data;
}
function measure( img, mask ) {
var w = 360, h = Math.max( 1, Math.round( w * img.naturalHeight / img.naturalWidth ) );
var p = pixels( img, w, h ), out = { alpha: 0, edge: [ 0, 0, 0 ] }, prod = [], back = [], i, n = w * h;
var m = mask ? pixels( mask, w, h ) : null;
for ( i = 0; m && i < n; i++ ) { if ( m[ i * 4 + 3 ] < 128 ) { out.alpha = 1; break; } }
for ( i = 0; i < n; i++ ) {
var j = i * 4, keep = 0, pr = 0;
if ( m ) {
pr = out.alpha ? m[ j + 3 ] : m[ j + 1 ];
keep = out.alpha ? 0 : Math.min( Math.max( 0, m[ j ] - m[ j + 2 ] ), 255 - m[ j + 1 ] );
}
var c = [ p[ j ] / 255, p[ j + 1 ] / 255, p[ j + 2 ] / 255 ];
c.l = .299 * c[ 0 ] + .587 * c[ 1 ] + .114 * c[ 2 ];
if ( pr > 230 ) { prod.push( c ); } else if ( pr < 12 && keep < 12 ) {
back.push( c );
if ( i >= n - w * 4 ) { ( out.low = out.low || [] ).push( c ); }
}
}
function typical( list, a, b ) {
if ( ! list || ! list.length ) { return null; }
list.sort( function ( x, y ) { return x.l - y.l; } );
var cut = list.slice( Math.floor( list.length * a ), Math.max( 1, Math.ceil( list.length * b ) ) ), s = [ 0, 0, 0 ];
cut.forEach( function ( c ) { s[ 0 ] += c[ 0 ]; s[ 1 ] += c[ 1 ]; s[ 2 ] += c[ 2 ]; } );
return s.map( function ( v ) { return v / cut.length; } );
}
out.prod = typical( prod, .55, .9 ) || [ .5, .5, .5 ];
out.back = typical( back, .5, .9 ) || [ .5, .5, .5 ];
out.edge = typical( out.low, 0, 1 ) || out.back;
return out;
}
function start( root ) {
if ( root.shadeOn ) { return; }
root.shadeOn = true;
var cfg;
try { cfg = JSON.parse( root.getAttribute( 'data-shade' ) ); } catch ( e ) { return; }
var $ = function ( s ) { return root.querySelector( s ); }, $$ = function ( s ) { return [].slice.call( root.querySelectorAll( s ) ); };
var media = $( '.sc-shade__media' ), photo = $( '.sc-shade__photo' ), spots = $( '.sc-shade__spots' ), toggle = $( '.sc-shade__toggle' ), say = $( '.sc-shade__say' );
var cards = $$( '.sc-shade__card' ), picks = $$( '.sc-shade__spot, .sc-shade__swatch' ), swatches = $$( '.sc-shade__swatch' );
var calm = window.upwReduceMotion ? window.upwReduceMotion() : matchMedia( '(prefers-reduced-motion: reduce)' ).matches;
var tall = matchMedia( '(max-aspect-ratio: 1/1)' ), narrow = matchMedia( '(max-aspect-ratio: 8/5)' );
var off = [];
function plain() {
root.classList.remove( 'is-live', 'is-turning', 'is-second', 'is-tinted' );
root.classList.add( 'is-plain' );
off.forEach( function ( f ) { f(); } );
}
var canvas = $( '.sc-shade__canvas' ), gl = null;
try { gl = canvas.getContext( 'webgl', { antialias: false, alpha: true, premultipliedAlpha: true } ); } catch ( e ) {}
var prog = gl && cfg.mask ? program( gl ) : null;
if ( ! prog ) { plain(); return; }
var u = prog.u, maxTex = Math.min( 4096, gl.getParameter( gl.MAX_TEXTURE_SIZE ) );
var shades = cfg.shades.map( function ( s ) {
return { name: s.name, color: rgb( s.color, root ), bg: rgb( s.bg, root ), ink: rgb( s.ink, root ) };
} );
function inkOn( bg ) { return contrast( [ 1, 1, 1 ], bg ) >= 4.5 ? [ 1, 1, 1 ] : [ .08, .05, .06 ]; }
shades.forEach( function ( s ) {
s.own = !! s.ink;
if ( ! s.ink && s.bg ) { s.ink = inkOn( s.bg ); }
if ( s.ink && s.bg ) { s.on = readable( s.bg, s.ink ); }
} );
gl.useProgram( prog.p );
gl.bindBuffer( gl.ARRAY_BUFFER, gl.createBuffer() );
gl.bufferData( gl.ARRAY_BUFFER, new Float32Array( [ -1, -1, 3, -1, -1, 3 ] ), gl.STATIC_DRAW );
gl.enableVertexAttribArray( 0 );
gl.vertexAttribPointer( 0, 2, gl.FLOAT, false, 0, 0 );
gl.pixelStorei( gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE );
[ 'A', 'AM', 'B', 'BM', 'V' ].forEach( function ( name, i ) {
gl.activeTexture( gl.TEXTURE0 + i );
gl.bindTexture( gl.TEXTURE_2D, gl.createTexture() );
gl.texParameteri( gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE );
gl.texParameteri( gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE );
gl.texParameteri( gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR );
gl.texParameteri( gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR );
gl.texImage2D( gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array( 4 ) );
gl.uniform1i( u[ name ], i );
} );
var W = 1, H = 1, dpr = 1, fit = [ 0, 0, 1, 1 ], have = [ 0, 0 ];
var cur = cfg.start, base = shades[ cur ], rips = [], second = false, turning = false, live = false;
var mixB = 0, clip = 0, play = null, vid = null, vidAsked = false, two = null;
var pics = [ null, null ];
var info = { sp: [ .5, .5, .5, .5, .5, .5 ], sb: [ .5, .5, .5, .5, .5, .5 ], edge: [ .5, .5, .5 ], alp: [ 0, 0 ] };
function put( unit, img, width ) {
var w = Math.min( img.naturalWidth, width, maxTex ), src = img;
if ( w < img.naturalWidth * .9 ) {
src = document.createElement( 'canvas' );
src.width = w;
src.height = Math.round( w * img.naturalHeight / img.naturalWidth );
var x = src.getContext( '2d' );
x.imageSmoothingQuality = 'high';
x.drawImage( img, 0, 0, src.width, src.height );
}
gl.activeTexture( gl.TEXTURE0 + unit );
gl.texImage2D( gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src );
}
function upload() {
var need = Math.ceil( fit[ 2 ] * dpr / 256 ) * 256;
pics.forEach( function ( p, i ) {
if ( p && need > have[ i ] ) {
put( i * 2, p.img, need );
if ( p.mask ) { put( i * 2 + 1, p.mask, need ); }
have[ i ] = need;
}
} );
}
function learn( i, p ) {
var m = measure( p.img, p.mask ), at = i * 3;
( rgb( cfg.src, root ) || m.prod ).forEach( function ( v, k ) { info.sp[ at + k ] = v; } );
( rgb( cfg.srcBg, root ) || m.back ).forEach( function ( v, k ) { info.sb[ at + k ] = v; } );
info.alp[ i ] = m.alpha;
if ( ! i ) {
info.edge = m.edge;
swatches.forEach( function ( b, k ) { if ( ! shades[ k ].color ) { b.style.setProperty( '--c', css( m.prod ) ); } } );
}
pics[ i ] = p;
}
function wide() {
if ( ! cfg.over ) { return; }
var top = root.getBoundingClientRect().top + window.pageYOffset;
root.style.setProperty( '--shade-top', ( top > 0 && top < window.innerHeight * .35 ? Math.round( top ) : 0 ) + 'px' );
if ( root.classList.contains( 'sc-shade--fill' ) ) { root.style.setProperty( '--shade-vw', document.documentElement.clientWidth + 'px' ); }
}
function size() {
var w = media.clientWidth, h = media.clientHeight;
if ( ! w || ! h ) { return; }
W = w;
H = h;
dpr = Math.min( window.devicePixelRatio || 1, 2 );
canvas.width = Math.round( W * dpr );
canvas.height = Math.round( H * dpr );
gl.viewport( 0, 0, canvas.width, canvas.height );
var iw, x, y;
if ( cfg.over && tall.matches ) {
iw = W / cfg.pw;
x = -iw * ( cfg.px - cfg.pw / 2 );
y = 0;
} else {
iw = Math.max( W, H / cfg.ratio );
x = -( iw - W ) * ( cfg.over && narrow.matches ? cfg.fm : cfg.fx );
y = -( iw * cfg.ratio - H ) * cfg.fy;
}
fit = [ x, y, iw, iw * cfg.ratio ];
if ( spots ) {
[ 'left', 'top', 'width', 'height' ].forEach( function ( k, i ) { spots.style[ k ] = fit[ i ] + 'px'; } );
}
if ( live ) { upload(); words( false ); kick(); }
}
function words( speak ) {
var s = shades[ cur ];
cards.forEach( function ( c, i ) {
c.classList.toggle( 'is-on', i === cur );
c.classList.toggle( 'is-past', i < cur );
} );
picks.forEach( function ( b ) { b.setAttribute( 'aria-pressed', String( +b.getAttribute( 'data-i' ) === cur ) ); } );
if ( cfg.over ) {
var ink = s.bg || s.own ? s.ink : ( tall.matches || ! live ? null : inkOn( info.sb.slice( 0, 3 ) ) );
root.classList.toggle( 'is-tinted', !! s.on );
[ [ '--shade-bg', s.bg ], [ '--shade-ink', ink ], [ '--shade-on', s.on ] ].forEach( function ( v ) {
if ( v[ 1 ] ) { root.style.setProperty( v[ 0 ], css( v[ 1 ] ) ); } else { root.style.removeProperty( v[ 0 ] ); }
} );
}
if ( speak ) { say.textContent = s.name; }
}
function pick( i, from, speak ) {
if ( i === cur ) { if ( speak ) { say.textContent = shades[ i ].name; } return; }
cur = i;
words( speak );
if ( cfg.field ) {
var f = null;
try { f = document.querySelector( cfg.field ); } catch ( e ) {}
if ( f ) { f.value = shades[ i ].name; f.dispatchEvent( new Event( 'change', { bubbles: true } ) ); }
}
root.dispatchEvent( new CustomEvent( 'upw:shade-change', { bubbles: true, detail: { index: i, name: shades[ i ].name } } ) );
if ( calm || ! live ) {
base = shades[ i ];
rips = [];
} else {
if ( rips.length === 4 ) { base = rips.shift().s; }
var at = [ ( W / 2 - fit[ 0 ] ) / fit[ 2 ], Math.min( .6, ( H / 2 - fit[ 1 ] ) / fit[ 3 ] ) ];
if ( ! second && from && from.classList.contains( 'sc-shade__spot' ) ) {
at = [ ( parseFloat( from.style.left ) + parseFloat( from.style.width ) / 2 ) / 100, ( parseFloat( from.style.top ) + parseFloat( from.style.height ) / 2 ) / 100 ];
}
var far = Math.sqrt( Math.pow( Math.max( at[ 0 ], 1 - at[ 0 ] ), 2 ) + Math.pow( Math.max( at[ 1 ], Math.max( 1, ( H - fit[ 1 ] ) / fit[ 3 ] ) - at[ 1 ] ) * cfg.ratio, 2 ) ) + .18;
rips.push( { s: shades[ i ], at: at, far: far, t: performance.now(), k: 0 } );
}
kick();
}
function four( c ) { return c ? [ c[ 0 ], c[ 1 ], c[ 2 ], 1 ] : null; }
function paint( s, key, before ) { return four( s[ key ] ) || [ before[ 0 ], before[ 1 ], before[ 2 ], 0 ]; }
function frame( now ) {
if ( ! live ) { return false; }
var busy = false, done = null;
rips.forEach( function ( r ) { r.k = Math.min( 1, Math.max( 0, ( now - r.t ) / cfg.speed ) ); } );
while ( rips.length && rips[ 0 ].k >= 1 ) { base = rips.shift().s; }
if ( rips.length ) { busy = true; }
if ( play ) {
busy = true;
if ( play.clip ) {
if ( vid.readyState >= 2 ) {
gl.activeTexture( gl.TEXTURE4 );
gl.texImage2D( gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, vid );
}
if ( ! play.end && ( vid.currentTime >= play.b - .03 || vid.ended || now - play.t > ( play.b - play.a ) * 1000 + 2500 ) ) {
vid.pause();
play.end = now;
}
if ( play.end ) {
var f = Math.min( 1, ( now - play.end ) / 220 );
mixB = play.to;
clip = 1 - f;
if ( f >= 1 ) { done = play.done; }
} else {
clip = Math.min( 1, Math.max( 0, ( vid.currentTime - play.a ) / .1 ) );
}
} else {
var g = Math.min( 1, ( now - play.t ) / 600 );
g = g * g * ( 3 - 2 * g );
mixB = play.to ? g : 1 - g;
if ( g >= 1 ) { done = play.done; }
}
if ( done ) { play = null; clip = 0; }
}
var b0 = paint( base, 'bg', [ .5, .5, .5 ] ), n0 = paint( base, 'color', [ .5, .5, .5 ] );
if ( rips[ 0 ] ) {
if ( ! b0[ 3 ] && rips[ 0 ].s.bg ) { b0 = rips[ 0 ].s.bg.concat( 0 ); }
if ( ! n0[ 3 ] && rips[ 0 ].s.color ) { n0 = rips[ 0 ].s.color.concat( 0 ); }
}
var rp = [], bs = [], ns = [], pb = b0, pn = n0;
for ( var i = 0; i < 4; i++ ) {
var r = rips[ i ];
if ( r ) {
pb = paint( r.s, 'bg', pb );
pn = paint( r.s, 'color', pn );
rp.push( r.at[ 0 ], r.at[ 1 ], ( 1 - Math.pow( 1 - r.k, 3 ) ) * r.far );
} else { rp.push( 0, 0, -1 ); }
bs.push.apply( bs, pb );
ns.push.apply( ns, pn );
}
gl.uniform2f( u.res, canvas.width, canvas.height );
gl.uniform4f( u.fit, fit[ 0 ] * dpr, fit[ 1 ] * dpr, fit[ 2 ] * dpr, fit[ 3 ] * dpr );
gl.uniform1f( u.asp, cfg.ratio );
gl.uniform1f( u.under, cfg.over && tall.matches ? 1 : 0 );
gl.uniform1f( u.mixB, mixB );
gl.uniform1f( u.clip, clip );
gl.uniform2fv( u.alp, info.alp );
gl.uniform3fv( u.sp, info.sp );
gl.uniform3fv( u.sb, info.sb );
gl.uniform3fv( u.edge, info.edge );
gl.uniform4fv( u.bg0, b0 );
gl.uniform4fv( u.nl0, n0 );
gl.uniform4fv( u.bg, bs );
gl.uniform4fv( u.nl, ns );
gl.uniform3fv( u.rip, rp );
gl.drawArrays( gl.TRIANGLES, 0, 3 );
if ( done ) { done(); }
return busy || !! play;
}
var raf = window.upwAnimRaf;
function kick() { if ( live ) { raf.add( frame ); } }
function getTwo() {
if ( ! two ) {
two = Promise.all( [ load( cfg.image2, cfg.set2, photo.sizes || '100vw' ), cfg.mask2 ? load( cfg.mask2 ) : null ] ).then( function ( r ) {
learn( 1, { img: r[ 0 ], mask: r[ 1 ] } );
upload();
} );
}
return two;
}
function getClip() {
if ( vidAsked || ! cfg.clip || calm ) { return; }
vidAsked = true;
fetch( cfg.clip ).then( function ( r ) {
if ( ! r.ok ) { throw 0; }
return r.blob();
} ).then( function ( b ) {
var v = document.createElement( 'video' );
v.muted = true;
v.playsInline = true;
v.preload = 'auto';
v.onloadeddata = function () { vid = v; };
v.src = URL.createObjectURL( b );
v.load();
} ).catch( function () {} );
}
function arrive( to, focus ) {
second = !! to;
turning = false;
root.classList.toggle( 'is-second', second );
root.classList.remove( 'is-turning' );
toggle.textContent = toggle.getAttribute( second ? 'data-back' : 'data-go' );
if ( focus ) { toggle.focus( { preventScroll: true } ); }
}
function turn( to ) {
if ( turning || second === !! to ) { return; }
turning = true;
var focus = root.contains( document.activeElement );
getTwo().then( function () {
var end = function () { arrive( to, focus ); };
if ( calm ) { mixB = to; end(); kick(); return; }
root.classList.add( 'is-turning' );
var fade = function () { play = { to: to, t: performance.now(), done: end }; kick(); };
var a = to ? 0 : cfg.back;
if ( ! vid || ( ! to && ! cfg.back ) ) { fade(); return; }
var b = to ? ( cfg.clipTo || ( cfg.back || vid.duration ) ) : vid.duration, gone = false;
var go = function () {
if ( gone ) { return; }
gone = true;
vid.onseeked = null;
vid.play().then( function () {
play = { clip: true, to: to, a: a, b: b, t: performance.now(), done: end };
kick();
}, fade );
};
if ( Math.abs( vid.currentTime - a ) < .005 ) { go(); } else {
vid.onseeked = go;
setTimeout( go, 800 );
vid.currentTime = a;
}
}, function () { turning = false; toggle.hidden = true; } );
}
function on( el, ev, fn, o ) {
el.addEventListener( ev, fn, o );
off.push( function () { el.removeEventListener( ev, fn, o ); } );
}
picks.forEach( function ( b ) {
var i = +b.getAttribute( 'data-i' );
on( b, 'pointerenter', function ( e ) { if ( e.pointerType === 'mouse' ) { pick( i, b, false ); } } );
on( b, 'focus', function () { pick( i, b, true ); } );
on( b, 'click', function () { pick( i, b, true ); } );
} );
if ( toggle ) {
on( toggle, 'click', function () { turn( second ? 0 : 1 ); } );
on( root, 'pointerenter', getClip );
on( root, 'focusin', getClip );
on( root, 'touchstart', getClip, { passive: true } );
on( root, 'keydown', function ( e ) { if ( e.key === 'Escape' && second ) { turn( 0 ); } } );
}
canvas.addEventListener( 'webglcontextlost', function () { live = false; raf.remove( frame ); plain(); } );
var lead = $( '.is-on .sc-shade__name' );
if ( lead ) {
var f = getComputedStyle( lead );
cards.forEach( function ( c ) {
var n = c.querySelector( '.sc-shade__name' );
[ 'fontFamily', 'fontWeight', 'fontStyle', 'letterSpacing', 'textTransform' ].forEach( function ( k ) { if ( n !== lead ) { n.style[ k ] = f[ k ]; } } );
} );
}
words( false );
var ready = photo.complete && photo.naturalWidth ? Promise.resolve( photo ) : new Promise( function ( ok, no ) {
photo.addEventListener( 'load', function () { ok( photo ); }, { once: true } );
photo.addEventListener( 'error', no, { once: true } );
} );
Promise.all( [ ready, load( cfg.mask ) ] ).then( function ( r ) {
learn( 0, { img: r[ 0 ], mask: r[ 1 ] } );
wide();
on( window, 'resize', wide );
size();
live = true;
upload();
words( false );
frame( performance.now() );
root.classList.add( 'is-live' );
if ( spots ) { spots.hidden = false; }
if ( toggle ) {
toggle.hidden = false;
var near = function ( inView ) { if ( inView ) { getTwo().catch( function () { toggle.hidden = true; } ); } };
if ( window.upwInView ) { off.push( window.upwInView( root, near, { once: true } ) ); } else { near( true ); }
}
if ( window.ResizeObserver ) {
var ro = new ResizeObserver( function () { if ( media.clientWidth !== W || media.clientHeight !== H ) { size(); } } );
ro.observe( media );
off.push( function () { ro.disconnect(); } );
} else { on( window, 'resize', size ); }
} ).catch( function ( e ) {
if ( window.console ) { console.warn( 'Shade Picker: the photo or its mask could not be used.', e ); }
plain();
} );
}
function init( scope ) {
[].forEach.call( ( scope || document ).querySelectorAll( '.sc-shade[data-shade]' ), start );
}
if ( document.readyState === 'loading' ) {
document.addEventListener( 'DOMContentLoaded', function () { init(); } );
} else {
init();
}
window.upwShadePicker = init;
}() );
;