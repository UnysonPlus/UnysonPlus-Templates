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
(function(){"use strict";var S="(max-width: 767.98px)";function g(t){return t&&t.parentNode?t.parentNode:null}function d(t){return t.closest('.nav, [role="tablist"]')}function l(t){return[].slice.call(t.querySelectorAll(".nav-link"))}function E(t){return t.getAttribute("aria-orientation")==="vertical"}function w(t){return t.closest(".tabs-container")}function b(t){if(t){var e=t.querySelector(".nav-underline");if(!(!e||e.classList.contains("flex-column"))){var a=e.querySelector(".nav-indicator");a||(a=document.createElement("span"),a.className="nav-indicator",a.setAttribute("aria-hidden","true"),e.appendChild(a),e.classList.add("has-indicator"));var n=e.querySelector(".nav-link.active");if(!n){a.style.opacity="0";return}a.style.opacity="1",a.style.width=n.offsetWidth+"px",a.style.transform="translateX("+n.offsetLeft+"px)"}}}function h(t){if(!(!t||!t.classList.contains("tabs--design-popover"))){var e=t.querySelector(".tab-content"),a=t.querySelector(".nav-link.active");if(!(!e||!a)){var n=e.getBoundingClientRect(),r=a.getBoundingClientRect();if(n.width){var i=r.left+r.width/2-n.left-6;i=Math.max(8,Math.min(i,n.width-20)),e.style.setProperty("--fw-caret-x",i+"px")}}}}function x(t){var e=w(t);if(e){if(e.getAttribute("data-fw-deeplink")&&window.history&&window.history.replaceState){var a=t.getAttribute("data-fw-target");a&&window.history.replaceState(null,"",a)}if(e.getAttribute("data-fw-remember")&&e.id&&window.localStorage){var n=d(t);if(n)try{window.localStorage.setItem("fwTabs:"+e.id,String(l(n).indexOf(t)))}catch{}}}}function q(t,e){var a=null;return[].slice.call(t.querySelectorAll('[data-fw-toggle="tab"]')).forEach(function(n){n.getAttribute("data-fw-target")==="#"+e&&(a=n)}),a}function k(){var t=window.location.hash?window.location.hash.slice(1):"";if(t){var e=document.getElementById(t);if(e&&e.classList&&e.classList.contains("tab-pane")){var a=e.closest(".tabs-container[data-fw-deeplink]");if(a){var n=q(a,t);n&&u(n,!0)}}}[].slice.call(document.querySelectorAll(".tabs-container[data-fw-remember]")).forEach(function(r){if(!(!r.id||!window.localStorage)&&!(t&&document.getElementById(t)&&r.contains(document.getElementById(t)))){var i=null;try{i=window.localStorage.getItem("fwTabs:"+r.id)}catch{}if(i!==null){var o=r.querySelector('[role="tablist"], .nav');if(o){var c=l(o),f=parseInt(i,10);c[f]&&!c[f].classList.contains("disabled")&&u(c[f],!0)}}}})}function I(t){var e=d(t);e&&l(e).forEach(function(a){a.setAttribute("tabindex","-1")}),t.setAttribute("tabindex","0"),t.focus()}function u(t,e){if(!t.classList.contains("disabled")){var a=t.getAttribute("data-fw-target");if(a){var n=document.querySelector(a);if(n){var r=d(t);r&&l(r).forEach(function(o){o.classList.remove("active"),o.setAttribute("aria-selected","false"),o.setAttribute("tabindex","-1")}),t.classList.add("active"),t.setAttribute("aria-selected","true"),t.setAttribute("tabindex","0");var i=g(n);i&&[].slice.call(i.children).forEach(function(o){o.classList&&o.classList.contains("tab-pane")&&o.classList.remove("active","show")}),n.classList.add("active"),n.classList.contains("fade")?window.requestAnimationFrame(function(){n.classList.add("show")}):n.classList.add("show"),b(w(t)),h(w(t)),e||x(t)}}}}function _(t){var e=t.target.closest?t.target.closest('[data-fw-toggle="tab"]'):null;!e||!e.closest(".tabs-container")||(t.preventDefault(),u(e))}function C(t){var e=t.target.closest?t.target.closest('[data-fw-toggle="tab"]'):null,a=e&&e.closest(".tabs-container");if(!(!e||!a)){var n=d(e);if(n){var r=l(n),i=r.filter(function(T){return!T.classList.contains("disabled")}),o=i.indexOf(e);o===-1&&(o=0);var c=E(n),f=c?"ArrowDown":"ArrowRight",A=c?"ArrowUp":"ArrowLeft",L=a.getAttribute("data-fw-activation")==="manual",s=null;if(t.key===f)s=i[(o+1)%i.length];else if(t.key===A)s=i[(o-1+i.length)%i.length];else if(t.key==="Home")s=i[0];else if(t.key==="End")s=i[i.length-1];else if((t.key==="Enter"||t.key===" "||t.key==="Spacebar")&&L){t.preventDefault(),u(e);return}else return;s&&(t.preventDefault(),L?I(s):(u(s),s.focus()))}}}function M(t){var e=t.target.closest?t.target.closest('[data-fw-toggle="tab"]'):null;if(e){var a=e.closest(".tabs-container");!a||a.getAttribute("data-fw-activate")!=="hover"||e.classList.contains("active")||e.classList.contains("disabled")||u(e)}}function y(){var t=window.matchMedia&&window.matchMedia(S).matches;[].slice.call(document.querySelectorAll('.tabs-container[data-fw-mobile="accordion"]')).forEach(function(e){var a=e.querySelector('[role="tablist"], .nav'),n=e.querySelector(".tab-content");!a||!n||(t&&!e.__fwAcc?(e.__fwAcc=!0,e.classList.add("tabs--is-accordion"),l(a).forEach(function(r){var i=r.getAttribute("data-fw-target"),o=i&&document.querySelector(i),c=r.closest(".nav-item")||r;o&&c&&c.appendChild(o)})):!t&&e.__fwAcc&&(e.__fwAcc=!1,e.classList.remove("tabs--is-accordion"),[].slice.call(a.querySelectorAll(".tab-pane")).forEach(function(r){n.appendChild(r)})))})}function O(t){var e=parseInt(t.getAttribute("data-fw-autoplay"),10);if(!e||e<500||window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;var a=t.querySelector('.nav, [role="tablist"]');if(!a)return;var n=l(a);if(n.length<2)return;var r=!1;function i(){if(!r){var o=a.querySelector(".nav-link.active")||n[0],c=n.indexOf(o);u(n[(c+1)%n.length],!0)}}t.addEventListener("mouseenter",function(){r=!0}),t.addEventListener("mouseleave",function(){r=!1}),t.addEventListener("focusin",function(){r=!0}),t.addEventListener("focusout",function(){r=!1}),window.setInterval(i,e)}function v(){return[].slice.call(document.querySelectorAll(".tabs-container"))}function m(){[].slice.call(document.querySelectorAll(".tabs-container[data-fw-autoplay]")).forEach(function(t){t.__fwTabsAuto||(t.__fwTabsAuto=!0,O(t))}),y(),k(),v().forEach(b),v().forEach(h)}document.addEventListener("click",_),document.addEventListener("keydown",C),document.addEventListener("mouseover",M);var p;window.addEventListener("resize",function(){window.clearTimeout(p),p=window.setTimeout(function(){y(),v().forEach(b),v().forEach(h)},150)}),document.readyState==="loading"?document.addEventListener("DOMContentLoaded",m):m(),window.fwShortcodeInit=window.fwShortcodeInit||[],window.fwShortcodeInit.push(function(){m()})})();
;
(function(){"use strict";var F;function nt(){var n=window.fwShop||{};return F||(F=fetch(n.ajax+"?action=fw_shop_nonce",{credentials:"same-origin"}).then(function(p){return p.json()}).then(function(p){return p&&p.nonce||""}).catch(function(){return""})),F}function D(n,p){var y=window.fwShop||{};return nt().then(function(L){var b={"Content-Type":"application/json"};return L&&(b["X-WP-Nonce"]=L),fetch(y.api+n,{method:"POST",headers:b,body:JSON.stringify(p),credentials:"same-origin"})}).then(function(L){return L.json().catch(function(){return{}})})}function G(n,p,y){return String(n||"").replace("%1$d",p).replace("%2$d",y).replace("%d",p)}function K(){return window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches}function z(n,p,y){n.dispatchEvent(new CustomEvent(p,{bubbles:!0,detail:y}))}function C(n){var p=document.createElement("div");return p.textContent=n,p.innerHTML}function it(n){if(n.fwShopReady)return;n.fwShopReady=!0;var p=n.querySelectorAll("[data-fw-shop-pf-tab]"),y=n.querySelectorAll("[data-fw-shop-pf-panel]"),L=n.querySelector(".fw-shop-pf__side"),b=n.querySelector(".fw-shop-pf__box"),v=n.querySelector(".fw-shop-pf__slots"),J=n.querySelector("[data-fw-shop-pf-tally]"),k=n.querySelector("[data-fw-shop-pf-lines]"),$=n.querySelector("[data-fw-shop-pf-note]"),H=n.querySelector("[data-fw-shop-pf-total]"),S=null;try{S=JSON.parse(n.getAttribute("data-money")||"null")}catch{S=null}var _=n.querySelector("[data-fw-shop-pf-add]"),X=n.querySelector("[data-fw-shop-pf-reset]"),x=n.querySelector("[data-fw-shop-pf-result]"),u=null,m=[],q=!1,Q=0,U;function M(){return u.querySelectorAll(".fw-shop-pf__group")}function T(t){return t.querySelectorAll(".fw-shop-pf__card")}function w(t){return parseInt(t.getAttribute("data-n"),10)||0}function N(t){var e=0;return T(t).forEach(function(a){e+=w(a)}),e}function O(){var t=u.getAttribute("data-box");return t?u.querySelector('.fw-shop-pf__group[data-group="'+t+'"]'):null}function B(){var t={};return M().forEach(function(e){var a={},i=!1;T(e).forEach(function(o){w(o)&&(a[o.getAttribute("data-choice")]=w(o),i=!0)}),i&&(t[e.getAttribute("data-group")]=a)}),t}function V(){var t=!0;return M().forEach(function(e){var a=N(e),i=+e.getAttribute("data-min"),o=+e.getAttribute("data-max");(a<i||o&&a>o)&&(t=!1)}),t}function Y(){if(b){var t=+u.getAttribute("data-slots");if(L.classList.toggle("is-boxless",!t),!t){v.innerHTML="";return}var e=+u.getAttribute("data-cols"),a=+u.getAttribute("data-rows");b.style.setProperty("--cols",e),b.style.setProperty("--rows",a),b.style.setProperty("--ratio",a===1?Math.max(1.6,e*.95):e/a*1.1);for(var i="",o=0;o<t;o++)i+='<div class="fw-shop-pf__slot"></div>';v.innerHTML=i,m.forEach(function(f,r){I(v.children[r],f)}),Z()}}function Z(){!b||!v.children.length||b.style.setProperty("--h",Math.round(v.children[0].offsetWidth*.92))}function ot(t){var e=O(),a=e&&e.querySelector('[data-choice="'+t+'"]');return a?a.getAttribute("data-img"):""}function I(t,e){if(t){var a=ot(e);t.innerHTML=a?'<img src="'+C(a)+'" alt="">':'<span class="fw-shop-pf__dot"></span>'}}function st(t,e,a){var i=t.querySelector("img.fw-shop-pf__img");if(e){if(!i||K()||!e.getBoundingClientRect().width||!i.animate){I(e,a);return}var o=i.getBoundingClientRect(),f=e.getBoundingClientRect(),r=document.createElement("img");r.src=i.currentSrc||i.src,r.alt="",r.className="fw-shop-pf__flying",r.style.left=o.left+"px",r.style.top=o.top+"px",r.style.width=o.width+"px",document.body.appendChild(r);var d=f.width*1.18,A=f.left+f.width/2-d/2-o.left,l=f.top-f.height*.35-o.top,s=d/o.width;r.animate([{transform:"translate(0,0) scale(1)"},{transform:"translate("+A*.5+"px,"+(l*.5-140)+"px) scale("+(1+s)/2+") rotate(-8deg)"},{transform:"translate("+A+"px,"+l+"px) scale("+s+")"}],{duration:720,easing:"cubic-bezier(.3,.1,.3,1)"}).onfinish=function(){if(r.remove(),!(m.indexOf(a)===-1||e.parentNode!==v)){I(e,a);var c=e.firstChild;c&&c.animate&&c.animate([{scale:"1.12 .86 .86"},{scale:"1"}],{duration:380,easing:"cubic-bezier(.2,1.6,.4,1)"})}}}}function P(){var t=!0;M().forEach(function(f){var r=N(f),d=+f.getAttribute("data-max"),A=!+f.getAttribute("data-repeat"),l=!!d&&r>=d;T(f).forEach(function(s){var c=w(s),g=s.hasAttribute("data-left")?+s.getAttribute("data-left"):1/0,h=s.classList.contains("is-out");s.querySelector(".fw-shop-pf__n").textContent=c,s.classList.toggle("is-picked",c>0),s.querySelector('[data-step="-1"]').disabled=c<=0,s.querySelector('[data-step="1"]').disabled=h||c>=g||A&&c>=1||l&&d!==1}),f.classList.toggle("is-full",l)});var e=O()||M()[0];if(J)if(e){var a=N(e),i=+e.getAttribute("data-max");J.innerHTML=i?G(n.getAttribute("data-of"),"<b>"+a+"</b>",i):a?G(n.getAttribute("data-some"),"<b>"+a+"</b>"):""}else J.textContent="";t=V();var o=u.getAttribute("data-out")==="1";q||(_.disabled=o||!t,_.textContent=o?_.getAttribute("data-out"):_.getAttribute("data-label")),n.classList.toggle("is-complete",t),ut()}function j(){return'<li class="fw-shop-pf__base"><span>'+C(u.getAttribute("data-title"))+"</span><span>"+C(u.getAttribute("data-base"))+"</span></li>"}function tt(t){var e=S.d,a=t<0,i=Math.abs(t).toFixed(e).split(".");return(a?"-":"")+S.s+i[0].replace(/\B(?=(\d{3})+(?!\d))/g,S.t)+(e?S.p+i[1]:"")}function ut(){if(k){clearTimeout(U);var t=++Q,e=B(),a=k.fwPrices||{};k.getAttribute("data-for")!==u.getAttribute("data-variant")&&(k.setAttribute("data-for",u.getAttribute("data-variant")),H.textContent=u.getAttribute("data-base"));var i=j(),o=parseFloat(u.getAttribute("data-base-n"))||0,f=!0;if(M().forEach(function(r){var d=[],A=+r.getAttribute("data-free")||0,l={};T(r).forEach(function(s){var c=w(s),g=parseFloat(s.getAttribute("data-price"));isNaN(g)&&(f=!1,g=0);for(var h=0;h<c;h++)d.push([s.getAttribute("data-choice"),g])}),d.sort(function(s,c){return c[1]-s[1]}),d.forEach(function(s,c){l[s[0]]=(l[s[0]]||0)+(c<A?0:s[1])}),T(r).forEach(function(s){var c=w(s),g=s.getAttribute("data-label"),h=s.getAttribute("data-choice");if(c){var E=l[h]||0,R=a[c+"|"+g];o+=E,S?R=E>0?"+"+tt(E):"":R===void 0&&(R=""),i+="<li><span>"+c+" &times; "+C(g)+"</span><span>"+C(R)+"</span></li>"}})}),k.innerHTML=i,f&&S&&(H.textContent=tt(o)),!Object.keys(e).length){H.textContent=u.getAttribute("data-base"),$.textContent="";return}U=setTimeout(function(){D("cart/price",{variant:+u.getAttribute("data-variant"),qty:1,addons:e,partial:1}).then(function(r){if(t===Q){if(!r||!r.ok){$.textContent=r&&r.message||"";return}var d=j(),A={};(r.receipt||[]).forEach(function(l){A[l.qty+"|"+l.label]=l.price_html||"",d+="<li><span>"+l.qty+" &times; "+C(l.label)+"</span><span>"+C(l.price_html||"")+"</span></li>"}),k.fwPrices=A,k.innerHTML=d,H.textContent=r.total_html||"",$.textContent=""}}).catch(function(){})},150)}}function ft(t){P(),z(t,"fw-shop-addons-change",{group:t.getAttribute("data-group"),count:N(t),max:+t.getAttribute("data-max"),picks:B()});var e=+t.getAttribute("data-max");e&&N(t)===e&&z(t,"fw-shop-addons-full",{group:t.getAttribute("data-group"),count:e})}function ct(t,e){var a=t.closest(".fw-shop-pf__group"),i=t.getAttribute("data-choice"),o=a===O(),f=+a.getAttribute("data-max");if(e>0)f===1&&N(a)>=1&&T(a).forEach(function(d){d.setAttribute("data-n",0)}),t.setAttribute("data-n",w(t)+1),o&&v&&(m.push(i),st(t,v.children[m.length-1],i));else if(w(t)>0&&(t.setAttribute("data-n",w(t)-1),o&&v)){m.splice(m.lastIndexOf(i),1);for(var r=0;r<v.children.length;r++)m[r]?I(v.children[r],m[r]):v.children[r].innerHTML=""}ft(a)}function et(){m=[],y.forEach(function(t){t.querySelectorAll(".fw-shop-pf__card").forEach(function(e){e.setAttribute("data-n",0)})}),b&&b.classList.remove("is-closed"),Y(),P()}function at(t){var e=n.querySelector('[data-fw-shop-pf-panel="'+t+'"]');if(!(!e||e===u)){var a=u?B():{},i=m.slice();y.forEach(function(r){r.hidden=r!==e}),p.forEach(function(r){r.setAttribute("aria-pressed",String(r.getAttribute("data-fw-shop-pf-tab")===String(t)))}),u=e,m=[],u.querySelectorAll(".fw-shop-pf__card").forEach(function(r){r.setAttribute("data-n",0)});var o=O(),f=o?o.getAttribute("data-group"):"";M().forEach(function(r){var d=r.getAttribute("data-group"),A=+r.getAttribute("data-max"),l=a[d]||{},s=0,c=d===f?i:Object.keys(l).reduce(function(g,h){for(var E=0;E<l[h];E++)g.push(h);return g},[]);c.forEach(function(g){var h=r.querySelector('[data-choice="'+g+'"]');if(!(!h||h.classList.contains("is-out")||A&&s>=A)){var E=h.hasAttribute("data-left")?+h.getAttribute("data-left"):1/0;w(h)>=E||!+r.getAttribute("data-repeat")&&w(h)>=1||(h.setAttribute("data-n",w(h)+1),s++,d===f&&m.push(g))}})}),b&&b.classList.remove("is-closed"),Y(),P()}}function dt(t){typeof t>"u"||(document.querySelectorAll("[data-fw-shop-count]").forEach(function(e){e.textContent=t,e.setAttribute("data-n",t)}),document.dispatchEvent(new CustomEvent("fw-shop-cart-changed",{detail:{count:t}})))}function lt(){var t=document.querySelector("[data-fw-shop-hcart]")||document.querySelector(".fw-shop-hcart");if(t){t.classList.remove("is-bump"),t.offsetWidth,t.classList.add("is-bump");var e=t.querySelector(".fw-shop-hcart__btn"),a=e&&e.getBoundingClientRect();n.getAttribute("data-after")==="open"&&t.hasAttribute("data-fw-shop-hcart")&&a&&a.bottom>0&&a.top<window.innerHeight&&e.getAttribute("aria-expanded")!=="true"&&e.click()}}_.addEventListener("click",function(){if(!(_.disabled||!V())){q=!0,_.disabled=!0,x.textContent="",x.className="fw-shop-pf__result";var t=B();D("cart/add",{variant:+u.getAttribute("data-variant"),qty:1,addons:t}).then(function(e){if(dt(e&&e.count),!e||!e.ok){q=!1,x.className="fw-shop-pf__result is-error",x.textContent=e&&e.message||n.getAttribute("data-failed"),P();return}x.className="fw-shop-pf__result is-ok",x.textContent=e.message||"",_.textContent=n.getAttribute("data-added"),z(n,"fw-shop-cart-added",{line:e.line||"",count:e.count,variant:+u.getAttribute("data-variant"),picks:t});var a=b&&!L.classList.contains("is-boxless");a&&b.classList.add("is-closed"),setTimeout(lt,a&&!K()?1100:0),setTimeout(function(){q=!1,et()},a?2200:900)}).catch(function(){q=!1,x.className="fw-shop-pf__result is-error",x.textContent=n.getAttribute("data-failed"),P()})}}),n.addEventListener("click",function(t){var e=t.target.closest?t.target.closest("[data-step]"):null;if(e&&!e.disabled&&n.contains(e)&&!q){ct(e.closest(".fw-shop-pf__card"),+e.getAttribute("data-step"));return}var a=t.target.closest?t.target.closest("[data-fw-shop-pf-tab]"):null;a&&!q&&at(a.getAttribute("data-fw-shop-pf-tab"))}),X&&X.addEventListener("click",function(){q||(x.textContent="",et())});function rt(){var t=document.querySelector(".site-header"),e=0;if(t){var a=getComputedStyle(t);(a.position==="fixed"||a.position==="sticky")&&(e=Math.max(0,Math.round(t.getBoundingClientRect().bottom)))}n.style.setProperty("--fw-shop-pf-stick",e+"px")}window.addEventListener("resize",function(){Z(),rt()}),rt();var pt=n.querySelector("[data-fw-shop-pf-panel]:not([hidden])")||y[0];at(pt.getAttribute("data-fw-shop-pf-panel"))}function W(n){var p=n&&n.querySelectorAll?n:document;p.querySelectorAll("[data-fw-shop-pf]").forEach(it)}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",function(){W()}):W(),window.fwShortcodeInit=window.fwShortcodeInit||[],window.fwShortcodeInit.push(W)})();
;
(function(){"use strict";var m=200,l=["height","padding-top","padding-bottom","margin-top","margin-bottom"];function f(t){t._slideTimer&&(clearTimeout(t._slideTimer),t._slideTimer=null),l.forEach(function(e){t.style.removeProperty(e)}),t.style.removeProperty("overflow"),t.style.removeProperty("transition"),t.style.removeProperty("box-sizing")}function g(){return l.map(function(t){return t+" "+m+"ms ease"}).join(", ")}function E(t){f(t),t.style.removeProperty("display");var e=window.getComputedStyle(t).display;e==="none"&&(e="block"),t.style.display=e;var n=window.getComputedStyle(t),b=t.getBoundingClientRect().height,y={height:b+"px","padding-top":n.paddingTop,"padding-bottom":n.paddingBottom,"margin-top":n.marginTop,"margin-bottom":n.marginBottom};t.style.boxSizing="border-box",t.style.overflow="hidden",l.forEach(function(o){t.style.setProperty(o,"0px")}),t.offsetHeight,t.style.transition=g(),l.forEach(function(o){t.style.setProperty(o,y[o])}),t._slideTimer=setTimeout(function(){f(t)},m)}function T(t){f(t);var e=window.getComputedStyle(t);t.style.boxSizing="border-box",t.style.overflow="hidden",t.style.height=t.getBoundingClientRect().height+"px",t.style.paddingTop=e.paddingTop,t.style.paddingBottom=e.paddingBottom,t.style.marginTop=e.marginTop,t.style.marginBottom=e.marginBottom,t.offsetHeight,t.style.transition=g(),l.forEach(function(n){t.style.setProperty(n,"0px")}),t._slideTimer=setTimeout(function(){t.style.display="none",f(t)},m)}function v(t){var e=t.closest(".accordion-item");return{item:e,bar:e?e.querySelector(".accordion-title"):null,content:e?e.querySelector(".accordion-content"):null}}function d(t){var e=v(t);return!!(e.bar&&e.bar.classList.contains("ui-state-active"))}function p(t,e){var n=v(t);!n.bar||!n.content||(n.bar.classList.add("ui-state-active"),t.setAttribute("aria-expanded","true"),e===!1?(n.content.style.removeProperty("display"),window.getComputedStyle(n.content).display==="none"&&(n.content.style.display="block")):E(n.content),n.content.setAttribute("aria-hidden","false"))}function c(t,e){var n=v(t);!n.bar||!n.content||(n.bar.classList.remove("ui-state-active"),t.setAttribute("aria-expanded","false"),e===!1?n.content.style.display="none":T(n.content),n.content.setAttribute("aria-hidden","true"))}function L(t){if(t.__fwAccordionReady)return;t.__fwAccordionReady=!0;var e=t.getAttribute("data-multiple-open")==="true",n=t.getAttribute("data-collapsible")==="true",b=t.getAttribute("data-initially-open")||"first",y=t.getAttribute("data-hash-linking")==="true",o=Array.prototype.slice.call(t.querySelectorAll(".accordion-trigger"));function w(){return o.filter(d)}if(b==="all"&&!e&&o.slice(1).forEach(function(i){c(i,!1)}),y){var S=(window.location.hash||"").replace(/^#/,"");if(S){var s=t.querySelector("#"+window.CSS.escape(S)),u=null;if(s&&s.classList.contains("accordion-trigger"))u=s;else if(s&&s.classList.contains("accordion-content")){var A=s.closest(".accordion-item");u=A?A.querySelector(".accordion-trigger"):null}u&&(e||w().forEach(function(i){c(i,!1)}),p(u,!1),setTimeout(function(){var i=u.closest(".accordion-item");i&&i.scrollIntoView({behavior:"smooth",block:"start"})},50))}}Array.prototype.forEach.call(t.querySelectorAll('[data-accordion-action="expand-all"]'),function(i){i.addEventListener("click",function(r){r.preventDefault(),o.forEach(function(a){d(a)||p(a,!0)})})}),Array.prototype.forEach.call(t.querySelectorAll('[data-accordion-action="collapse-all"]'),function(i){i.addEventListener("click",function(r){r.preventDefault(),o.forEach(function(a){d(a)&&c(a,!0)})})}),o.forEach(function(i){i.addEventListener("click",function(){var r=d(i);if(e){if(r&&!n&&w().length<=1)return;r?c(i,!0):p(i,!0)}else if(r){if(!n)return;c(i,!0)}else w().forEach(function(a){c(a,!0)}),p(i,!0);y&&d(i)&&i.id&&history.replaceState(null,"","#"+i.id)})})}function h(t){Array.prototype.forEach.call((t||document).querySelectorAll(".accordion"),L)}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",function(){h()}):h(),window.fwShortcodeInit=window.fwShortcodeInit||[],window.fwShortcodeInit.push(h)})();
;