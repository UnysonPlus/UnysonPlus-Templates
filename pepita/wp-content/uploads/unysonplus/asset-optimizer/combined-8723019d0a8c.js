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
(function(){"use strict";var ke="http://www.w3.org/2000/svg",U;function Ee(){var c=window.fwShop||{};return U||(U=fetch(c.ajax+"?action=fw_shop_nonce",{credentials:"same-origin"}).then(function(a){return a.json()}).then(function(a){return a&&a.nonce||""}).catch(function(){return""})),U}function Ce(c,a){var f=window.fwShop||{};return Ee().then(function(h){var d={"Content-Type":"application/json"};return h&&(d["X-WP-Nonce"]=h),fetch(f.api+c,{method:"POST",headers:d,body:JSON.stringify(a),credentials:"same-origin"})}).then(function(h){return h.json().catch(function(){return{}})})}function P(){return window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches}function y(c){return String(c).replace(/[&<>"]/g,function(a){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[a]})}function B(c){var a=[].slice.call(arguments,1),f=0;return String(c||"").replace(/%(\d)\$[sd]|%[sd]/g,function(h,d){return d?a[d-1]:a[f++]})}function ie(c,a,f){c.dispatchEvent(new CustomEvent(a,{bubbles:!0,detail:f}))}function re(c){var a=c*9301+49297;return function(){return a=(a*9301+49297)%233280,a/233280}}function Y(c){for(var a=7,f=0;f<c.length;f++)a=(a*31+c.charCodeAt(f))%1e5;return a}function S(c,a,f){var h=document.createElementNS(ke,c);for(var d in a)Object.prototype.hasOwnProperty.call(a,d)&&h.setAttribute(d,a[d]);return f&&f.appendChild(h),h}function qe(c,a,f,h){var d=22,q=[],x="",p;for(p=0;p<d;p++){var b=p/d*Math.PI*2,I=1+(h()-.5)*.22+Math.sin(b*3+h()*6)*.06,L=Math.cos(b)*c*I,F=Math.sin(b)*a*I;q.push([L*Math.cos(f)-F*Math.sin(f),L*Math.sin(f)+F*Math.cos(f)])}for(p=0;p<d;p++){var w=q[p],k=q[(p+1)%d],_=[(w[0]+k[0])/2,(w[1]+k[1])/2];x+=(p?" Q":"M"+((q[d-1][0]+w[0])/2).toFixed(1)+" "+((q[d-1][1]+w[1])/2).toFixed(1)+" Q")+w[0].toFixed(1)+" "+w[1].toFixed(1)+" "+_[0].toFixed(1)+" "+_[1].toFixed(1)}return x+"Z"}var ae=[[-19,-10,23],[20,14,20],[-10,27,17],[11,-29,16],[33,-9,15],[-35,12,15]],oe=0;function Ae(c){if(c.fwShopPb)return;var a;try{a=JSON.parse(c.querySelector(".fw-shop-pb__data").textContent)}catch{return}if(!a||!a.variant||!a.groups||!a.groups.length)return;c.fwShopPb=!0;var f=a.text,h=a.money,d=a.slots,q=a.heap*2,x="pb"+ ++oe;function p(e){var t=Math.abs(e).toFixed(h.d).split(".");return(e<0?"-":"")+h.s+t[0].replace(/\B(?=(\d{3})+(?!\d))/g,h.t)+(h.d?h.p+t[1]:"")}var b=a.groups,I={},L=null,F=null;b.forEach(function(e,t){e.i=t,e.role==="fill"&&(L=e),e.role==="middle"&&(F=e),e.choices.forEach(function(n){n.g=e,I[e.key+":"+n.key]=n})});var w=function(e){return e.g.key+":"+e.key},k=Math.min(q,2*Math.PI*62/d*1.08),_=c.querySelector(".fw-shop-pb__bowl"),se=c.querySelector(".fw-shop-pb__in"),E=c.querySelector(".fw-shop-pb__lid"),O=c.querySelector(".fw-shop-pb__panel");se.insertAdjacentHTML("afterbegin",'<svg class="fw-shop-pb__svg" viewBox="-100 -100 200 200" aria-hidden="true"><defs><clipPath id="'+x+'-in"><circle r="100"/></clipPath><filter id="'+x+'-soft" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="1.4"/></filter><filter id="'+x+'-lift" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="1.2" stdDeviation="1.4" flood-color="#3a2410" flood-opacity=".28"/></filter></defs><g clip-path="url(#'+x+'-in)"><g class="fw-shop-pb__l-fill"></g><g class="fw-shop-pb__l-rim"></g><g class="fw-shop-pb__l-mid"></g></g></svg>');var Te=b.map(function(e,t){return'<button type="button" role="tab" class="fw-shop-pb__step" data-step="'+t+'" aria-selected="false"><i>'+(t+1)+"</i>"+y(e.name)+"</button>"}).join("");O.innerHTML='<div class="fw-shop-pb__steps" role="tablist" aria-label="'+y(f.steps)+'" style="--n:'+b.length+'">'+Te+'</div><p class="fw-shop-pb__hint" aria-live="polite"></p><div class="fw-shop-pb__tray" role="tabpanel"></div><div class="fw-shop-pb__actions"><button class="fw-shop-pb__undo" type="button" disabled><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4 4 9l5 5M4 9h10a6 6 0 0 1 0 12h-3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'+y(f.undo)+'</button><button class="fw-shop-pb__add" type="button" disabled><span>'+y(f.button)+'</span> <b class="fw-shop-pb__price">'+p(a.price)+"</b></button></div>",c.classList.add("is-live"),E&&(E.hidden=!1);var N=document.createElement("p");N.className="fw-shop-pb-toast",N.setAttribute("role","status"),document.body.appendChild(N);function G(e,t){N.textContent=e,N.classList.add("is-on"),clearTimeout(G.t),G.t=setTimeout(function(){N.classList.remove("is-on")},t||2600)}var A=se.querySelector("svg"),le=A.querySelector("defs"),J=A.querySelector(".fw-shop-pb__l-fill"),fe=A.querySelector(".fw-shop-pb__l-rim"),ce=A.querySelector(".fw-shop-pb__l-mid"),j={};function ue(e,t){var n=re(Y(t)+e*17),r=e*Math.PI*2/d-Math.PI/2,i=60+n()*6;return{x:Math.cos(r)*i,y:Math.sin(r)*i,deg:e*360/d}}function de(e){if(F&&F.max===1)return{x:0,y:0,r:26};var t=ae[e%ae.length];return{x:t[0],y:t[1],r:t[2]}}function he(e,t,n,r){var i=x+"-m"+ ++oe,o=re(r),s=S("mask",{id:i,maskUnits:"userSpaceOnUse",x:-60,y:-60,width:120,height:120},le);S("path",{d:qe(n,n*.9,o()*3,o),fill:"#fff",filter:"url(#"+x+"-soft)"},s),S("image",{href:t.img,x:-n*1.4,y:-n*1.4,width:n*2.8,height:n*2.8,preserveAspectRatio:"xMidYMid slice",mask:"url(#"+i+")"},e)}function Q(e,t,n){!P()&&e.animate&&e.animate(t,{duration:n,easing:"cubic-bezier(.3,.7,.3,1)"})}var m={fill:function(e,t){var n=[].slice.call(J.children);if(e){var r=S("g",{class:"fw-shop-pb__piece"},J);S("image",{href:e.big||e.img,x:-104,y:-104,width:208,height:208,preserveAspectRatio:"xMidYMid slice"},r),t&&Q(r,[{transform:"scale(.55)",opacity:0},{transform:"scale(1.06)",opacity:1,offset:.65},{transform:"scale(.98)",offset:.82},{transform:"scale(1)"}],650)}n.forEach(function(i){t&&!P()&&i.animate?i.animate([{opacity:1},{opacity:0}],{duration:400,delay:250,fill:"forwards"}).finished.then(function(){i.remove()}):i.remove()}),_.classList.toggle("has-fill",!!e)},rim:function(e,t,n){if(!(t>=d)){var r=ue(t,w(e)),i=S("g",{transform:"translate("+r.x.toFixed(1)+" "+r.y.toFixed(1)+")"},fe),o=S("g",{class:"fw-shop-pb__piece",filter:"url(#"+x+"-lift)"},i);if(e.heap){var s=(r.deg+90+Y(e.key)%50-25).toFixed(0);S("image",{href:e.heap,x:-k/2,y:-k/2,width:k,height:k,transform:"rotate("+s+")"},o)}else he(o,e,k*.42,Y(w(e))+t);j[w(e)]=i,n&&Q(o,[{transform:"translate(0,-14px) scale(1.22)",opacity:0},{transform:"translate(0,0) scale(.92,.9)",opacity:1,offset:.55},{transform:"scale(1.03,1.04)",offset:.78},{transform:"none"}],560)}},middle:function(e,t,n){var r=de(t),i=S("g",{transform:"translate("+r.x+" "+r.y+")"},ce),o=S("g",{class:"fw-shop-pb__piece",filter:"url(#"+x+"-lift)"},i);he(o,e,r.r*q/72,Y(w(e))+t),j[w(e)]=i,n&&Q(o,[{transform:"scale(.2)",opacity:0},{transform:"scale(1.12,1.04)",opacity:1,offset:.6},{transform:"scale(.97,1.02)",offset:.8},{transform:"none"}],600)},remove:function(e,t){var n=j[w(e)];if(n){delete j[w(e)];var r=function(){[].forEach.call(n.querySelectorAll("[mask]"),function(o){var s=A.getElementById(o.getAttribute("mask").slice(5,-1));s&&s.remove()}),n.remove()},i=n.firstElementChild||n;t&&!P()&&i.animate?i.animate([{opacity:1,transform:"none"},{opacity:0,transform:"translate(0,-10px) scale(1.15)"}],{duration:320,easing:"ease-in",fill:"forwards"}).finished.then(r):r()}},clear:function(){[].forEach.call(le.querySelectorAll("mask"),function(e){e.remove()}),J.textContent="",fe.textContent="",ce.textContent="",j={},_.classList.remove("has-fill")},toScreen:function(e,t){var n=A.getScreenCTM(),r=A.createSVGPoint();r.x=e,r.y=t;var i=r.matrixTransform(n);return{x:i.x,y:i.y}},scale:function(){return A.getScreenCTM().a}},C=O.querySelector(".fw-shop-pb__tray"),V=O.querySelector(".fw-shop-pb__hint"),Z=[].slice.call(O.querySelectorAll(".fw-shop-pb__step")),pe=O.querySelector(".fw-shop-pb__undo"),z=O.querySelector(".fw-shop-pb__add"),H=O.querySelector(".fw-shop-pb__price"),l;function ve(){l={step:0,fill:null,slots:[],mid:[],history:[],busy:!1};for(var e=0;e<Math.max(d,a.rim||0);e++)l.slots.push(null)}ve();function R(e){return e.role==="fill"?l.fill?[l.fill]:[]:e.role==="middle"?l.mid.slice():l.slots.filter(function(t){return t&&t.g===e})}function Oe(e){var t=R(e).map(function(n){return n.price}).sort(function(n,r){return r-n});return t.slice(e.free||0).reduce(function(n,r){return n+r},0)}function me(){return a.price+b.reduce(function(e,t){return e+Oe(t)},0)}function ge(e){return b.filter(function(t){return t!==e&&R(t).length<t.min})[0]}function ye(){return!a.out&&!ge(null)}function be(e){return L&&e!==L&&!l.fill}function $(){E&&E.classList.add("is-off")}function Pe(){E&&E.classList.remove("is-off")}E&&E.addEventListener("click",$);function D(e,t){l.step=e;var n=b[e];if(Z.forEach(function(i,o){var s=o===e;i.classList.toggle("is-on",s),i.setAttribute("aria-selected",s?"true":"false")}),C.textContent="",n.choices.forEach(function(i,o){var s=document.createElement("button");s.type="button",s.className="fw-shop-pb__dish"+(i.out?" is-out":""),s.setAttribute("data-key",w(i)),s.style.setProperty("--i",o),i.out&&(s.disabled=!0),s.innerHTML='<span class="fw-shop-pb__pot">'+(i.img?'<img src="'+y(i.img)+'" alt="" width="200" height="200" draggable="false" loading="lazy">':"")+'</span><span class="fw-shop-pb__name">'+y(i.label)+'</span><span class="fw-shop-pb__cost">'+(i.out?y(f.soldout):i.price?"+"+p(i.price):y(f.included))+"</span>",C.appendChild(s)}),T(),t){var r=C.querySelector(".fw-shop-pb__dish:not(:disabled)");r&&r.focus({preventScroll:!0})}}Z.forEach(function(e,t){e.addEventListener("click",function(){D(t)})});function T(){var e=b[l.step],t=R(e),n=e.max===1;[].forEach.call(C.querySelectorAll(".fw-shop-pb__dish"),function(v){var g=I[v.getAttribute("data-key")],M=t.indexOf(g)>-1;v.classList.toggle("is-in",M),v.classList.toggle("is-full",!n&&!M&&t.length>=e.max),v.setAttribute("aria-pressed",M?"true":"false"),v.setAttribute("aria-label",M?B(f.inside,g.label):g.label+(g.price?", +"+p(g.price):""))});var r=e.max-t.length,i;be(e)?i=y(B(f.first,L.name.toLowerCase())):t.length&&!n?i=y(r?B(f.chosen,t.length,r):f.most):i=y(e.rule);var o=(!L||l.fill)&&ge(e);o&&(i+=' <span class="fw-shop-pb__need">'+y(B(f.need,o.name.toLowerCase()))+"</span>"),V.innerHTML=i,Z.forEach(function(v,g){v.classList.toggle("is-done",R(b[g]).length>0)}),pe.disabled=!l.history.length||l.busy,z.disabled=!ye()||l.busy;var s=p(me());H.textContent!==s&&(H.textContent=s,H.classList.remove("is-tick"),H.offsetWidth,H.classList.add("is-tick"))}function K(e,t,n,r){var i=e&&e.querySelector("img");if(P()||!i)return r();var o=i.getBoundingClientRect(),s=i.cloneNode();s.className="fw-shop-pb-fly",s.removeAttribute("loading"),s.style.left=o.left+"px",s.style.top=o.top+"px",s.style.width=o.width+"px",s.style.height=o.height+"px",document.body.appendChild(s);var v=t.x-(o.left+o.width/2),g=t.y-(o.top+o.height/2),M=n/o.width;s.animate([{transform:"translate(0,0) scale(1) rotate(0)"},{transform:"translate("+v*.5+"px,"+(g*.5-90)+"px) scale("+(1+M)/2*1.1+") rotate(-20deg)",offset:.5},{transform:"translate("+v+"px,"+g+"px) scale("+M+") rotate(-35deg)",opacity:.2}],{duration:520,easing:"cubic-bezier(.45,0,.3,1)"}).finished.then(function(){s.remove(),r()})}function X(){ie(c,"fw-shop-builder-change",{picks:xe(),ready:ye()})}function ee(e,t,n){var r=I[e],i=r.g,o=R(i),s=n?null:t;if(!(r.out||l.busy)){if(be(i)){D(L.i,!0),V.innerHTML=y(B(f.first,L.name.toLowerCase()));return}if($(),o.indexOf(r)>-1&&i.max!==1)return te(r,!0);if(i.role==="fill"){if(l.fill===r)return;var v=!l.fill;l.history.push({kind:"fill",prev:l.fill}),l.fill=r,K(s,m.toScreen(0,0),m.scale()*120,function(){m.fill(r,!0),v&&a.next&&b[i.i+1]?D(i.i+1):T()}),T(),X();return}if(i.max===1&&o.length)te(o[0],!0);else if(o.length>=i.max){V.innerHTML=y(f.most);return}var g=a.next&&i.i===0&&o.length+1>=i.max&&b[1];if(l.history.push({kind:"add",c:r}),i.role==="middle"){l.mid.push(r);var M=l.mid.length-1,Le=de(M);K(s,m.toScreen(Le.x,Le.y),m.scale()*36,function(){m.middle(r,M,!0)})}else{var ne=l.slots.indexOf(null);l.slots[ne]=r;var Me=ue(ne%d,e);K(s,m.toScreen(Me.x,Me.y),m.scale()*k*.75,function(){m.rim(r,ne,!0)})}g?D(1):T(),X()}}function te(e,t){if(e.g.role==="middle"){var n=l.mid.indexOf(e);l.mid.splice(n,1),l.mid.slice(n).forEach(function(r,i){m.remove(r,!1),m.middle(r,n+i,!1)})}else l.slots[l.slots.indexOf(e)]=null;t&&l.history.push({kind:"remove",c:e}),m.remove(e,!0),T(),X()}function Be(e){if(e.g.role==="middle")l.mid.push(e),m.middle(e,l.mid.length-1,!0);else{var t=l.slots.indexOf(null);l.slots[t]=e,m.rim(e,t,!0)}}pe.addEventListener("click",function(){var e=l.history.pop();e&&(e.kind==="fill"?(l.fill=e.prev,m.fill(e.prev,!0)):e.kind==="add"?te(e.c,!1):Be(e.c),T(),X())});var u=null;C.addEventListener("pointerdown",function(e){var t=e.target.closest(".fw-shop-pb__dish");!t||t.disabled||t.classList.contains("is-full")||e.button||(u={d:t,x:e.clientX,y:e.clientY,on:!1,ghost:null,over:!1})}),C.addEventListener("pointermove",function(e){if(u){var t=e.clientX-u.x,n=e.clientY-u.y;if(!u.on&&Math.hypot(t,n)>8){if(e.pointerType==="touch"&&Math.abs(t)>Math.abs(n)*1.2){u=null;return}var r=u.d.querySelector("img");if(!r){u=null;return}u.on=!0;try{u.d.setPointerCapture(e.pointerId)}catch{}var i=r.getBoundingClientRect();u.ghost=r.cloneNode(),u.ghost.className="fw-shop-pb-fly is-held",u.ghost.style.left=i.left+"px",u.ghost.style.top=i.top+"px",u.ghost.style.width=i.width+"px",u.ghost.style.height=i.height+"px",document.body.appendChild(u.ghost),u.d.classList.add("is-dragging")}if(u.on){u.ghost.style.translate=t+"px "+n+"px";var o=_.getBoundingClientRect();u.over=Math.hypot(e.clientX-(o.left+o.width/2),e.clientY-(o.top+o.height/2))<o.width*.42,_.classList.toggle("is-over",u.over)}}});function we(e){if(u){var t=u;if(u=null,t.d.classList.remove("is-dragging"),_.classList.remove("is-over"),!t.on){e.type==="pointerup"&&ee(t.d.getAttribute("data-key"),t.d);return}t.over?(t.ghost.animate([{scale:"1.15",opacity:1},{scale:".5",opacity:0}],{duration:220,fill:"forwards"}).finished.then(function(){t.ghost.remove()}),ee(t.d.getAttribute("data-key"),t.d,!0)):t.ghost.animate([{translate:t.ghost.style.translate},{translate:"0 0"}],{duration:300,easing:"cubic-bezier(.3,1.4,.6,1)",fill:"forwards"}).finished.then(function(){t.ghost.remove()})}}C.addEventListener("pointerup",we),C.addEventListener("pointercancel",we),C.addEventListener("click",function(e){var t=e.target.closest(".fw-shop-pb__dish");t&&e.detail===0&&ee(t.getAttribute("data-key"),t)});function xe(){var e={};return b.forEach(function(t){var n=R(t);n.length&&(e[t.key]={},n.forEach(function(r){e[t.key][r.key]=1}))}),e}function _e(){return document.querySelector(".fw-shop-hcart__btn")}function Ie(e){if(!(typeof e>"u")){[].forEach.call(document.querySelectorAll("[data-fw-shop-count]"),function(n){n.textContent=e,n.setAttribute("data-n",e)}),document.dispatchEvent(new CustomEvent("fw-shop-cart-changed",{detail:{count:e}}));var t=document.querySelector("[data-fw-shop-hcart]")||document.querySelector(".fw-shop-hcart");t&&(t.classList.remove("is-bump"),t.offsetWidth,t.classList.add("is-bump"))}}function Se(e){var t=e&&e.getBoundingClientRect();return t&&t.width&&t.bottom>0&&t.top<window.innerHeight}z.addEventListener("click",function(){if(!z.disabled){l.busy=!0,T(),z.classList.add("is-busy");var e=xe(),t=Ce("cart/add",{variant:a.variant,qty:1,addons:e});Pe(),setTimeout(function(){t.then(function(n){if(z.classList.remove("is-busy"),l.busy=!1,!n||!n.ok){$(),T(),G(n&&n.message||f.failed,4e3);return}var r=typeof n.total=="number"?p(n.total):p(me()),i=function(){Ie(n.count),G(B(f.added,r)),ie(c,"fw-shop-cart-added",{line:n.line,count:n.count,variant:a.variant,picks:e}),m.clear(),ve(),D(0);var g=_e();a.after==="open"&&Se(g)&&g.getAttribute("aria-expanded")!=="true"&&g.click()},o=_e();if(P()||!Se(o))return i();var s=_.getBoundingClientRect(),v=o.getBoundingClientRect();_.animate([{transform:"none"},{transform:"translate("+(v.left+v.width/2-s.left-s.width/2)+"px,"+(v.top+v.height/2-s.top-s.height/2)+"px) scale(.06) rotate(-30deg)",opacity:.4}],{duration:700,easing:"cubic-bezier(.5,0,.3,1)"}).finished.then(function(){i(),_.animate([{transform:"scale(.85)",opacity:0},{transform:"none",opacity:1}],{duration:450,easing:"cubic-bezier(.2,.8,.2,1)"})})})},P()||!E?0:750)}}),"IntersectionObserver"in window&&new IntersectionObserver(function(e){e.forEach(function(t){c.classList.toggle("is-inview",t.isIntersecting)})},{threshold:.15}).observe(c),D(0)}function W(){[].forEach.call(document.querySelectorAll("[data-fw-shop-pb]"),Ae)}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",W):W(),window.fwShopBuilderScan=W})();
;
(function(){"use strict";var m=200,l=["height","padding-top","padding-bottom","margin-top","margin-bottom"];function f(t){t._slideTimer&&(clearTimeout(t._slideTimer),t._slideTimer=null),l.forEach(function(e){t.style.removeProperty(e)}),t.style.removeProperty("overflow"),t.style.removeProperty("transition"),t.style.removeProperty("box-sizing")}function g(){return l.map(function(t){return t+" "+m+"ms ease"}).join(", ")}function E(t){f(t),t.style.removeProperty("display");var e=window.getComputedStyle(t).display;e==="none"&&(e="block"),t.style.display=e;var n=window.getComputedStyle(t),b=t.getBoundingClientRect().height,y={height:b+"px","padding-top":n.paddingTop,"padding-bottom":n.paddingBottom,"margin-top":n.marginTop,"margin-bottom":n.marginBottom};t.style.boxSizing="border-box",t.style.overflow="hidden",l.forEach(function(o){t.style.setProperty(o,"0px")}),t.offsetHeight,t.style.transition=g(),l.forEach(function(o){t.style.setProperty(o,y[o])}),t._slideTimer=setTimeout(function(){f(t)},m)}function T(t){f(t);var e=window.getComputedStyle(t);t.style.boxSizing="border-box",t.style.overflow="hidden",t.style.height=t.getBoundingClientRect().height+"px",t.style.paddingTop=e.paddingTop,t.style.paddingBottom=e.paddingBottom,t.style.marginTop=e.marginTop,t.style.marginBottom=e.marginBottom,t.offsetHeight,t.style.transition=g(),l.forEach(function(n){t.style.setProperty(n,"0px")}),t._slideTimer=setTimeout(function(){t.style.display="none",f(t)},m)}function v(t){var e=t.closest(".accordion-item");return{item:e,bar:e?e.querySelector(".accordion-title"):null,content:e?e.querySelector(".accordion-content"):null}}function d(t){var e=v(t);return!!(e.bar&&e.bar.classList.contains("ui-state-active"))}function p(t,e){var n=v(t);!n.bar||!n.content||(n.bar.classList.add("ui-state-active"),t.setAttribute("aria-expanded","true"),e===!1?(n.content.style.removeProperty("display"),window.getComputedStyle(n.content).display==="none"&&(n.content.style.display="block")):E(n.content),n.content.setAttribute("aria-hidden","false"))}function c(t,e){var n=v(t);!n.bar||!n.content||(n.bar.classList.remove("ui-state-active"),t.setAttribute("aria-expanded","false"),e===!1?n.content.style.display="none":T(n.content),n.content.setAttribute("aria-hidden","true"))}function L(t){if(t.__fwAccordionReady)return;t.__fwAccordionReady=!0;var e=t.getAttribute("data-multiple-open")==="true",n=t.getAttribute("data-collapsible")==="true",b=t.getAttribute("data-initially-open")||"first",y=t.getAttribute("data-hash-linking")==="true",o=Array.prototype.slice.call(t.querySelectorAll(".accordion-trigger"));function w(){return o.filter(d)}if(b==="all"&&!e&&o.slice(1).forEach(function(i){c(i,!1)}),y){var S=(window.location.hash||"").replace(/^#/,"");if(S){var s=t.querySelector("#"+window.CSS.escape(S)),u=null;if(s&&s.classList.contains("accordion-trigger"))u=s;else if(s&&s.classList.contains("accordion-content")){var A=s.closest(".accordion-item");u=A?A.querySelector(".accordion-trigger"):null}u&&(e||w().forEach(function(i){c(i,!1)}),p(u,!1),setTimeout(function(){var i=u.closest(".accordion-item");i&&i.scrollIntoView({behavior:"smooth",block:"start"})},50))}}Array.prototype.forEach.call(t.querySelectorAll('[data-accordion-action="expand-all"]'),function(i){i.addEventListener("click",function(r){r.preventDefault(),o.forEach(function(a){d(a)||p(a,!0)})})}),Array.prototype.forEach.call(t.querySelectorAll('[data-accordion-action="collapse-all"]'),function(i){i.addEventListener("click",function(r){r.preventDefault(),o.forEach(function(a){d(a)&&c(a,!0)})})}),o.forEach(function(i){i.addEventListener("click",function(){var r=d(i);if(e){if(r&&!n&&w().length<=1)return;r?c(i,!0):p(i,!0)}else if(r){if(!n)return;c(i,!0)}else w().forEach(function(a){c(a,!0)}),p(i,!0);y&&d(i)&&i.id&&history.replaceState(null,"","#"+i.id)})})}function h(t){Array.prototype.forEach.call((t||document).querySelectorAll(".accordion"),L)}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",function(){h()}):h(),window.fwShortcodeInit=window.fwShortcodeInit||[],window.fwShortcodeInit.push(h)})();
;