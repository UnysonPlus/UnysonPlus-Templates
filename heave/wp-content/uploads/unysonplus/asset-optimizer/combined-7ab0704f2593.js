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
if (!window.upwHostItems) {
var DECOR = /(^|\s)(fw-flexbox__link|pattern-layer|sc-shape-divider|fs-background-container|fs-background-overlay|upw-bg-layer|sc-bg-layer|sc-bg-fill|sc-itrail--section|sc-ptcl--section|fw-webgl--background|upw-story-progress|upw-story-backdrop)(\s|$)/;
var itemsIn = function (box) {
return Array.prototype.filter.call(box.children, function (c) {
return !/^(SCRIPT|STYLE|TEMPLATE|NOSCRIPT|LINK)$/.test(c.tagName) && !DECOR.test(c.getAttribute('class') || '');
});
};
var isFlexbox = function (n) { return !!(n && n.classList && n.classList.contains('fw-flexbox')); };
window.upwHostItems = function (host) {
var box = host;
if (!isFlexbox(host)) {
box = host.querySelector(':scope > .fw-container, :scope > .fw-container-fluid') || host;
if (box.querySelector(':scope > .fw-row') || !box.querySelector(':scope > .fw-flexbox')) { return null; }
}
var items = itemsIn(box);
if (items.length === 1 && isFlexbox(items[0]) && itemsIn(items[0]).length) { box = items[0]; items = itemsIn(box); }
return { box: box, items: items };
};
window.upwBandOf = function (el) {
var s = el.closest('section');
if (s) { return s; }
for (var n = el.parentElement, out = null; n && n !== document.body; n = n.parentElement) {
if (n.tagName === 'MAIN') { break; }
if (isFlexbox(n)) { out = n; }
}
return out || el.parentElement;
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
(function () {
'use strict';
if (window.upwFrames) { return; }
window.upwFrames = function (o) {
var frames = o.frames, n = frames.length, round = !!o.round;
var AHEAD = 14, raw = {}, pic = {}, busy = {}, asked = {}, centre = -1, start = 0, stopped = false, offs = [];
var canDecode = typeof window.createImageBitmap === 'function' && typeof window.fetch === 'function';
function sameOrigin(src) { try { return new URL(src, location.href).origin === location.origin; } catch (e) { return false; } }
function gap(i) { var d = Math.abs(i - centre); return round ? Math.min(d, n - d) : d; }
function nearest(i, set) {
set = set || pic;
for (var d = 0; d < n; d++) {
var a = i - d, b = i + d;
if (round) { a = (a + n) % n; b = b % n; }
if (set[a]) { return a; }
if (set[b]) { return b; }
}
return -1;
}
function arrived(i, p) {
busy[i] = 0;
if (stopped) { if (p.close) { p.close(); } return; }
pic[i] = p; tidy(); o.paint();
}
function plain(i, done) {
var im = new Image(); im.decoding = 'async';
im.onload = function () { arrived(i, im); if (done) { done(); } };
im.onerror = function () { busy[i] = 0; if (done) { done(); } };
im.src = frames[i];
}
function decode(i) {
if (!raw[i] || pic[i] || busy[i]) { return; }
busy[i] = 1;
window.createImageBitmap(raw[i]).then(function (b) { arrived(i, b); }, function () { raw[i] = null; plain(i); });
}
function get(i, done) {
if (!canDecode || !sameOrigin(frames[i])) { plain(i, done); return; }
window.fetch(frames[i], { priority: i === start ? 'auto' : 'low' }).then(function (r) { if (!r.ok) { throw r.status; } return r.blob(); }).then(function (b) {
raw[i] = b;
if (gap(i) <= AHEAD || nearest(centre) < 0) { decode(i); }
done();
}).catch(function () { plain(i, done); });
}
function focus(i) {
if (i === centre) { return; }
centre = i;
var any = false;
for (var d = 0; d <= AHEAD; d++) {
[i + d, i - d].forEach(function (k) { if (round) { k = (k + n) % n; } if (raw[k] || pic[k]) { any = true; decode(k); } });
}
if (!any) { var r = nearest(i, raw); if (r >= 0) { decode(r); } }
tidy();
}
function tidy() {
var keep = nearest(centre);
for (var k in pic) { if (pic[k] && pic[k].close && +k !== keep && gap(+k) > AHEAD + 4) { pic[k].close(); delete pic[k]; } }
}
function whenLoaded(fn) {
if (document.readyState === 'complete') { fn(); return; }
window.addEventListener('load', fn, { once: true });
offs.push(function () { window.removeEventListener('load', fn); });
}
function whenUsed(fn) {
var on = ['scroll', 'wheel', 'touchstart', 'pointerdown', 'keydown'];
function off() { on.forEach(function (t) { window.removeEventListener(t, go, true); }); }
function go() { off(); fn(); }
if (window.pageYOffset > 0) { fn(); return; }
on.forEach(function (t) { window.addEventListener(t, go, { passive: true, capture: true }); });
offs.push(off);
}
function load(first) {
var order = [], go = false;
start = first;
function add(i) { if (i >= 0 && i < n && !asked[i]) { asked[i] = 1; order.push(i); } }
function next() { if (stopped) { return; } if (order.length) { get(order.shift(), next); } }
function wake(k) { while (k-- > 0) { next(); } }
function passes(list) { list.forEach(function (s) { for (var i = 0; i < n; i += s) { add(i); } }); }
add(first); next();
if (o.still) { return; }
function near() {
if (o.order) { o.order.forEach(add); wake(6); return; }
if (!o.wait) { add(n - 1); passes([16, 8, 4, 2, 1]); wake(6); return; }
whenLoaded(function () {
var t = setTimeout(function () { coarse(); }, 2000);
function coarse() { clearTimeout(t); if (!stopped && !go) { go = true; add(n - 1); passes([16]); wake(3); } }
offs.push(function () { clearTimeout(t); });
whenUsed(function () { coarse(); if (!stopped) { passes([8, 4, 2, 1]); wake(6); } });
});
}
if ('IntersectionObserver' in window) {
var io = new IntersectionObserver(function (en) { if (en.some(function (e) { return e.isIntersecting; })) { io.disconnect(); near(); } }, { rootMargin: '200% 0px' });
io.observe(o.el);
offs.push(function () { io.disconnect(); });
} else { near(); }
}
return {
pic: pic, has: function (i) { return !!(raw[i] || pic[i]); }, nearest: function (i) { return nearest(i); }, focus: focus, load: load,
stop: function () {
stopped = true;
offs.forEach(function (f) { f(); });
for (var k in pic) { if (pic[k] && pic[k].close) { pic[k].close(); } delete pic[k]; }
raw = {};
}
};
};
})();
(function () {
'use strict';
if (window.upwArrival) { return; }
var waits = [], calls = [], started = false, armed = false;
function start() {
if (started) { return; }
started = true;
document.documentElement.classList.remove('upw-arriving');
document.documentElement.classList.add('upw-arrived');
calls.forEach(function (f) { f(false); });
}
function arm() {
if (armed) { return; }
armed = true;
setTimeout(start, 6000);
setTimeout(function () { Promise.all(waits).then(start, start); }, 0);
}
window.upwArrival = {
join: function (p) { waits.push(p); if (document.readyState !== 'loading') { arm(); } else { document.addEventListener('DOMContentLoaded', arm); } },
go: function (f) { if (started) { f(true); } else { calls.push(f); } }
};
})();
;
(function () {
'use strict';
if (typeof window === 'undefined' || typeof document === 'undefined') { return; }
var html = document.documentElement, editing = /[?&]fw-live-editor(-frame)?=/.test(location.search);
var TOKENS = { '{total}': 'total', '{last thing}': 'last', '{things}': 'things', '{load}': 'load' };
function ss(a, b, v) { v = Math.min(1, Math.max(0, (v - a) / (b - a))); return v * v * (3 - 2 * v); }
function each(q, root, f) { Array.prototype.forEach.call((root || document).querySelectorAll(q), f); }
function setup(el) {
if (el.__loadup) { return; }
el.__loadup = true;
var cfg; try { cfg = JSON.parse(el.getAttribute('data-load-up')); } catch (e) { return; }
var layer = el.querySelector('.sc-loadup__layer'), cv = layer.querySelector('canvas'), tag = layer.querySelector('.sc-loadup__tag'), live = el.querySelector('.sc-loadup__say');
var calm = cfg.calm && window.upwReduceMotion(), root = el.closest('.fw-page-builder-content') || el.closest('main') || document.body;
var parts = {}, by = {}, T = cfg.text;
cfg.things.forEach(function (t) { by[t.k] = t; });
Object.keys(cfg.parts).forEach(function (k) { parts[k] = cfg.parts[k] ? document.getElementById(cfg.parts[k]) : null; });
if (editing) { html.classList.add('upw-loadup-edit'); preview(root); } else {
root.classList.add('upw-depth');
root.insertBefore(layer, root.firstChild);
words(root);
}
function words(box) {
var w = document.createTreeWalker(box, NodeFilter.SHOW_TEXT), n, todo = [];
while ((n = w.nextNode())) { if (/\{(total|last thing|things|load)\}/.test(n.nodeValue) && !/^(SCRIPT|STYLE|TEXTAREA)$/.test(n.parentNode.nodeName)) { todo.push(n); } }
todo.forEach(function (n) {
var f = document.createDocumentFragment();
n.nodeValue.split(/(\{(?:total|last thing|things|load)\})/).forEach(function (p) {
if (!TOKENS[p]) { f.appendChild(document.createTextNode(p)); return; }
var s = document.createElement('span'); s.setAttribute('data-loadup', TOKENS[p]); f.appendChild(s);
});
n.parentNode.replaceChild(f, n);
});
}
function preview(box) {
var ZERO = { '{total}': cfg.after ? '0' + cfg.currency : cfg.currency + '0', '{things}': T.none, '{last thing}': T.last0, '{load}': T.load0 };
function show(n) {
if (n.nodeType === 1) {
var w = document.createTreeWalker(n, NodeFilter.SHOW_TEXT), t, all = [];
while ((t = w.nextNode())) { all.push(t); }
all.forEach(show); return;
}
var up = n.parentNode;
if (n.nodeType !== 3 || !up || !/\{(total|last thing|things|load)\}/.test(n.nodeValue) || /^(SCRIPT|STYLE|TEXTAREA)$/.test(up.nodeName) || up.closest('[contenteditable="true"]')) { return; }
var f = document.createDocumentFragment();
n.nodeValue.split(/(\{(?:total|last thing|things|load)\})/).forEach(function (p) {
if (!ZERO[p]) { if (p) { f.appendChild(document.createTextNode(p)); } return; }
var s = document.createElement('span'); s.setAttribute('data-loadup-word', p); s.textContent = ZERO[p]; f.appendChild(s);
});
up.replaceChild(f, n);
}
function braces(n) {
each('[data-loadup-word]', n, function (s) { s.parentNode.replaceChild(document.createTextNode(s.getAttribute('data-loadup-word')), s); });
n.normalize();
}
var o = new MutationObserver(function (list) {
list.forEach(function (m) {
if (m.type === 'attributes') { if (m.target.getAttribute('contenteditable') === 'true') { braces(m.target); } else { show(m.target); } return; }
Array.prototype.forEach.call(m.addedNodes, show);
});
o.takeRecords();
});
show(box);
o.observe(box, { subtree: true, childList: true, attributes: true, attributeFilter: ['contenteditable'] });
}
function spans(name, climbing, f) {
each('[data-loadup="' + name + '"]', document, function (s) { if (climbing === null || !!(parts.climb && parts.climb.contains(s)) === climbing) { f(s); } });
}
function text(name, climbing, v) { spans(name, climbing, function (s) { if (s.textContent !== v) { s.textContent = v; } }); }
function money(v) { var n = v.toLocaleString(html.lang || undefined, { minimumFractionDigits: v % 1 ? 2 : 0, maximumFractionDigits: 2 }); return cfg.after ? n + cfg.currency : cfg.currency + n; }
function sum(list) { return list.length ? list.reduce(function (a, k) { return a + by[k].price; }, cfg.base) : 0; }
function count(s, to) {
if (s.__to === to) { return; }
var a = s.__v || 0, t0 = performance.now(); s.__to = to; cancelAnimationFrame(s.__r);
(function f() {
var p = calm ? 1 : Math.min(1, (performance.now() - t0) / 500);
s.__v = p < 1 ? Math.round(a + (to - a) * (1 - Math.pow(1 - p, 3))) : to; s.textContent = money(s.__v);
if (p < 1) { s.__r = requestAnimationFrame(f); }
})();
if (!calm && s.animate && s.offsetWidth) { s.animate([{ transform: 'none' }, { transform: 'scale(1.07,.93)', offset: 0.25 }, { transform: 'none' }], { duration: 450, easing: 'cubic-bezier(.16,1,.3,1)' }); }
}
function low(n) { return /^de/.test(html.lang) || /^[A-Z]{2}/.test(n) ? n : n.charAt(0).toLowerCase() + n.slice(1); }
function list(keys) {
var n = keys.map(function (k) { return by[k].name; });
if (n.length > 3) { return T.more.replace('%1$s', n[n.length - 1]).replace('%2$s', n.length - 1); }
n = n.map(function (x, i) { return i ? low(x) : x; });
return n.length > 1 ? n.slice(0, -1).join(', ') + ' ' + T.and + ' ' + n[n.length - 1] : n[0] || '';
}
function loadWord(n) { var f = n / cfg.things.length; return !n ? T.load0 : f < 0.3 ? T.load1 : f < 0.75 ? T.load2 : T.load3; }
var S = {
picked: [],
add: function (k) { if (S.picked.indexOf(k) < 0) { S.picked.push(k); ui(); } },
drop: function (k) { S.picked = S.picked.filter(function (x) { return x !== k; }); ui(); }
}, sayT = 0, first = true;
function ui() {
var p = S.picked, n = p.length, things = !n ? T.none : n === cfg.things.length ? T.every : T.some.replace('{list}', list(p));
spans('total', false, function (s) { count(s, sum(p)); });
text('things', null, things); text('load', false, loadWord(n));
text('last', false, n ? by[p[n - 1]].name + ', ' + money(by[p[n - 1]].price) : T.last0);
html.classList.toggle('upw-loadup-picked', n > 0);
each('.sc-loadup__keys button', el, function (b) { b.setAttribute('aria-pressed', p.indexOf(b.getAttribute('data-k')) >= 0 ? 'true' : 'false'); });
if (!first && live) { clearTimeout(sayT); sayT = setTimeout(function () { live.textContent = money(sum(p)) + '. ' + things; }, 700); }
first = false;
}
function climb(seq, land, got) {
spans('total', true, function (s) { count(s, sum(seq.slice(0, land))); });
text('load', true, loadWord(land));
var l = by[seq[land - 1]];
text('last', true, land > got ? '+ ' + l.name + ', ' + money(l.price) : got && got === seq.length ? T.lastAll : got ? T.lastPicked : T.last0);
}
var act = {
toggle: function (k) { if (S.picked.indexOf(k) < 0) { S.add(k); } else { S.drop(k); } },
all: function () { cfg.things.forEach(function (t) { S.add(t.k); }); },
none: function () { S.picked = []; ui(); }
};
var ctx = {
cfg: cfg, cv: cv, taps: [], tag: tag, root: root, calm: calm, parts: parts, S: S, act: act, climb: climb,
mark: function (n, on) { html.classList.toggle('upw-loadup-' + n, on); },
label: function (k, x, y) {
if (!k) { if (tag.className !== 'sc-loadup__tag') { tag.className = 'sc-loadup__tag'; } return; }
var v = k + (S.picked.indexOf(k) >= 0);
if (tag.__v !== v) { tag.__v = v; tag.textContent = by[k].name; var s = document.createElement('span'); s.textContent = S.picked.indexOf(k) >= 0 ? T.back : money(by[k].price); tag.appendChild(s); }
tag.className = 'sc-loadup__tag is-on'; tag.style.transform = 'translate(' + x + 'px,' + y + 'px) translate(-50%,-100%)';
},
css: function (end, go) {
if (parts.end) { var a = (1 - ss(0.3, 0.55, end)).toFixed(3); if (cfg.paint.length && parts.end.__a !== a) { parts.end.__a = a; parts.end.style.setProperty('--loadup-words', a); } var b = (cfg.paint.length ? ss(0.72, 0.9, end) : 1).toFixed(3); if (parts.end.__b !== b) { parts.end.__b = b; parts.end.style.setProperty('--loadup-buttons', b); parts.end.classList.toggle('upw-loadup-wait', b < 0.02); } }
if (parts.drive) { var c = ss(0.07, 0.12, go).toFixed(3); if (parts.drive.__c !== c) { parts.drive.__c = c; parts.drive.style.setProperty('--loadup-words', c); } }
},
fail: plain
};
each('.sc-loadup__keys button', el, function (b) {
var k = b.getAttribute('data-k');
b.addEventListener('click', function () { act.toggle(k); });
b.addEventListener('focus', function () { if (ctx.hover && b.matches(':focus-visible')) { ctx.hover(k); } });
b.addEventListener('blur', function () { if (ctx.hover) { ctx.hover(null); } });
});
document.addEventListener('click', function (e) {
var a = e.target.closest ? e.target.closest('a[href$="#load-all"],a[href$="#load-none"]') : null;
if (!a || editing) { return; }
e.preventDefault(); act[/#load-all$/.test(a.getAttribute('href')) ? 'all' : 'none']();
});
ui();
el.upwLoadUp = { state: S, act: act, sum: function () { return sum(S.picked); } };
function plain(e) {
if (e) { window.console && console.warn('Load-up Scene: showing the still picture.', e); }
html.classList.remove('upw-loadup-on', 'upw-loadup-live', 'upw-loadup-ready', 'upw-loadup-end');
Object.keys(parts).forEach(function (k) { if (parts[k]) { parts[k].classList.remove('upw-loadup-part', 'upw-loadup-wait'); parts[k].style.removeProperty('--loadup-words'); parts[k].style.removeProperty('--loadup-buttons'); } });
act.toggle = function (k) { if (S.picked.indexOf(k) < 0) { S.add(k); } else { S.drop(k); } };
act.all = function () { cfg.things.forEach(function (t) { S.add(t.k); }); };
act.none = function () { S.picked = []; ui(); };
climb(cfg.things.map(function (t) { return t.k; }), cfg.things.length, 0); text('last', true, T.lastAll);
}
if (editing || !html.classList.contains('upw-loadup-on')) { plain(); return; }
climb(cfg.things.map(function (t) { return t.k; }), 0, 0);
Object.keys(parts).forEach(function (k) {
var p = parts[k]; if (!p) { return; }
p.classList.add('upw-loadup-part');
for (var n = p.parentNode; n && n !== root && n !== document.body; n = n.parentNode) { n.classList.add('upw-loadup-through'); }
});
var h = (parts.grab || root).querySelector('h1,h2') || root.querySelector('h1,h2,h3') || document.body, st = getComputedStyle(h);
ctx.font = { family: st.fontFamily, weight: st.fontWeight };
var page = new Promise(function (r) { if (document.readyState === 'complete') { r(); } else { window.addEventListener('load', function () { setTimeout(r); }); } });
if (cfg.start === 'action') {
if (parts.drive) { parts.drive.style.setProperty('--loadup-words', 0); }
page = Promise.all([page, new Promise(function (r) {
var on = ['pointermove', 'pointerdown', 'touchstart', 'wheel', 'scroll', 'keydown'], o = { passive: true, capture: true };
function go() { on.forEach(function (n) { window.removeEventListener(n, go, o); }); cv.style.cursor = 'progress'; r(); }
if (window.scrollY > 0) { go(); } else { on.forEach(function (n) { window.addEventListener(n, go, o); }); }
})]);
cv.addEventListener('click', function tap(e) {
if (el.upwLoadUp.scene && el.upwLoadUp.scene.isDrawn()) { cv.removeEventListener('click', tap); return; }
if (window.scrollY < window.innerHeight * 0.4) { var b = cv.getBoundingClientRect(); ctx.taps.push([(e.clientX - b.left) / b.width, (e.clientY - b.top) / b.height]); }
});
}
var loaded = page.then(function () { return import( cfg.app); }).then(function (m) { return m.start(ctx); }).then(function (s) {
el.upwLoadUp.scene = s; ctx.scene = s; return s;
});
var begin = function () { loaded.then(function (s) { s.run(); (function live() { if (s.isDrawn()) { cv.style.cursor = ''; html.classList.add('upw-loadup-live'); } else { requestAnimationFrame(live); } })(); }).catch(plain); };
if (cfg.opening && window.upwArrival) { window.upwArrival.join(loaded.catch(function () {})); window.upwArrival.go(begin); } else { begin(); }
}
function run() { each('.sc-loadup[data-load-up]', document, setup); }
if (document.readyState !== 'loading') { run(); } else { document.addEventListener('DOMContentLoaded', run); }
if (editing && window.MutationObserver) {
var t; new MutationObserver(function () { clearTimeout(t); t = setTimeout(run, 60); }).observe(document.documentElement, { childList: true, subtree: true });
}
window.fwShortcodeInit = window.fwShortcodeInit || [];
window.fwShortcodeInit.push(function () { run(); });
})();
;
(function () {
'use strict';
if (typeof document === 'undefined') { return; }
var REDUCED = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
function initOne(el) {
if (el.__bacReady) { return; }
el.__bacReady = true;
var view = (el.ownerDocument && el.ownerDocument.defaultView) || window;
var media = el.querySelector('.fw-bac__media') || el;
var vertical = el.getAttribute('data-orientation') === 'vertical';
var mode = el.getAttribute('data-interaction') || 'drag';
var start = parseFloat(el.getAttribute('data-start'));
if (isNaN(start)) { start = 50; }
var asBg = el.getAttribute('data-bg') === '1';
var surface = (asBg && window.scBgFill) ? (window.scBgFill(el) || media) : media;
var interacted = false;
function setPos(p) {
p = clamp(p, 0, 100);
el.style.setProperty('--bac-pos', p + '%');
el.setAttribute('aria-valuenow', Math.round(p));
return p;
}
function posFromPoint(clientX, clientY) {
var r = media.getBoundingClientRect();
if (vertical) {
return r.height ? (clientY - r.top) / r.height * 100 : 50;
}
return r.width ? (clientX - r.left) / r.width * 100 : 50;
}
function moveFromEvent(e) {
var x = e.clientX, y = e.clientY;
if ((x == null || x === undefined) && e.touches && e.touches[0]) {
x = e.touches[0].clientX; y = e.touches[0].clientY;
}
if (x == null) { return; }
setPos(posFromPoint(x, y));
}
function markInteracted() { interacted = true; }
setPos(start);
if (mode === 'toggle') {
var toggle = function () { el.classList.toggle('is-after'); markInteracted(); };
surface.addEventListener('click', toggle);
el.addEventListener('keydown', function (e) {
if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') { e.preventDefault(); toggle(); }
});
} else if (mode === 'hover') {
surface.addEventListener('pointermove', function (e) { markInteracted(); moveFromEvent(e); });
surface.addEventListener('pointerdown', function (e) { markInteracted(); moveFromEvent(e); });
surface.addEventListener('touchmove', function (e) { markInteracted(); moveFromEvent(e); }, { passive: true });
} else {
var dragging = false;
surface.addEventListener('pointerdown', function (e) {
dragging = true;
markInteracted();
el.classList.add('is-dragging');
if (surface.setPointerCapture && e.pointerId != null) {
try { surface.setPointerCapture(e.pointerId); } catch (err) {}
}
moveFromEvent(e);
e.preventDefault();
});
view.addEventListener('pointermove', function (e) { if (dragging) { moveFromEvent(e); } });
view.addEventListener('pointerup', function () {
if (!dragging) { return; }
dragging = false;
el.classList.remove('is-dragging');
});
if (!('PointerEvent' in view)) {
surface.addEventListener('touchstart', function (e) { dragging = true; markInteracted(); el.classList.add('is-dragging'); moveFromEvent(e); }, { passive: true });
view.addEventListener('touchmove', function (e) { if (dragging) { moveFromEvent(e); } }, { passive: true });
view.addEventListener('touchend', function () { dragging = false; el.classList.remove('is-dragging'); });
}
}
if (mode !== 'toggle') {
el.addEventListener('keydown', function (e) {
var cur = parseFloat(el.getAttribute('aria-valuenow'));
if (isNaN(cur)) { cur = start; }
var step = e.shiftKey ? 10 : 2;
var handled = true;
switch (e.key) {
case 'ArrowLeft': case 'ArrowDown': markInteracted(); setPos(cur - step); break;
case 'ArrowRight': case 'ArrowUp': markInteracted(); setPos(cur + step); break;
case 'Home': markInteracted(); setPos(0); break;
case 'End': markInteracted(); setPos(100); break;
default: handled = false;
}
if (handled) { e.preventDefault(); }
});
}
if (el.getAttribute('data-auto') === '1' && mode !== 'toggle' && !REDUCED) {
var played = false;
var play = function () {
if (played || interacted) { return; }
played = true;
var steps = [
{ to: clamp(start + 38, 8, 92), dur: 520 },
{ to: clamp(start - 38, 8, 92), dur: 700 },
{ to: start, dur: 620 }
];
var i = 0;
function run() {
if (interacted || i >= steps.length) { return; }
var from = parseFloat(el.getAttribute('aria-valuenow')) || start;
var s = steps[i++];
var t0 = null;
function frame(ts) {
if (interacted) { return; }
if (t0 === null) { t0 = ts; }
var k = clamp((ts - t0) / s.dur, 0, 1);
var e2 = 1 - Math.pow(1 - k, 3);
setPos(from + (s.to - from) * e2);
if (k < 1) { requestAnimationFrame(frame); }
else { run(); }
}
requestAnimationFrame(frame);
}
run();
};
if ('IntersectionObserver' in window) {
var io = new IntersectionObserver(function (entries) {
entries.forEach(function (en) {
if (en.isIntersecting) { play(); io.disconnect(); }
});
}, { threshold: 0.4 });
io.observe(el);
} else {
play();
}
}
}
function initSpot(el) {
if (el.__bacReady) { return; }
el.__bacReady = true;
var media = el.querySelector('.fw-bac__media') || el;
var asBg = el.getAttribute('data-bg') === '1';
var smooth = el.getAttribute('data-smooth') === '1' && !REDUCED;
var idle = el.getAttribute('data-idle') === '1';
var host = (asBg && window.scBgFill) ? (window.scBgFill(el) || media) : media;
var tx = null, ty = null, cx = null, cy = null, raf = null, armed = false;
function rect() { return media.getBoundingClientRect(); }
function apply(x, y) {
el.style.setProperty('--sr-x', x + 'px');
el.style.setProperty('--sr-y', y + 'px');
}
function centre() { var r = rect(); return [ r.width / 2, r.height / 2 ]; }
function frame() {
raf = null;
if (tx == null) { return; }
cx += (tx - cx) * 0.18;
cy += (ty - cy) * 0.18;
apply(cx, cy);
if (Math.abs(tx - cx) > 0.4 || Math.abs(ty - cy) > 0.4) {
raf = requestAnimationFrame(frame);
} else {
apply(tx, ty);
}
}
function moveTo(x, y) {
tx = x; ty = y;
if (cx == null) { cx = x; cy = y; }
if (smooth) { if (!raf) { raf = requestAnimationFrame(frame); } }
else { cx = x; cy = y; apply(x, y); }
}
function fromEvent(e) {
var px = e.clientX, py = e.clientY;
if ((px == null) && e.touches && e.touches[0]) { px = e.touches[0].clientX; py = e.touches[0].clientY; }
if (px == null) { return; }
var r = rect();
moveTo(px - r.left, py - r.top);
}
function armOn() { if (!armed) { armed = true; el.classList.remove('is-away'); } }
function armOff() {
armed = false;
if (idle) { var c = centre(); moveTo(c[0], c[1]); }
else { el.classList.add('is-away'); }
}
var c0 = centre();
cx = c0[0]; cy = c0[1];
if (idle) { apply(cx, cy); } else { el.classList.add('is-away'); }
host.addEventListener('pointerenter', armOn);
host.addEventListener('pointermove', function (e) { armOn(); fromEvent(e); });
host.addEventListener('pointerleave', armOff);
host.addEventListener('touchmove', function (e) { armOn(); fromEvent(e); }, { passive: true });
host.addEventListener('touchend', armOff);
}
function init(root) {
var scope = (root && typeof root.querySelectorAll === 'function') ? root : document;
var nodes = scope.querySelectorAll('[data-bac]');
Array.prototype.forEach.call(nodes, initOne);
var spots = scope.querySelectorAll('[data-bac-spot]');
Array.prototype.forEach.call(spots, initSpot);
}
if (document.readyState === 'loading') {
document.addEventListener('DOMContentLoaded', init);
} else {
init();
}
window.fwShortcodeInit = window.fwShortcodeInit || [];
window.fwShortcodeInit.push(init);
})();
;