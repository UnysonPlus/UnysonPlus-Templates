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
(function(){"use strict";var Ye="attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}",je=["precision highp float;","uniform sampler2D A,AM,B,BM,V;uniform vec2 res;uniform vec4 fit;uniform vec2 alp;uniform float clip,mixB,asp,under;","uniform vec3 sp[2],sb[2],edge;uniform vec4 bg0,nl0,bg[4],nl[4];uniform vec3 rip[4];","float hi(vec3 c){return max(c.r,max(c.g,c.b));}","float lo(vec3 c){return min(c.r,min(c.g,c.b));}","vec3 recol(vec3 c,vec3 s,vec3 t){"," float cr=hi(s)-lo(s);"," float a=clamp((hi(c)-lo(c))/max(cr,.02),0.,1.28);"," vec3 p=a*t+max(lo(c)-a*lo(s),0.);"," vec3 L=vec3(.299,.587,.114);float l=dot(c,L),ls=max(dot(s,L),.03),g=l/ls;"," vec3 q=t*min(g,1.2)+max(l-ls*1.2,0.);"," return mix(q,p,smoothstep(.10,.28,cr/max(hi(s),.05)));}","vec2 key(vec4 m,float al){return al>.5?vec2(0.,m.a):vec2(min(max(m.r-m.b,0.),1.-m.g),m.g);}","void main(){"," vec2 p=vec2(gl_FragCoord.x,res.y-gl_FragCoord.y),u=(p-fit.xy)/fit.zw,q=clamp(u,.001,.999);"," vec3 c=mix(texture2D(A,q).rgb,texture2D(B,q).rgb,mixB);"," vec2 k=mix(key(texture2D(AM,q),alp.x),key(texture2D(BM,q),alp.y),mixB);"," if(clip>0.){float y=clamp(q.y/3.,.0005,.3328);","  c=mix(c,texture2D(V,vec2(q.x,y)).rgb,clip);","  k=mix(k,vec2(texture2D(V,vec2(q.x,y+1./3.)).g,texture2D(V,vec2(q.x,y+2./3.)).g),clip);}"," vec4 b=bg0,n=nl0;vec2 r=vec2(1.,asp);"," for(int i=0;i<4;i++){float w=1.-smoothstep(rip[i].z-.16,rip[i].z,distance(u*r,rip[i].xy*r));b=mix(b,bg[i],w);n=mix(n,nl[i],w);}"," float K=smoothstep(.03,.97,k.x),N=min(smoothstep(.03,.97,k.y),1.-K);"," vec3 s1=mix(sp[0],sp[1],mixB),s2=mix(sb[0],sb[1],mixB);"," vec3 o=c*K+mix(c,recol(c,s2,b.rgb),b.a)*(1.-K-N)+mix(c,recol(c,s1,n.rgb),n.a)*N;"," float al=1.;"," if(under>.5){float f=smoothstep(.86,1.,u.y)*b.a;o=mix(o,recol(edge,s2,b.rgb),f);al=u.y>1.?b.a:1.;}"," gl_FragColor=vec4(o*al,al);}"].join(`
`);function $e(n){var e=n.createProgram();return[[n.VERTEX_SHADER,Ye],[n.FRAGMENT_SHADER,je]].forEach(function(u){var l=n.createShader(u[0]);n.shaderSource(l,u[1]),n.compileShader(l),n.attachShader(e,l)}),n.bindAttribLocation(e,0,"a"),n.linkProgram(e),e}function Qe(n,e){var u={};if(!n.getProgramParameter(e,n.LINK_STATUS))return!n.isContextLost()&&window.console&&console.warn("Shade Picker: "+n.getProgramInfoLog(e)),null;for(var l=0,o=n.getProgramParameter(e,n.ACTIVE_UNIFORMS);l<o;l++){var f=n.getActiveUniform(e,l).name;u[f.replace("[0]","")]=n.getUniformLocation(e,f)}return{p:e,u}}function O(n,e){if(!n)return null;var u=document.createElement("i");if(u.style.color=n,!u.style.color)return null;u.style.transition="none",e.appendChild(u);var l=getComputedStyle(u).color;e.removeChild(u);var o=/^rgba?\(\s*(\d+)[,\s]+(\d+)[,\s]+(\d+)/.exec(l);if(o)return[o[1]/255,o[2]/255,o[3]/255];var f=O.x||(O.x=document.createElement("canvas").getContext("2d",{willReadFrequently:!0}));f.clearRect(0,0,1,1),f.fillStyle=l,f.fillRect(0,0,1,1);var v=f.getImageData(0,0,1,1).data;return[v[0]/255,v[1]/255,v[2]/255]}function ke(n){return"rgb("+n.map(function(e){return Math.round(e*255)}).join(",")+")"}function ue(n){var e=n.map(function(u){return u<=.03928?u/12.92:Math.pow((u+.055)/1.055,2.4)});return .2126*e[0]+.7152*e[1]+.0722*e[2]}function Me(n,e){var u=ue(n),l=ue(e);return(Math.max(u,l)+.05)/(Math.min(u,l)+.05)}function Je(n,e){for(var u=ue(e)>.18?0:1,l=0;l<1;l+=.1){var o=n.map(function(f){return f+(u-f)*l});if(Me(o,e)>=4.5)return o}return[u,u,u]}function ce(n,e,u){return new Promise(function(l,o){var f=new Image;f.decoding="async",f.onload=function(){l(f)},f.onerror=o,e&&(f.sizes=u,f.srcset=e),f.src=n})}function Ze(n){return!window.createImageBitmap||!window.fetch?Promise.resolve(null):fetch(n.currentSrc||n.src).then(function(e){return e.ok?e.blob():null}).catch(function(){return null})}function et(n){var e=0;return(n.srcset||"").split(",").forEach(function(u){var l=u.trim().match(/^(\S+)\s+(\d+)w$/),o;l&&(o=document.createElement("a"),o.href=l[1],o.href===n.currentSrc&&(e=+l[2]))}),e||n.naturalWidth}function Ae(n){return n?Ze(n).then(function(e){return{img:n,blob:e,w:et(n)}}):Promise.resolve(null)}function tt(n){function e(l,o){var f={premultiplyAlpha:"none",colorSpaceConversion:"none"};return o&&(f.resizeWidth=o,f.resizeQuality="high"),createImageBitmap(l,f)}function u(l,o,f){return e(l,o).then(function(v){var h=new OffscreenCanvas(o,f).getContext("2d",{willReadFrequently:!0});return h.drawImage(v,0,0,o,f),v.close(),h.getImageData(0,0,o,f).data})}self.onmessage=function(l){var o=l.data;function f(h,w){self.postMessage({id:o.id,out:h},w||[])}function v(){f(null)}try{o.measure?Promise.all([u(o.blob,o.w,o.h),o.mask?u(o.mask,o.w,o.h):null]).then(function(h){f(n(h[0],h[1],o.w,o.h))}).catch(v):e(o.blob,o.w).then(function(h){f(h,[h])}).catch(v)}catch{v()}}}var A=null,le="",fe=!1,Y={},nt=0,se=0;function Le(n){var e=Y;A&&A.terminate(),A=null,Y={},n&&(fe=!0),Object.keys(e).forEach(function(u){e[u](null)})}function Pe(n){if(fe||!window.Worker||!window.Blob||!window.URL||!URL.createObjectURL)return Promise.resolve(null);try{A||(le=le||URL.createObjectURL(new Blob(["("+tt+")("+Ue+")"],{type:"text/javascript"})),A=new Worker(le),A.onmessage=function(e){var u=Y[e.data.id];delete Y[e.data.id],u&&u(e.data.out),clearTimeout(se),Object.keys(Y).length||(se=setTimeout(function(){Le(!1)},8e3))},A.onerror=function(e){e&&e.preventDefault&&e.preventDefault(),Le(!0)})}catch{return A=null,fe=!0,Promise.resolve(null)}return new Promise(function(e){n.id=++nt,Y[n.id]=e,clearTimeout(se),A.postMessage(n)})}function de(n,e){return n.blob?Pe({blob:n.blob,w:e}).then(function(u){if(u)return u;var l={premultiplyAlpha:"none",colorSpaceConversion:"none"};e&&(l.resizeWidth=e,l.resizeQuality="high");try{return createImageBitmap(n.blob,l).catch(function(){return null})}catch{return null}}):Promise.resolve(null)}function Se(n,e,u){var l=document.createElement("canvas");l.width=e,l.height=u;var o=l.getContext("2d",{willReadFrequently:!0});return o.drawImage(n,0,0,e,u),o.getImageData(0,0,e,u).data}function Ue(n,e,u,l){var o={alpha:0,edge:[0,0,0]},f=[],v=[],h=[],w,R=u*l;for(w=0;e&&w<R;w++)if(e[w*4+3]<128){o.alpha=1;break}for(w=0;w<R;w++){var S=w*4,J=0,U=0;e&&(U=o.alpha?e[S+3]:e[S+1],J=o.alpha?0:Math.min(Math.max(0,e[S]-e[S+2]),255-e[S+1])),U>230?f.push(w):U<12&&J<12&&(v.push(w),w>=R-u*4&&h.push(w))}function F(k,N,B){if(!k.length)return null;var _=new Float64Array(k.length),p,r,x=[0,0,0],j=0;for(p=0;p<k.length;p++)r=k[p]*4,_[p]=Math.round((.299*n[r]+.587*n[r+1]+.114*n[r+2])*256)*1048576+k[p];for(_.sort(),p=Math.floor(k.length*N);p<Math.max(1,Math.ceil(k.length*B))&&p<k.length;p++)r=_[p]%1048576*4,x[0]+=n[r],x[1]+=n[r+1],x[2]+=n[r+2],j++;return[x[0]/255/j,x[1]/255/j,x[2]/255/j]}return o.prod=F(f,.55,.9)||[.5,.5,.5],o.back=F(v,.5,.9)||[.5,.5,.5],o.edge=F(h,0,1)||o.back,o}function rt(n,e){var u=n.img,l=360,o=Math.min(2900,Math.max(1,Math.round(l*u.naturalHeight/u.naturalWidth)));function f(){return Promise.all([de(n,l),e?de(e,l):null]).then(function(v){var h=Se(v[0]||u,l,o),w=e?Se(v[1]||e.img,l,o):null;return v.forEach(function(R){R&&R.close&&R.close()}),Ue(h,w,l,o)})}return!n.blob||e&&!e.blob?f():Pe({measure:1,blob:n.blob,mask:e?e.blob:null,w:l,h:o}).then(function(v){return v||f()})}function Be(n){return Promise.all([Ae(n[0]),Ae(n[1])]).then(function(e){return{img:e[0],mask:e[1]}})}function at(n){if(n.shadeOn)return;n.shadeOn=!0;var e;try{e=JSON.parse(n.getAttribute("data-shade"))}catch{return}var u=function(m){return n.querySelector(m)},l=function(m){return[].slice.call(n.querySelectorAll(m))},o=u(".sc-shade__media"),f=u(".sc-shade__photo"),v=u(".sc-shade__spots"),h=u(".sc-shade__toggle"),w=u(".sc-shade__say"),R=l(".sc-shade__card"),S=l(".sc-shade__spot, .sc-shade__swatch"),J=l(".sc-shade__swatch"),U=window.upwReduceMotion?window.upwReduceMotion():matchMedia("(prefers-reduced-motion: reduce)").matches,F=matchMedia("(max-aspect-ratio: 1/1)"),k=matchMedia("(max-aspect-ratio: 8/5)"),N=[],B=!1;function _(){n.classList.remove("is-live","is-turning","is-second","is-tinted"),n.classList.add("is-plain"),B=!0,N.forEach(function(m){m()})}var p=u(".sc-shade__canvas"),r=null,x=null;if(!e.mask||!window.WebGLRenderingContext){_();return}var j=f.complete&&f.naturalWidth?Promise.resolve(f):new Promise(function(m,Q){f.addEventListener("load",function(){m(f)},{once:!0}),f.addEventListener("error",Q,{once:!0})}),Ce=Promise.all([j,ce(e.mask)]).then(Be);Ce.catch(function(){}),it();function it(){var m=null,Q=4096,Z=!1,De=!1,Ie=!1,q=null,me=[],L=e.shades.map(function(t){return{name:t.name,color:O(t.color,n),bg:O(t.bg,n),ink:O(t.ink,n)}});function Oe(t){return Me([1,1,1],t)>=4.5?[1,1,1]:[.08,.05,.06]}L.forEach(function(t){t.own=!!t.ink,!t.ink&&t.bg&&(t.ink=Oe(t.bg)),t.ink&&t.bg&&(t.on=Je(t.bg,t.ink))});function ot(){m=x.u,Q=Math.min(4096,r.getParameter(r.MAX_TEXTURE_SIZE)),r.useProgram(x.p),r.bindBuffer(r.ARRAY_BUFFER,r.createBuffer()),r.bufferData(r.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),r.STATIC_DRAW),r.enableVertexAttribArray(0),r.vertexAttribPointer(0,2,r.FLOAT,!1,0,0),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.NONE),["A","AM","B","BM","V"].forEach(function(t,a){r.activeTexture(r.TEXTURE0+a),r.bindTexture(r.TEXTURE_2D,r.createTexture()),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,new Uint8Array(4)),r.uniform1i(m[t],a)})}var W=1,X=1,C=1,y=[0,0,1,1],Fe=[0,0],D=e.start,G=L[D],b=[],z=!1,ee=!1,I=!1,te=0,ne=0,g=null,E=null,Ne=!1,ve=null,qe=[null,null],P={sp:[.5,.5,.5,.5,.5,.5],sb:[.5,.5,.5,.5,.5,.5],edge:[.5,.5,.5],alp:[0,0]};function We(t,a,i){var c=Math.min(a.w,i,Q),s=c<a.w*.9;return de(a,s?c:0).then(function(d){if(!d&&(d=a.img,c=Math.min(d.naturalWidth,i,Q),c<d.naturalWidth*.9)){d=document.createElement("canvas"),d.width=c,d.height=Math.round(c*a.img.naturalHeight/a.img.naturalWidth);var T=d.getContext("2d");T.imageSmoothingQuality="high",T.drawImage(a.img,0,0,d.width,d.height)}r.activeTexture(r.TEXTURE0+t),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,d),d.close&&d.close()})}function pe(){if(!x)return Promise.resolve([]);var t=Math.ceil(y[2]*C/256)*256,a=[];return qe.forEach(function(i,c){i&&t>Fe[c]&&(Fe[c]=t,a.push(We(c*2,i.img,t)),i.mask&&a.push(We(c*2+1,i.mask,t)))}),Promise.all(a)}function Xe(t,a){return rt(a.img,a.mask).then(function(i){var c=t*3;(O(e.src,n)||i.prod).forEach(function(s,d){P.sp[c+d]=s}),(O(e.srcBg,n)||i.back).forEach(function(s,d){P.sb[c+d]=s}),P.alp[t]=i.alpha,t||(P.edge=i.edge,J.forEach(function(s,d){L[d].color||s.style.setProperty("--c",ke(i.prod))})),qe[t]=a})}function Ge(){if(e.over){var t=n.getBoundingClientRect().top+window.pageYOffset;n.style.setProperty("--shade-top",(t>0&&t<window.innerHeight*.35?Math.round(t):0)+"px"),n.classList.contains("sc-shade--fill")&&n.style.setProperty("--shade-vw",document.documentElement.clientWidth+"px")}}function re(){var t=o.clientWidth,a=o.clientHeight;if(!(!t||!a)){W=t,X=a,C=Math.min(window.devicePixelRatio||1,2),x&&(p.width=Math.round(W*C),p.height=Math.round(X*C),r.viewport(0,0,p.width,p.height));var i,c,s;e.over&&F.matches?(i=W/e.pw,c=-i*(e.px-e.pw/2),s=0):(i=Math.max(W,X/e.ratio),c=-(i-W)*(e.over&&k.matches?e.fm:e.fx),s=-(i*e.ratio-X)*e.fy),y=[c,s,i,i*e.ratio],v&&["left","top","width","height"].forEach(function(d,T){v.style[d]=y[T]+"px"}),I?($(!1),ie(performance.now()),V(),pe().then(V)):Z&&$(!1)}}function $(t){var a=L[D];if(R.forEach(function(c,s){c.classList.toggle("is-on",s===D),c.classList.toggle("is-past",s<D)}),S.forEach(function(c){c.setAttribute("aria-pressed",String(+c.getAttribute("data-i")===D))}),e.over){var i=a.bg||a.own?a.ink:F.matches||!Z?null:Oe(P.sb.slice(0,3));n.classList.toggle("is-tinted",!!a.on),[["--shade-bg",a.bg],["--shade-ink",i],["--shade-on",a.on]].forEach(function(c){c[1]?n.style.setProperty(c[0],ke(c[1])):n.style.removeProperty(c[0])})}t&&(w.textContent=a.name)}function ge(t,a,i){if(t===D){i&&(w.textContent=L[t].name);return}if(D=t,$(i),e.field){var c=null;try{c=document.querySelector(e.field)}catch{}c&&(c.value=L[t].name,c.dispatchEvent(new Event("change",{bubbles:!0})))}n.dispatchEvent(new CustomEvent("upw:shade-change",{bubbles:!0,detail:{index:t,name:L[t].name}})),U||!I?(I||(U||(q={prev:q?q.prev:G,from:a}),oe()),G=L[t],b=[]):ze(t,a),V()}function ze(t,a){b.length===4&&(G=b.shift().s);var i=[(W/2-y[0])/y[2],Math.min(.6,(X/2-y[1])/y[3])];!z&&a&&a.classList.contains("sc-shade__spot")&&(i=[(parseFloat(a.style.left)+parseFloat(a.style.width)/2)/100,(parseFloat(a.style.top)+parseFloat(a.style.height)/2)/100]);var c=Math.sqrt(Math.pow(Math.max(i[0],1-i[0]),2)+Math.pow(Math.max(i[1],Math.max(1,(X-y[1])/y[3])-i[1])*e.ratio,2))+.18;b.push({s:L[t],at:i,far:c,t:performance.now(),k:0})}function ut(t){return t?[t[0],t[1],t[2],1]:null}function ae(t,a,i){return ut(t[a])||[i[0],i[1],i[2],0]}function ie(t){if(!I)return!1;var a=!1,i=null;for(b.forEach(function(Ke){Ke.k=Math.min(1,Math.max(0,(t-Ke.t)/e.speed))});b.length&&b[0].k>=1;)G=b.shift().s;if(b.length&&(a=!0),g){if(a=!0,g.clip)if(E.readyState>=2&&(r.activeTexture(r.TEXTURE4),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,E)),!g.end&&(E.currentTime>=g.b-.03||E.ended||t-g.t>(g.b-g.a)*1e3+2500)&&(E.pause(),g.end=t),g.end){var c=Math.min(1,(t-g.end)/220);te=g.to,ne=1-c,c>=1&&(i=g.done)}else ne=Math.min(1,Math.max(0,(E.currentTime-g.a)/.1));else{var s=Math.min(1,(t-g.t)/600);s=s*s*(3-2*s),te=g.to?s:1-s,s>=1&&(i=g.done)}i&&(g=null,ne=0)}var d=ae(G,"bg",[.5,.5,.5]),T=ae(G,"color",[.5,.5,.5]);b[0]&&(!d[3]&&b[0].s.bg&&(d=b[0].s.bg.concat(0)),!T[3]&&b[0].s.color&&(T=b[0].s.color.concat(0)));for(var H=[],xe=[],ye=[],Te=d,_e=T,Re=0;Re<4;Re++){var K=b[Re];K?(Te=ae(K.s,"bg",Te),_e=ae(K.s,"color",_e),H.push(K.at[0],K.at[1],(1-Math.pow(1-K.k,3))*K.far)):H.push(0,0,-1),xe.push.apply(xe,Te),ye.push.apply(ye,_e)}return r.uniform2f(m.res,p.width,p.height),r.uniform4f(m.fit,y[0]*C,y[1]*C,y[2]*C,y[3]*C),r.uniform1f(m.asp,e.ratio),r.uniform1f(m.under,e.over&&F.matches?1:0),r.uniform1f(m.mixB,te),r.uniform1f(m.clip,ne),r.uniform2fv(m.alp,P.alp),r.uniform3fv(m.sp,P.sp),r.uniform3fv(m.sb,P.sb),r.uniform3fv(m.edge,P.edge),r.uniform4fv(m.bg0,d),r.uniform4fv(m.nl0,T),r.uniform4fv(m.bg,xe),r.uniform4fv(m.nl,ye),r.uniform3fv(m.rip,H),r.drawArrays(r.TRIANGLES,0,3),i&&i(),a||!!g}var Ve=window.upwAnimRaf;function V(){I&&Ve.add(ie)}function He(){return ve||(ve=Promise.all([ce(e.image2,e.set2,f.sizes||"100vw"),e.mask2?ce(e.mask2):null]).then(Be).then(function(t){return Xe(1,t)}).then(pe)),ve}function we(){Ne||!e.clip||U||(Ne=!0,fetch(e.clip).then(function(t){if(!t.ok)throw 0;return t.blob()}).then(function(t){var a=document.createElement("video");a.muted=!0,a.playsInline=!0,a.preload="auto",a.onloadeddata=function(){E=a},a.src=URL.createObjectURL(t),a.load()}).catch(function(){}))}function ct(t,a){z=!!t,ee=!1,n.classList.toggle("is-second",z),n.classList.remove("is-turning"),h.textContent=h.getAttribute(z?"data-back":"data-go"),a&&h.focus({preventScroll:!0})}function be(t){if(!(ee||z===!!t)){if(!I){me.push(function(){be(t)}),oe();return}ee=!0;var a=n.contains(document.activeElement);He().then(function(){var i=function(){ct(t,a)};if(U){te=t,i(),V();return}n.classList.add("is-turning");var c=function(){g={to:t,t:performance.now(),done:i},V()},s=t?0:e.back;if(!E||!t&&!e.back){c();return}var d=t&&(e.clipTo||e.back)||E.duration,T=!1,H=function(){T||(T=!0,E.onseeked=null,E.play().then(function(){g={clip:!0,to:t,a:s,b:d,t:performance.now(),done:i},V()},c))};Math.abs(E.currentTime-s)<.005?H():(E.onseeked=H,setTimeout(H,800),E.currentTime=s)},function(){ee=!1,h.hidden=!0})}}function M(t,a,i,c){t.addEventListener(a,i,c),N.push(function(){t.removeEventListener(a,i,c)})}S.forEach(function(t){var a=+t.getAttribute("data-i");M(t,"pointerenter",function(i){i.pointerType==="mouse"&&ge(a,t,!1)}),M(t,"focus",function(){ge(a,t,!0)}),M(t,"click",function(){ge(a,t,!0)})}),h&&(M(h,"click",function(){be(z?0:1)}),M(n,"pointerenter",we),M(n,"focusin",we),M(n,"touchstart",we,{passive:!0}),M(n,"keydown",function(t){t.key==="Escape"&&z&&be(0)})),p.addEventListener("webglcontextlost",function(){I=!1,Ve.remove(ie),_()});var Ee=u(".is-on .sc-shade__name");if(Ee){var lt=getComputedStyle(Ee);R.forEach(function(t){var a=t.querySelector(".sc-shade__name");["fontFamily","fontWeight","fontStyle","letterSpacing","textTransform"].forEach(function(i){a!==Ee&&(a.style[i]=lt[i])})})}function oe(){if(!(De||B)){if(!Z){Ie=!0;return}De=!0;try{r=p.getContext("webgl",{antialias:!1,alpha:!0,premultipliedAlpha:!0})}catch{}if(!r){_();return}var t=$e(r),a=r.getExtension("KHR_parallel_shader_compile"),i=function(){if(!B){if(x=Qe(r,t),!x){_();return}ot(),re(),pe().then(function(){if(!B){I=!0,$(!1),q&&(G=q.prev,ze(D,q.from)),q=null,ie(performance.now()),n.classList.add("is-live"),V();var c=me;me=[],c.forEach(function(s){s()})}}).catch(function(){_()})}};if(!a){r.flush(),setTimeout(i,0);return}(function c(){if(B||r.isContextLost()){_();return}r.getProgramParameter(t,a.COMPLETION_STATUS_KHR)?i():requestAnimationFrame(c)})()}}function ft(){var t=["pointermove","pointerdown","touchstart","keydown","wheel","scroll"],a={passive:!0,capture:!0},i=function(){t.forEach(function(s){window.removeEventListener(s,c,a)})},c=function(){i(),oe()};t.forEach(function(s){window.addEventListener(s,c,a)}),N.push(i)}$(!1),Ce.then(function(t){return Xe(0,t)}).then(function(){if(!B){if(Z=!0,Ge(),M(window,"resize",Ge),re(),$(!1),v&&(v.hidden=!1),h){h.hidden=!1;var t=function(i){i&&He().catch(function(){h.hidden=!0})};window.upwInView?N.push(window.upwInView(n,t,{once:!0})):t(!0)}if(window.ResizeObserver){var a=new ResizeObserver(function(){(o.clientWidth!==W||o.clientHeight!==X)&&re()});a.observe(o),N.push(function(){a.disconnect()})}else M(window,"resize",re);Ie?oe():ft()}}).catch(function(t){window.console&&console.warn("Shade Picker: the photo or its mask could not be used.",t),_()})}}function he(n){[].forEach.call((n||document).querySelectorAll(".sc-shade[data-shade]"),at)}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",function(){he()}):he(),window.upwShadePicker=he})();
;