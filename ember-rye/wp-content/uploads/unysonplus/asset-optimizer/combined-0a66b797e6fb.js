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
header.classList.toggle( 'is-stuck', ! entries[0].isIntersecting && ! header.classList.contains( 'is-resting' ) );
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
var TOLERANCE = 5;
var rests = header.classList.contains( 'site-header--transparent' ) &&
header.classList.contains( 'header-sticky' ) &&
! header.classList.contains( 'site-header--topbar-unstick' );
var lastY = scrollTop();
var ticking = false;
function scrollTop() {
return Math.max( window.pageYOffset || document.documentElement.scrollTop || 0, 0 );
}
function rest() {
if ( rests && ! header.classList.contains( 'is-resting' ) ) {
header.classList.add( 'is-resting' );
header.classList.remove( 'is-stuck' );
}
}
function stick() {
if ( header.classList.contains( 'is-resting' ) ) {
header.classList.remove( 'is-resting' );
header.classList.add( 'is-stuck' );
}
}
function headerBusy() {
return header.contains( document.activeElement ) ||
!! header.querySelector( '[aria-expanded="true"]' );
}
function update() {
var y = scrollTop();
var threshold = Math.max( header.offsetHeight || 0, 60 );
ticking = false;
if ( y < 1 ) {
rest();
header.classList.remove( 'is-hidden' );
lastY = y;
} else if ( headerBusy() ) {
stick();
header.classList.remove( 'is-hidden' );
lastY = y;
} else if ( y <= threshold ) {
header.classList.remove( 'is-hidden' );
lastY = y;
} else if ( Math.abs( y - lastY ) >= TOLERANCE ) {
if ( y < lastY ) { stick(); }
header.classList.toggle( 'is-hidden', y > lastY );
lastY = y;
}
}
if ( lastY < 1 ) { rest(); }
header.addEventListener( 'focusin', function () {
if ( scrollTop() >= 1 ) { update(); }
} );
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
( function () {
'use strict';
var VERT = 'attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}';
var HEAT = [
'precision highp float;varying vec2 v;uniform sampler2D u;uniform vec4 seg;uniform float asp,cool,add,rad;',
'void main(){float h=texture2D(u,v).r;vec2 p=vec2(v.x*asp,v.y),a=vec2(seg.x*asp,seg.y),b=vec2(seg.z*asp,seg.w);',
'vec2 d=b-a;float k=clamp(dot(p-a,d)/max(dot(d,d),1e-6),0.,1.);float r=length(p-a-d*k);',
'h=max(h-cool,0.);h=min(1.,h+add*exp(-r*r/(rad*rad)));gl_FragColor=vec4(h,0.,0.,1.);}'
].join( '' );
var FIRE = [
'precision highp float;varying vec2 v;',
'uniform sampler2D ia,ib,ta,tb,heat;uniform vec2 sa,sb;uniform vec3 ka;uniform float asp,time,prog,seed,embers,glow;uniform vec3 col;',
'float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}',
'vec2 h2(vec2 p){float n=h1(p);return vec2(n,h1(p+n+7.1));}',
'float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}',
'float fbm(vec2 p){float s=0.,a=.5;mat2 m=mat2(.8,.6,-.6,.8);for(int i=0;i<5;i++){s+=a*ns(p);p=m*p*2.03+3.7;a*=.5;}return s;}',
'vec3 ramp(float x){x=clamp(x,0.,1.);vec3 c=col*smoothstep(0.,.55,x);c+=vec3(1.,.62,.2)*smoothstep(.45,.9,x)*.75;c+=vec3(1.,.9,.7)*smoothstep(.8,1.,x)*.6;return c*mix(.5,1.,x);}',
'vec3 coal(vec2 p){p+=(fbm(p*3.)-.5)*.16;vec2 q=p*3.1,i=floor(q),f=fract(q);float d1=9.,d2=9.;vec2 id=vec2(0.);',
'for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),o=h2(i+g)*.86+.07;float d=length(g+o-f);if(d<d1){d2=d1;d1=d;id=i+g;}else if(d<d2)d2=d;}',
'float gap=d2-d1,lump=fbm(p*9.+h1(id)*20.);float br=.55+.45*sin(time*.7+h1(id)*20.+fbm(p*2.+time*.12)*7.);',
'float hot=smoothstep(.25-.14*step(asp,1.),.78,fbm(p*1.35+vec2(0.,-time*.06)))*(.5+.6*br);',
'vec3 c=vec3(.055,.045,.042)*(.35+1.5*lump)*smoothstep(0.,.4,gap);',
'c+=ramp(exp(-gap*9.)*hot*1.15)*1.25;c+=col*hot*.22*pow(lump,2.)*(1.-smoothstep(0.,.5,gap));',
'float crust=smoothstep(.52,.75,lump)*hot;c+=ramp(crust*.5)*.35;return c;}',
'vec3 flames(vec2 uv,float amt){vec2 p=vec2(uv.x*asp,uv.y);float w=fbm(vec2(p.x*1.6,p.y*.9-time*.35)+seed)-.5;',
'float f=fbm(vec2(p.x*3.+w*1.6,p.y*1.7-time*1.25))*.7+fbm(vec2(p.x*7.-w,p.y*3.2-time*2.3))*.4;',
'float y=uv.y/amt;float i=clamp(f*1.75-y*1.15-.18,0.,1.)*smoothstep(1.25,.15,y);return ramp(i*i*1.02);}',
'vec3 pic(sampler2D t,vec2 s,vec2 uv,float z){return texture2D(t,(uv-.5)*s/z+.5).rgb;}',
'float spark(vec2 uv,float n,float sp){vec2 p=vec2(uv.x*asp,uv.y)*n;p.y-=time*sp;p.x+=sin(p.y*.8+n)*.35;vec2 i=floor(p),f=fract(p)-.5;vec2 o=(h2(i+n)-.5)*.7;',
'float on=step(.72,h1(i+3.3));float r=length((f-o)*vec2(1.,.55));float tw=.5+.5*sin(time*(4.+6.*h1(i))+h1(i)*40.);return on*tw*smoothstep(.07,.0,r);}',
'vec3 scene(sampler2D img,vec2 s,sampler2D tx,float kind,vec2 uv,vec2 wob,float z,float ink){vec3 c;',
'if(kind<.5){c=pic(img,s,uv+wob,z);c*=mix(.3,1.,smoothstep(-.1,.62,uv.y+uv.x*.2))*mix(.5,1.,smoothstep(.05,.7,uv.x));c*=1.-.35*pow(length(uv-.5)*1.25,3.);}',
'else if(kind<1.5){c=coal(vec2((uv.x-.5)*asp,uv.y)+wob*2.);c*=mix(1.15,.42,smoothstep(0.,1.,uv.y));c+=flames(uv,.6)*mix(.2,.8,smoothstep(.3,.72,uv.x+max(0.,1.-asp)));}',
'else c=vec3(.012,.009,.008);',
'vec4 t=texture2D(tx,uv+wob*.55)*ink;return kind>1.5?c:c*(1.-t.a)+t.rgb;}',
'void main(){vec2 uv=v,p=vec2(uv.x*asp,uv.y);',
'float n=fbm(p*1.9+seed*3.1)*.78+fbm(p*9.-seed)*.17+fbm(p*38.)*.05;n=smoothstep(.22,.76,n);',
'float d=n*.5+(uv.y*.72+abs(uv.x-.5)*.4)*.54;',
'float ht=texture2D(heat,uv).r;',
'float e=mix(-.16,1.12,prog)-d;float hole=step(e,0.);e=max(e,ht*1.28-.2-n*.9)*step(.0001,max(prog,ht))-step(max(prog,ht),.0001);',
'float lick=fbm(vec2(p.x*4.2,p.y*2.6-time*1.5)+seed);',
'float near=exp(-abs(e)*11.);vec2 wob=vec2(ns(p*9.+vec2(0.,-time*2.6))-.5,ns(p*9.+vec2(5.,-time*2.6))-.5)*.02*near;',
'vec3 c;',
'if(e<0.){c=scene(ia,sa,ta,ka.x,uv,wob,ka.z,1.);',
'float ch=smoothstep(-.17,-.012,e);c=mix(c,c*vec3(.16,.1,.07),ch);c*=1.-.75*smoothstep(-.05,0.,e);',
'float rim=exp(e*52.);c+=ramp(rim)*1.35;',
'float tongue=smoothstep(0.,.34,e+.2+(lick-.5)*.62)*smoothstep(-.34,-.02,e);c+=ramp(tongue*.95)*tongue*1.1;',
'c+=col*exp(e*9.)*.22;',
'}else{c=scene(ib,sb,tb,ka.y,uv,wob,1.12-.12*smoothstep(0.,1.,prog),1.-hole);',
'float rim=exp(-e*46.);c*=1.-.55*exp(-e*22.);c+=ramp(rim*.92)*rim*1.1;c+=col*exp(-e*8.)*.3*(.6+.6*lick);}',
'if(embers>.5){float s=spark(uv,5.,.55)+spark(uv+.37,9.,.9)*.8+spark(uv+.11,15.,1.4)*.6;c+=ramp(.85)*s*(.5+.9*glow);}',
'c+=(h1(uv*917.+fract(time))-.5)*.035;',
'gl_FragColor=vec4(c,1.);}'
].join( '\n' );
function build( gl, frag ) {
var p = gl.createProgram();
[ [ gl.VERTEX_SHADER, VERT ], [ gl.FRAGMENT_SHADER, frag ] ].forEach( function ( s ) {
var o = gl.createShader( s[ 0 ] );
gl.shaderSource( o, s[ 1 ] );
gl.compileShader( o );
gl.attachShader( p, o );
} );
gl.bindAttribLocation( p, 0, 'a' );
gl.linkProgram( p );
return p;
}
function finish( gl, p ) {
if ( ! gl.getProgramParameter( p, gl.LINK_STATUS ) ) {
if ( ! gl.isContextLost() && window.console ) { console.warn( 'Burn Reveal: ' + gl.getProgramInfoLog( p ) ); }
return null;
}
var u = {}, n = gl.getProgramParameter( p, gl.ACTIVE_UNIFORMS );
for ( var i = 0; i < n; i++ ) {
var name = gl.getActiveUniform( p, i ).name;
u[ name ] = gl.getUniformLocation( p, name );
}
return { p: p, u: u };
}
function rgb( css ) {
var c = document.createElement( 'canvas' ).getContext( '2d' );
c.fillStyle = '#ff5b1f';
c.fillStyle = css;
c.fillRect( 0, 0, 1, 1 );
var d = c.getImageData( 0, 0, 1, 1 ).data;
return [ d[ 0 ] / 255, d[ 1 ] / 255, d[ 2 ] / 255 ];
}
function start( root ) {
if ( root.burnOn ) { return; }
root.burnOn = true;
var canvas = root.querySelector( '.sc-burn__fire' );
var gl = canvas && canvas.getContext( 'webgl', { antialias: false, alpha: false, powerPreference: 'high-performance' } );
if ( ! gl ) { root.classList.add( 'is-plain' ); return; }
var info = gl.getExtension( 'WEBGL_debug_renderer_info' );
var soft = /swiftshader|llvmpipe|software|basic render/i.test( info ? String( gl.getParameter( info.UNMASKED_RENDERER_WEBGL ) ) : '' );
if ( soft ) {
var fresh = canvas.cloneNode( false ), gl2 = fresh.getContext( 'webgl2', { antialias: false, alpha: false, preserveDrawingBuffer: true } );
if ( gl2 ) {
var lose = gl.getExtension( 'WEBGL_lose_context' );
if ( lose ) { lose.loseContext(); }
canvas.parentNode.replaceChild( fresh, canvas );
canvas = fresh;
gl = gl2;
}
}
var began = performance.now();
var pf = build( gl, FIRE ), ph = build( gl, HEAT ), par = gl.getExtension( 'KHR_parallel_shader_compile' );
var ready = function () {
var fire = finish( gl, pf ), heat = finish( gl, ph );
if ( ! fire || ! heat ) { root.classList.add( 'is-plain' ); return; }
live( root, canvas, gl, fire, heat, performance.now() - began < 600, soft );
};
if ( ! par ) { ready(); return; }
( function wait() {
if ( gl.isContextLost() ) { root.classList.add( 'is-plain' ); return; }
if ( gl.getProgramParameter( pf, par.COMPLETION_STATUS_KHR ) && gl.getProgramParameter( ph, par.COMPLETION_STATUS_KHR ) ) { ready(); return; }
requestAnimationFrame( wait );
}() );
}
function live( root, canvas, gl, fire, heat, quick, soft ) {
var scenes = [].map.call( root.querySelectorAll( '.sc-burn__scene' ), function ( el ) {
return { el: el, img: el.querySelector( '.sc-burn__photo' ), title: el.querySelector( '.sc-burn__title' ), kind: el.querySelector( '.sc-burn__photo' ) ? 0 : 1, w: 1, h: 1 };
} );
var stage = root.querySelector( '.sc-burn__stage' );
var scroll = root.getAttribute( 'data-play' ) === 'scroll';
var usePointer = root.getAttribute( 'data-pointer' ) === '1';
var col = rgb( getComputedStyle( root ).getPropertyValue( '--burn-color' ).trim() || '#ff5b1f' );
scenes.forEach( function ( s ) { s.ink = s.title ? getComputedStyle( s.title ).color : '#fff'; } );
if ( ! soft ) { root.classList.add( 'is-live' ); }
var quad = gl.createBuffer();
gl.bindBuffer( gl.ARRAY_BUFFER, quad );
gl.bufferData( gl.ARRAY_BUFFER, new Float32Array( [ -1, -1, 3, -1, -1, 3 ] ), gl.STATIC_DRAW );
gl.enableVertexAttribArray( 0 );
gl.vertexAttribPointer( 0, 2, gl.FLOAT, false, 0, 0 );
function texture( w, h, data ) {
var t = gl.createTexture();
gl.bindTexture( gl.TEXTURE_2D, t );
gl.texParameteri( gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE );
gl.texParameteri( gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE );
gl.texParameteri( gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR );
gl.texParameteri( gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR );
gl.texImage2D( gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, data || null );
return t;
}
var none = texture( 1, 1, new Uint8Array( [ 0, 0, 0, 0 ] ) );
scenes.forEach( function ( s ) {
s.pic = texture( 1, 1, new Uint8Array( [ 11, 8, 7, 255 ] ) );
s.txt = texture( 1, 1, new Uint8Array( [ 0, 0, 0, 0 ] ) );
if ( ! s.img ) { return; }
s.upload = function () {
s.upload = null;
if ( ! s.img.naturalWidth ) { return; }
try {
gl.bindTexture( gl.TEXTURE_2D, s.pic );
gl.pixelStorei( gl.UNPACK_FLIP_Y_WEBGL, true );
gl.pixelStorei( gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false );
gl.texImage2D( gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, s.img );
gl.pixelStorei( gl.UNPACK_FLIP_Y_WEBGL, false );
s.w = s.img.naturalWidth;
s.h = s.img.naturalHeight;
} catch ( e ) { s.kind = 1; }
};
var load = s.upload;
if ( ! s.img.complete ) { s.upload = null; s.img.addEventListener( 'load', function () { s.upload = load; } ); }
} );
var HW = 256, HH = 144, pair = [ 0, 1 ].map( function () {
var t = texture( HW, HH ), f = gl.createFramebuffer();
gl.bindFramebuffer( gl.FRAMEBUFFER, f );
gl.framebufferTexture2D( gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0 );
return { t: t, f: f };
} );
var W = 1, H = 1, dpr = 1;
var quality = 1, small = true, full = 1, step = 0, gaps = [], skip = 2, late = 0, FLOOR = .5;
var lastPos = -1, drawn = false, plain = null, back = null, job = 0, busy = false;
if ( soft ) {
step = 2; small = false;
back = document.createElement( 'canvas' );
plain = document.createElement( 'canvas' );
plain.className = canvas.className;
plain.setAttribute( 'aria-hidden', 'true' );
canvas.parentNode.insertBefore( plain, canvas.nextSibling );
canvas.style.visibility = 'hidden';
}
function when( next ) {
if ( ! gl.fenceSync ) { next(); return; }
var sign = gl.fenceSync( gl.SYNC_GPU_COMMANDS_COMPLETE, 0 ), since = performance.now();
gl.flush();
( function look() {
if ( gl.isContextLost() ) { busy = false; return; }
if ( gl.getSyncParameter( sign, gl.SYNC_STATUS ) === gl.SIGNALED || performance.now() - since > 5000 ) { gl.deleteSync( sign ); next(); return; }
setTimeout( look, 4 );
}() );
}
function strips( done ) {
var mine = ++job, w = canvas.width, h = canvas.height, y = 0, rows = 16, to;
busy = true;
if ( back.width !== w || back.height !== h ) { back.width = w; back.height = h; }
to = back.getContext( '2d' );
gl.enable( gl.SCISSOR_TEST );
function piece() {
if ( mine !== job ) { return; }
if ( gl.isContextLost() ) { busy = false; return; }
var t = performance.now(), n = Math.min( rows, h - y );
gl.scissor( 0, h - y - n, w, n );
gl.drawArrays( gl.TRIANGLES, 0, 3 );
when( function () {
if ( mine !== job ) { return; }
to.drawImage( canvas, 0, y, w, n, 0, y, w, n );
y += n;
rows = Math.max( 4, Math.min( 160, Math.round( rows * Math.max( .4, Math.min( 2, 22 / Math.max( 1, performance.now() - t ) ) ) ) ) );
if ( y < h ) { setTimeout( piece, 0 ); return; }
gl.disable( gl.SCISSOR_TEST );
if ( plain.width !== w || plain.height !== h ) { plain.width = w; plain.height = h; }
plain.getContext( '2d' ).drawImage( back, 0, 0 );
busy = false;
root.classList.add( 'is-live' );
done();
} );
}
piece();
}
function pace( gap ) {
if ( step > 1 ) { return; }
if ( skip > 0 ) { skip--; return; }
gaps.push( gap );
late = gap > 50 ? late + 1 : 0;
if ( step === 1 && late >= 4 ) { step = 2; small = true; size(); return; }
if ( gaps.length < 8 ) { return; }
var third = gaps.sort( function ( a, b ) { return a - b; } )[ 2 ];
gaps = []; late = 0; skip = 2;
if ( step === 0 ) {
if ( third > 24 ) { step = 2; return; }
step = 1; small = false; size();
} else if ( third > 30 && quality > .4 ) {
quality *= .7; size();
} else { step = 2; }
}
function drawText( s ) {
s.stale = false;
var c = document.createElement( 'canvas' );
c.width = canvas.width;
c.height = canvas.height;
if ( s.title ) {
var x = c.getContext( '2d' ), box = stage.getBoundingClientRect(), cs = getComputedStyle( s.title );
x.scale( dpr, dpr );
x.font = cs.fontStyle + ' ' + cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily;
x.fillStyle = s.ink;
x.textBaseline = 'alphabetic';
if ( 'letterSpacing' in x && cs.letterSpacing !== 'normal' ) { x.letterSpacing = cs.letterSpacing; }
var upper = cs.textTransform === 'uppercase', m = x.measureText( 'Hg' );
var asc = m.fontBoundingBoxAscent || parseFloat( cs.fontSize ) * .8, desc = m.fontBoundingBoxDescent || parseFloat( cs.fontSize ) * .2;
var walk = document.createTreeWalker( s.title, NodeFilter.SHOW_TEXT ), node;
while ( ( node = walk.nextNode() ) ) {
var re = /\S+/g, hit;
while ( ( hit = re.exec( node.nodeValue ) ) ) {
var r = document.createRange();
r.setStart( node, hit.index );
r.setEnd( node, hit.index + hit[ 0 ].length );
var b = r.getBoundingClientRect();
x.fillText( upper ? hit[ 0 ].toUpperCase() : hit[ 0 ], b.left - box.left, b.top - box.top + ( b.height - asc - desc ) / 2 + asc );
}
}
}
gl.bindTexture( gl.TEXTURE_2D, s.txt );
gl.pixelStorei( gl.UNPACK_FLIP_Y_WEBGL, true );
gl.pixelStorei( gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true );
gl.texImage2D( gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c );
gl.pixelStorei( gl.UNPACK_FLIP_Y_WEBGL, false );
gl.pixelStorei( gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false );
}
function size() {
W = stage.clientWidth;
H = stage.clientHeight;
dpr = Math.min( window.devicePixelRatio || 1, W < 800 ? 1.5 : 1.25, 2000 / W );
full = dpr;
if ( soft ) { quality = Math.min( 1, 1 / dpr ); }
dpr = small ? Math.min( dpr, FLOOR ) : Math.max( Math.min( dpr, FLOOR ), dpr * quality );
canvas.width = Math.max( 1, Math.round( W * dpr ) );
canvas.height = Math.max( 1, Math.round( H * dpr ) );
scenes.forEach( function ( s ) { s.stale = true; } );
if ( busy ) { job++; busy = false; drawn = false; gl.disable( gl.SCISSOR_TEST ); }
}
size();
if ( document.fonts && document.fonts.ready ) { document.fonts.ready.then( size ); }
var wait;
window.addEventListener( 'resize', function () {
if ( stage.clientWidth === W && Math.abs( stage.clientHeight - H ) < 120 ) { return; }
clearTimeout( wait );
wait = setTimeout( size, 120 );
} );
var mouse = null, last = null, moved = 0;
function point( e ) {
var b = stage.getBoundingClientRect();
mouse = [ ( e.clientX - b.left ) / b.width, 1 - ( e.clientY - b.top ) / b.height ];
moved = performance.now();
}
if ( usePointer ) {
stage.addEventListener( 'pointermove', point, { passive: true } );
stage.addEventListener( 'touchmove', function ( e ) { if ( e.touches[ 0 ] ) { point( e.touches[ 0 ] ); } }, { passive: true } );
stage.addEventListener( 'pointerleave', function () { mouse = last = null; } );
}
var seen = false, running = false, born = 0, t0 = performance.now(), prev = t0, ignite = root.getAttribute( 'data-ignite' ) === '1' && ! soft && quick, speed = 1;
var shown = -1;
function bind( unit, tex, loc ) {
gl.activeTexture( gl.TEXTURE0 + unit );
gl.bindTexture( gl.TEXTURE_2D, tex );
gl.uniform1i( loc, unit );
}
function cover( s ) {
var a = s.w / s.h, b = W / H;
return a > b ? [ b / a, 1 ] : [ 1, a / b ];
}
function frame( now ) {
if ( ! seen || document.hidden ) { running = false; return; }
requestAnimationFrame( frame );
pace( now - prev );
var dt = Math.min( .05, ( now - prev ) / 1000 );
prev = now;
var time = ( now - t0 ) / 1000;
if ( ! born ) { born = now; }
var last1 = scenes.length - 1, pos = 0;
if ( scroll ) {
var r = root.getBoundingClientRect(), run = r.height - stage.clientHeight;
pos = Math.max( 0, Math.min( 1, run > 0 ? -r.top / run : 0 ) );
root.style.setProperty( '--burn-t', pos.toFixed( 4 ) );
pos *= last1;
}
var i = Math.min( Math.floor( pos ), Math.max( 0, last1 - 1 ) ), f = pos - i;
var prog = Math.max( 0, Math.min( 1, ( f - .22 ) / .7 ) );
var A = scenes[ i ], B = scenes[ Math.min( i + 1, last1 ) ], kindA = A.kind, seed = i;
if ( soft ) {
if ( busy ) { return; }
var change = ! drawn || pos !== lastPos || ( moved && now - moved < 2200 ) || A.upload || A.stale || B.upload || B.stale;
if ( ! change ) { return; }
var due = [ A, B ].filter( function ( s ) { return s.upload || s.stale; } )[ 0 ];
if ( due ) {
drawn = false;
if ( due.upload ) { due.upload(); } else { drawText( due ); }
return;
}
lastPos = pos;
drawn = true;
}
var lit = ignite ? Math.min( 1, ( now - born ) / 2400 ) : 1;
var intro = lit < 1 && i === 0 && prog === 0;
if ( intro ) { B = A; kindA = 2; prog = 1 - Math.pow( 1 - lit, 2.2 ); seed = 9; }
var on = intro && lit < .55 ? -1 : ( ! intro && f > .5 && prog > .42 ? Math.min( i + 1, last1 ) : i );
if ( ! intro && prog > .12 && prog < .8 ) { on = -1; }
var show = function () {
if ( on === shown ) { return; }
shown = on;
scenes.forEach( function ( s, k ) { s.el.classList.toggle( 'is-on', k === on ); } );
};
if ( ! soft ) { show(); }
var still = now - moved, to = still < 180 ? mouse : null, seg = [ -9, -9, -9, -9 ], add = 0;
if ( usePointer && ! intro && last1 > 0 ) {
if ( ! to && ! soft && ( ! mouse || still > 3500 ) ) {
var w = time * .55;
to = W < 800 ? [ .62 + .25 * Math.sin( w * 1.3 ), .8 + .08 * Math.sin( w * 2.1 ) ] : [ .76 + .14 * Math.sin( w * 1.3 ), .56 + .2 * Math.sin( w * 2.1 + 1 ) ];
}
if ( to ) {
var from = last || to;
seg = [ from[ 0 ], from[ 1 ], to[ 0 ], to[ 1 ] ];
add = dt * ( still < 180 ? 7 : 2.4 );
last = to.slice();
} else { last = null; }
}
gl.disable( gl.BLEND );
gl.bindFramebuffer( gl.FRAMEBUFFER, pair[ 1 ].f );
gl.viewport( 0, 0, HW, HH );
gl.useProgram( heat.p );
bind( 0, pair[ 0 ].t, heat.u.u );
gl.uniform4f( heat.u.seg, seg[ 0 ], seg[ 1 ], seg[ 2 ], seg[ 3 ] );
gl.uniform1f( heat.u.asp, W / H );
gl.uniform1f( heat.u.cool, dt * .62 );
gl.uniform1f( heat.u.add, add );
gl.uniform1f( heat.u.rad, W < 800 ? .13 : .17 );
gl.drawArrays( gl.TRIANGLES, 0, 3 );
pair.reverse();
gl.bindFramebuffer( gl.FRAMEBUFFER, null );
gl.viewport( 0, 0, canvas.width, canvas.height );
gl.useProgram( fire.p );
[ A, B ].forEach( function ( s ) {
if ( s.upload ) { s.upload(); }
if ( s.stale ) { drawText( s ); }
} );
gl.useProgram( fire.p );
var u = fire.u, ca = cover( A ), cb = cover( B );
bind( 0, A.pic || none, u.ia );
bind( 1, B.pic || none, u.ib );
bind( 2, A.txt, u.ta );
bind( 3, B.txt, u.tb );
bind( 4, pair[ 0 ].t, u.heat );
gl.uniform2f( u.sa, ca[ 0 ], ca[ 1 ] );
gl.uniform2f( u.sb, cb[ 0 ], cb[ 1 ] );
gl.uniform3f( u.ka, kindA, B.kind, 1 + .06 * prog );
gl.uniform1f( u.asp, W / H );
gl.uniform1f( u.time, time * speed );
gl.uniform1f( u.prog, A === B && ! intro ? 0 : prog );
gl.uniform1f( u.seed, seed );
gl.uniform1f( u.embers, root.getAttribute( 'data-embers' ) === '1' ? 1 : 0 );
gl.uniform1f( u.glow, A.kind === 1 || ( prog > 0 && prog < 1 ) ? 1 : .25 );
gl.uniform3f( u.col, col[ 0 ], col[ 1 ], col[ 2 ] );
if ( soft ) { strips( show ); } else { gl.drawArrays( gl.TRIANGLES, 0, 3 ); }
}
function go() {
if ( seen && ! running && ! document.hidden ) {
running = true;
prev = performance.now();
requestAnimationFrame( frame );
}
}
new IntersectionObserver( function ( es ) {
seen = es[ es.length - 1 ].isIntersecting;
go();
} ).observe( stage );
document.addEventListener( 'visibilitychange', go );
canvas.addEventListener( 'webglcontextlost', function () {
seen = false;
root.classList.remove( 'is-live' );
root.classList.add( 'is-plain' );
} );
}
function init( scope ) {
if ( window.matchMedia && matchMedia( '(prefers-reduced-motion: reduce)' ).matches ) { return; }
[].forEach.call( ( scope || document ).querySelectorAll( '.sc-burn' ), start );
}
if ( document.readyState === 'loading' ) {
document.addEventListener( 'DOMContentLoaded', function () { init(); } );
} else {
init();
}
window.upwBurnReveal = init;
}() );
;