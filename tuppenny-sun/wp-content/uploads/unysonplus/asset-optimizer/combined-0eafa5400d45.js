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
( function () {
'use strict';
function cl( v, a, b ) { return Math.min( b === undefined ? 1 : b, Math.max( a || 0, v ) ); }
function mix( a, b, t ) { return a + ( b - a ) * t; }
function io( t ) { return t < .5 ? 4 * t * t * t : 1 - Math.pow( -2 * t + 2, 3 ) / 2; }
function out( t ) { return 1 - Math.pow( 1 - t, 3 ); }
var editing = /[?&]fw-live-editor(-frame)?=/.test( window.location.search || '' );
var EASE = 'transform .6s cubic-bezier(.16, 1, .3, 1)';
function start( root ) {
if ( root.upwPrints ) { return; }
var cfg = {};
try { cfg = JSON.parse( root.getAttribute( 'data-prints' ) ) || {}; } catch ( e ) {}
function $( s ) { return [].slice.call( root.querySelectorAll( s ) ); }
var calm = editing || !! ( window.upwReduceMotion && window.upwReduceMotion() ),
fly = root.classList.contains( 'sc-prints--opening' ) && ! calm,
table = $( '.sc-prints__table' )[ 0 ], hello = $( '.sc-prints__hello' )[ 0 ],
words = [].concat( $( '.sc-prints__title' ), $( '.sc-prints__list' ) ),
names = $( '.sc-prints__name' ),
off = [], W = 0, H = 0, vh = 0, phone = false, prog = 1, lit = -1, open = -1, openY = 0, raf = 0;
var all = $( '.sc-prints__print' ).map( function ( el, i ) {
return { el: el, back: el.querySelector( '.sc-prints__back' ), link: el.querySelector( '.sc-prints__link' ), name: names[ i ], ar: parseFloat( el.style.getPropertyValue( '--ar' ) ) || 1 };
} );
if ( ! table || ! all.length ) { return; }
function on( el, ev, fn, opt ) { el.addEventListener( ev, fn, opt ); off.push( function () { el.removeEventListener( ev, fn, opt ); } ); }
root.classList.add( 'is-live' );
root.classList.toggle( 'is-calm', calm );
all.forEach( function ( p ) { p.back.inert = true; } );
function measure() {
root.style.setProperty( '--pp-vw', document.documentElement.clientWidth + 'px' );
W = table.clientWidth;
H = table.clientHeight;
vh = window.innerHeight;
phone = W <= 820;
all.forEach( function ( p ) {
p.w = p.el.offsetWidth;
p.h = p.el.offsetHeight;
p.x = p.el.offsetLeft;
p.y = p.el.offsetTop;
p.r = parseFloat( getComputedStyle( p.el ).getPropertyValue( phone ? '--mr' : '--r' ) ) || 0;
} );
}
function draw( soft ) {
if ( fly ) {
prog = cl( cl( -root.getBoundingClientRect().top / Math.max( 1, root.offsetHeight - H ) ) / .8 );
if ( hello ) {
hello.style.opacity = 1 - cl( prog / .16 );
hello.style.transform = 'translateY(' + ( -prog * 260 ) + 'px)';
hello.style.visibility = prog > .16 ? 'hidden' : '';
}
var shown = cl( ( prog - .62 ) / .22 );
words.forEach( function ( l ) { l.style.opacity = shown; l.style.visibility = shown ? '' : 'hidden'; } );
}
all.forEach( function ( p, i ) {
if ( ! p.w ) { return; }
var x = p.x, y = p.y, r = p.r, s = 1;
if ( fly && ! i ) {
var pw = p.w * .91, ph = pw / p.ar, a = io( cl( prog / .62 ) ), S = Math.max( W / pw, H / ph ) * 1.025;
var down = p.h / 2 - p.w * .045 - ph / 2;
x = mix( W / 2, x, a );
y = mix( H / 2 + down * S + Math.max( 0, ph * S - H ) * .14, y, a );
s = Math.exp( mix( Math.log( S ), 0, a ) );
r = mix( 0, r, a );
p.el.style.zIndex = a < .97 ? 12 : '';
} else if ( fly ) {
var t = cl( ( prog - .3 - ( i * 37 % 11 ) * .028 ) / .3 ), e = out( t ), ang = Math.atan2( y / H * 100 - 58, x / W * 100 - 50 );
x += Math.cos( ang ) * W * .75 * ( 1 - e );
y += Math.sin( ang ) * H * .95 * ( 1 - e );
r += ( i % 2 ? 50 : -50 ) * ( 1 - e );
s = mix( 1.25, 1, e );
p.el.style.visibility = t ? '' : 'hidden';
}
if ( prog > .9 ) {
if ( i === open ) {
var hh = Math.min( H, vh ), mid = H * ( phone ? .4 : .56 );
s = phone ? W * .7 / p.w : Math.min( W * .27, hh * .5 * Math.min( p.ar, 1.15 ) ) / p.w;
s = Math.max( .6, Math.min( s, hh * .8 / p.h ) );
if ( ! fly ) {
var top = table.getBoundingClientRect().top, half = p.h * s / 2 + 12;
mid = cl( ( Math.max( 0, -top ) + Math.min( H, vh - top ) ) / 2 + hh * ( phone ? -.05 : .06 ), Math.min( half, H / 2 ), Math.max( H - half, H / 2 ) );
}
x = W / 2;
y = mid;
r = -1.5;
} else if ( i === lit ) {
s = 1.16;
r *= .35;
}
}
p.el.style.transition = soft ? EASE : 'none';
p.el.style.transform = 'translate(-50%,-50%) translate(' + ( x - p.x ).toFixed( 2 ) + 'px,' + ( y - p.y ).toFixed( 2 ) + 'px) rotate(' + r.toFixed( 3 ) + 'deg) scale(' + s.toFixed( 4 ) + ')';
} );
}
function light( i ) {
if ( open >= 0 ) { i = open; }
if ( prog < .9 ) { i = -1; }
if ( i === lit && open < 0 && i < 0 ) { return; }
lit = i;
root.classList.toggle( 'is-lit', i >= 0 );
all.forEach( function ( p, k ) {
p.el.classList.toggle( 'is-on', k === i );
if ( p.name ) { p.name.classList.toggle( 'is-on', k === i ); }
} );
draw( true );
}
function fit( p ) {
for ( var f = 1; f >= .5; f -= .06 ) {
p.back.style.setProperty( '--fit', f.toFixed( 2 ) );
if ( p.back.scrollHeight <= p.back.clientHeight + 1 ) { break; }
}
}
function fill( name ) {
var f, hit = null;
if ( ! cfg.field ) { return; }
try { f = document.querySelector( cfg.field ); } catch ( e ) { return; }
if ( ! f ) { return; }
if ( f.options ) {
[].forEach.call( f.options, function ( o ) { if ( o.value === name || o.text.trim() === name ) { hit = o; } } );
if ( ! hit ) { return; }
}
f.value = hit ? hit.value : name;
[ 'input', 'change' ].forEach( function ( ev ) { f.dispatchEvent( new Event( ev, { bubbles: true } ) ); } );
}
function turn( i ) {
if ( i === open || ( i >= 0 && prog < .93 ) ) { return; }
var was = all[ open ];
if ( was && was.name && was.back.contains( document.activeElement ) ) { was.name.focus( { preventScroll: true } ); }
open = i;
openY = window.scrollY;
all.forEach( function ( p, k ) {
p.el.classList.toggle( 'is-open', k === i );
p.back.inert = k !== i;
if ( p.name ) { p.name.setAttribute( 'aria-expanded', k === i ? 'true' : 'false' ); }
} );
light( i );
var name = i >= 0 && all[ i ].name ? all[ i ].name.textContent : '';
if ( i >= 0 ) { fit( all[ i ] ); fill( name ); }
root.dispatchEvent( new CustomEvent( i >= 0 ? 'upw:print-open' : 'upw:print-close', { bubbles: true, detail: { index: i, name: name } } ) );
}
all.forEach( function ( p, i ) {
[ p.el, p.name ].forEach( function ( el ) {
if ( ! el ) { return; }
on( el, 'pointerenter', function ( e ) { if ( e.pointerType === 'mouse' ) { light( i ); } } );
on( el, 'pointerleave', function ( e ) { if ( e.pointerType === 'mouse' ) { light( -1 ); } } );
on( el, 'click', function ( e ) { if ( ! e.target.closest( 'a' ) ) { turn( open === i ? -1 : i ); } } );
} );
if ( p.name ) {
on( p.name, 'focus', function () { if ( open < 0 && p.name.matches( ':focus-visible' ) ) { light( i ); } } );
on( p.name, 'blur', function () { if ( open < 0 ) { light( -1 ); } } );
on( p.name, 'keydown', function ( e ) {
if ( e.key === 'Tab' && ! e.shiftKey && open === i && p.link ) { e.preventDefault(); p.link.focus( { preventScroll: true } ); }
} );
}
if ( p.link ) {
on( p.link, 'keydown', function ( e ) {
var next = e.shiftKey ? p.name : names[ i + 1 ];
if ( e.key === 'Tab' && next ) { e.preventDefault(); next.focus( { preventScroll: true } ); }
} );
}
} );
on( document, 'keydown', function ( e ) { if ( e.key === 'Escape' && open >= 0 ) { turn( -1 ); } } );
on( document, 'click', function ( e ) {
if ( open >= 0 && ! ( root.contains( e.target ) && e.target.closest( '.sc-prints__print, .sc-prints__name' ) ) ) { turn( -1 ); }
} );
var seen = true;
on( window, 'scroll', function () {
if ( open >= 0 && Math.abs( window.scrollY - openY ) > 24 ) { turn( -1 ); }
if ( ! fly || raf || ! seen ) { return; }
raf = requestAnimationFrame( function () { raf = 0; draw( false ); } );
}, { passive: true } );
function size() {
if ( ! root.isConnected ) { stop(); return; }
measure();
draw( false );
}
on( window, 'resize', size );
if ( window.ResizeObserver ) {
var ro = new ResizeObserver( function () { if ( ! root.isConnected || table.clientWidth !== W || table.clientHeight !== H ) { size(); } } );
ro.observe( table );
off.push( function () { ro.disconnect(); } );
}
if ( fly && window.IntersectionObserver ) {
var eye = new IntersectionObserver( function ( en ) { seen = en[ en.length - 1 ].isIntersecting; draw( false ); }, { rootMargin: '20%' } );
eye.observe( root );
off.push( function () { eye.disconnect(); } );
}
if ( document.fonts && document.fonts.ready ) { document.fonts.ready.then( function () { if ( root.isConnected ) { size(); } } ); }
function stop() {
off.splice( 0 ).forEach( function ( f ) { f(); } );
cancelAnimationFrame( raf );
root.upwPrints = null;
}
root.upwPrints = { open: turn, stop: stop };
function deal() {
if ( root.classList.contains( 'is-dealt' ) ) { return; }
root.classList.add( 'is-dealt' );
size();
}
root.classList.add( 'is-ready' );
measure();
draw( false );
if ( ! fly || root.getBoundingClientRect().top < -40 ) { deal(); return; }
on( window, 'scroll', deal, { passive: true, once: true } );
if ( document.readyState === 'complete' ) { setTimeout( deal, 300 ); } else { on( window, 'load', function () { setTimeout( deal, 1200 ); }, { once: true } ); }
}
function init( scope ) {
[].forEach.call( ( scope && scope.querySelectorAll ? scope : document ).querySelectorAll( '.sc-prints[data-prints]' ), start );
}
if ( document.readyState === 'loading' ) {
document.addEventListener( 'DOMContentLoaded', function () { init(); } );
} else {
init();
}
window.fwShortcodeInit = window.fwShortcodeInit || [];
window.fwShortcodeInit.push( function () { init(); } );
if ( editing && window.MutationObserver ) {
new MutationObserver( function () { init(); } ).observe( document.documentElement, { childList: true, subtree: true } );
}
}() );
;
(function(){"use strict";function c(e){return String(e??"").trim().toLowerCase()}function p(e,t){for(var n=[],o=e.querySelectorAll('[name="'+t+'"], [name="'+t+'[]"]'),u=0;u<o.length;u++){var r=o[u];if(r.type==="checkbox"||r.type==="radio")r.checked&&n.push(c(r.value));else if(r.tagName==="SELECT"&&r.multiple)for(var i=0;i<r.options.length;i++)r.options[i].selected&&n.push(c(r.options[i].value));else{var a=c(r.value);a!==""&&n.push(a)}}return n}function h(e,t){var n=t.length>0;switch(e.op){case"empty":return!n;case"not_empty":return n;case"is":return t.indexOf(e.value)!==-1;case"is_not":return t.indexOf(e.value)===-1;case"contains":return e.value!==""&&t.some(function(o){return o.indexOf(e.value)!==-1})}return!0}function f(e,t){var n=e.querySelector('[name="'+t+'"], [name="'+t+'[]"]');return n?n.closest('[class*="fw-col-"]')||n.parentElement:null}function m(e){var t=e.querySelector("script.fw-form-conditions");if(!t)return;var n;try{n=JSON.parse(t.textContent)}catch{return}var o=Object.keys(n);if(!o.length)return;function u(){for(var r=0;r<3;r++)o.forEach(function(i){var a=n[i],s=f(e,i);if(s){var l=f(e,a.field),y=!!(l&&l.hidden),v=y?a.op==="is_not"||a.op==="empty":h(a,p(e,a.field));s.hidden=!v,s.setAttribute("aria-hidden",v?"false":"true")}})}e.addEventListener("input",u),e.addEventListener("change",u),u()}function d(){for(var e=document.querySelectorAll("form"),t=0;t<e.length;t++)m(e[t])}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",d):d()})();
;
(function(){"use strict";function s(t){var o=window.fwFormsSubmit&&window.fwFormsSubmit.i18n,n={next:"Next",back:"Back"};return o&&o[t]||n[t]}function u(t){return!!t.querySelector('input:not([type="hidden"]):not([name^="fw_"]), select, textarea, .field-section, .field-captcha')}function p(t){if(!t.__fwConv){var o=t.closest('[data-fw-layout="conversational"]'),n=t.querySelector(".wrap-forms");if(!(!o||!n)){t.__fwConv=!0,t.setAttribute("data-fw-conversational","1");var l=n.firstElementChild&&n.firstElementChild.className||"fw-row",f=[],i=[];Array.prototype.slice.call(n.children).forEach(function(e){if(e.querySelector(".header.title")&&!i.length){f.push(e);return}Array.prototype.slice.call(e.children).forEach(function(a){if(!a.querySelector(".fw-form-step-break")){if(!u(a)&&i.length){i[i.length-1].push(a);return}i.push([a])}}),e.parentNode.removeChild(e)}),i.forEach(function(e,a){if(a>0){var r=document.createElement("div");r.className=l,r.innerHTML='<div class="fw-form-step-break" data-title="" data-next="" data-back=""></div>',r.firstChild.setAttribute("data-next",s("next")),r.firstChild.setAttribute("data-back",s("back")),n.appendChild(r)}var c=document.createElement("div");c.className=l+" fw-form-question",e.forEach(function(h){c.appendChild(h)}),n.appendChild(c)}),f.reverse().forEach(function(e){n.insertBefore(e,n.firstChild)}),t.addEventListener("keydown",function(e){if(!(e.key!=="Enter"||e.isComposing)){var a=e.target;if(!(!a||a.tagName==="TEXTAREA"||a.tagName==="BUTTON"||a.type==="submit")){var r=t.querySelector(".fw-form-steps__next");r&&!r.hidden&&(e.preventDefault(),r.click())}}})}}}function d(){Array.prototype.forEach.call(document.querySelectorAll('[data-fw-layout="conversational"] form[data-fw-ext-forms-type]'),p)}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",d):d()})();
;
(function(){"use strict";function d(r){var o=document.createElement("div");return o.textContent=r==null?"":String(r),o.innerHTML}function p(r){var o=window.fwFormsSubmit&&window.fwFormsSubmit.i18n,t={step:"Step %1$d of %2$d",question:"Question %1$d of %2$d",next:"Next",back:"Back"};return o&&o[r]||t[r]}function S(r){var o=[];return r.forEach(function(t){Array.prototype.forEach.call(t.querySelectorAll("input, select, textarea"),function(a){if(!(a.type==="hidden"||a.disabled)){var i=a.closest('[class*="fw-col-"]');i&&(i.hidden||getComputedStyle(i).display==="none")||o.push(a)}})}),o}function x(r){if(r.__fwSteps)return;var o=r.querySelector(".wrap-forms");if(!o||!o.querySelector(".fw-form-step-break"))return;r.__fwSteps=!0;var t=[{rows:[],title:"",next:"",back:""}];if(Array.prototype.forEach.call(o.children,function(n){var e=n.querySelector(".fw-form-step-break");if(e){t[t.length-1].next=e.getAttribute("data-next")||"",t.push({rows:[],title:e.getAttribute("data-title")||"",next:"",back:e.getAttribute("data-back")||""}),n.hidden=!0;return}n.querySelector(".header.title")&&t.length===1&&!t[0].rows.length||t[t.length-1].rows.push(n)}),t=t.filter(function(n,e){return n.rows.length||e===0}),t.length<2)return;var a=0,i=r.querySelector(".sc-cf-submit")||(r.querySelector('[type="submit"]')||{}).parentNode,w=r.querySelector('[type="submit"]'),l=document.createElement("div");l.className="fw-form-steps",l.innerHTML='<div class="fw-form-steps__bar" aria-hidden="true"><span></span></div><p class="fw-form-steps__label" tabindex="-1" aria-live="polite"></p>';var k=t[0].rows[0];o.insertBefore(l,k||o.firstChild);var c=document.createElement("div");c.className="fw-form-steps__nav",c.innerHTML='<button type="button" class="fw-form-steps__back btn"></button><button type="button" class="fw-form-steps__next '+d(w?w.className:"btn")+'"></button>',i&&i.parentNode?i.parentNode.insertBefore(c,i):r.appendChild(c);var b=c.querySelector(".fw-form-steps__back"),h=c.querySelector(".fw-form-steps__next");function u(n,e){a=Math.max(0,Math.min(t.length-1,n)),t.forEach(function(g,E){g.rows.forEach(function(A){A.hidden=E!==a})});var s=t[a],f=a===t.length-1;l.querySelector(".fw-form-steps__bar span").style.width=Math.round((a+1)/t.length*100)+"%";var q=p(r.hasAttribute("data-fw-conversational")?"question":"step").replace("%1$d",a+1).replace("%2$d",t.length);if(l.querySelector(".fw-form-steps__label").innerHTML=d(q)+(s.title?' <span class="fw-form-steps__title">'+d(s.title)+"</span>":""),b.hidden=a===0,b.textContent=s.back||p("back"),h.hidden=f,h.textContent=s.next||p("next"),i&&(i.hidden=!f),r.setAttribute("data-step",String(a+1)),e){var _=l.querySelector(".fw-form-steps__label");try{_.focus({preventScroll:!0})}catch{_.focus()}l.getBoundingClientRect().top<0&&l.scrollIntoView&&l.scrollIntoView({block:"start",behavior:"smooth"})}}function m(n){for(var e=0;e<t.length;e++)for(var s=0;s<t[e].rows.length;s++)if(t[e].rows[s].contains(n))return e;return-1}h.addEventListener("click",function(){var n=S(t[a].rows).filter(function(e){return e.checkValidity&&!e.checkValidity()})[0];if(n){n.reportValidity();return}u(a+1,!0)}),b.addEventListener("click",function(){u(a-1,!0)});function y(){var n=r.querySelector('[aria-invalid="true"]'),e=n?m(n):-1;e>=0&&u(e,!1)}r.addEventListener("fw-forms:errors",y),r.addEventListener("fw-forms:sent",function(){u(0,!1)}),r.addEventListener("click",function(n){var e=n.target.closest&&n.target.closest('.fw-form-error-summary a[href^="#"]');if(e){var s=document.getElementById(e.getAttribute("href").slice(1)),f=s?m(s):-1;f>=0&&f!==a&&u(f,!1)}}),u(0,!1),y()}function v(){Array.prototype.forEach.call(document.querySelectorAll("form[data-fw-ext-forms-type]"),x)}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",v):v()})();
;
(function(){"use strict";function g(e){var a=window.fwFormsSubmit&&window.fwFormsSubmit.i18n,t={up:"Move %s up",down:"Move %s down",moved:"%1$s is now number %2$d",left:"%d places left",oneLeft:"1 place left",full:"full",orType:"Or type your full name to sign"};return a&&a[e]||t[e]}function S(e){if(!e.__fwRange){e.__fwRange=!0;var a=e.parentNode.querySelector(".field-range__value"),t=function(){var r=(e.getAttribute("data-prefix")||"")+e.value+" "+(e.getAttribute("data-suffix")||"");r=r.trim(),a&&(a.textContent=r),e.setAttribute("aria-valuetext",r)};e.addEventListener("input",t),t()}}function _(e){if(e.__fwRanking)return;e.__fwRanking=!0;var a=e.querySelector(".field-ranking__list"),t=document.createElement("p");t.className="screen-reader-text",t.setAttribute("aria-live","polite"),e.appendChild(t),e.classList.add("field-ranking--js");function r(){Array.prototype.forEach.call(a.children,function(i,n){i.querySelector("select").value=String(n+1),i.querySelector(".field-ranking__up").disabled=n===0,i.querySelector(".field-ranking__down").disabled=n===a.children.length-1})}Array.prototype.forEach.call(a.children,function(i){var n=i.querySelector(".field-ranking__text").textContent.trim(),o=document.createElement("span");o.className="field-ranking__moves",o.innerHTML='<button type="button" class="field-ranking__up" aria-label=""><span aria-hidden="true">&#8593;</span></button><button type="button" class="field-ranking__down" aria-label=""><span aria-hidden="true">&#8595;</span></button>',o.querySelector(".field-ranking__up").setAttribute("aria-label",g("up").replace("%s",n)),o.querySelector(".field-ranking__down").setAttribute("aria-label",g("down").replace("%s",n)),i.appendChild(o),o.addEventListener("click",function(l){var c=l.target.closest("button");if(c){c.classList.contains("field-ranking__up")&&i.previousElementSibling?a.insertBefore(i,i.previousElementSibling):c.classList.contains("field-ranking__down")&&i.nextElementSibling&&a.insertBefore(i.nextElementSibling,i),r(),c.disabled?i.querySelector("button:not([disabled])").focus():c.focus();var p=Array.prototype.indexOf.call(a.children,i)+1;t.textContent=g("moved").replace("%1$s",n).replace("%2$d",p)}})}),r()}function E(e){if(e.__fwRepeat)return;e.__fwRepeat=!0;var a=e.querySelector(".field-repeater__rows"),t=e.querySelector("template[data-fw-repeat-template]"),r=e.querySelector("[data-fw-repeat-add]"),i=e.querySelector("[data-fw-repeat-live]"),n=e.getAttribute("data-name"),o=parseInt(e.getAttribute("data-min"),10)||0,l=parseInt(e.getAttribute("data-max"),10)||1,c=t?(t.content.querySelector("[data-fw-repeat-title]")||{textContent:""}).textContent.replace(/\s*\d+\s*$/,""):"",p=n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");function y(){var u=a.querySelectorAll("[data-fw-repeat-row]");Array.prototype.forEach.call(u,function(f,v){var d=f.querySelector("[data-fw-repeat-title]");d&&(d.textContent=(c+" "+(v+1)).trim()),Array.prototype.forEach.call(f.querySelectorAll("input"),function(m,k){m.name=m.name.replace(new RegExp("^"+p+"\\[\\d+\\]"),n+"["+v+"]");var C=e.id||(e.id="fw-rep-"+Math.random().toString(36).slice(2,8));m.id=C+"-"+v+"-"+k;var w=m.closest("label");w&&w.setAttribute("for",m.id)});var s=f.querySelector("[data-fw-repeat-remove]");s&&(s.hidden=u.length<=Math.max(1,o))}),r.hidden=u.length>=l}r.addEventListener("click",function(){if(!(!t||a.querySelectorAll("[data-fw-repeat-row]").length>=l)){var u=t.content.firstElementChild.cloneNode(!0);a.appendChild(u),y();var f=u.querySelector("input");f&&f.focus(),i&&(i.textContent=(u.querySelector("[data-fw-repeat-title]")||{textContent:""}).textContent)}}),a.addEventListener("click",function(u){var f=u.target.closest&&u.target.closest("[data-fw-repeat-remove]");if(f){var v=f.closest("[data-fw-repeat-row]"),d=v.previousElementSibling;v.parentNode.removeChild(v),y(),(d?d.querySelector("input"):r).focus()}}),e.closest("form")&&e.closest("form").addEventListener("fw-forms:sent",function(){Array.prototype.slice.call(a.querySelectorAll("[data-fw-repeat-row]"),Math.max(1,o)).forEach(function(u){u.parentNode.removeChild(u)}),y()}),y()}function A(e){if(e.__fwPipe)return;e.__fwPipe=!0;var a={};Array.prototype.forEach.call(e.querySelectorAll("input[name], select[name], textarea[name]"),function(n){a[n.name.replace(/\[.*$/,"")]=!0});var t=[];if(Array.prototype.forEach.call(e.querySelectorAll("label, legend, .field-section__title, .field-section__text, .field-info, .header.title"),function(n){for(var o=document.createTreeWalker(n,NodeFilter.SHOW_TEXT,null),l=o.nextNode();l;l=o.nextNode()){var c=l.nodeValue.match(/\{([a-z0-9_\-]+)\}/gi);c&&c.some(function(p){return a[p.slice(1,-1)]})&&t.push({node:l,tpl:l.nodeValue})}}),!t.length)return;function r(n){var o=[];return Array.prototype.forEach.call(e.querySelectorAll('[name="'+n+'"], [name^="'+n+'["]'),function(l){if(!((l.type==="checkbox"||l.type==="radio")&&!l.checked)&&l.type!=="hidden"){var c=String(l.value||"").trim();c!==""&&o.push(c)}}),o.join(" ")}function i(){t.forEach(function(n){n.node.nodeValue=n.tpl.replace(/\{([a-z0-9_\-]+)\}/gi,function(o,l){return a[l]?r(l):o}).replace(/\s+([,.!?])/g,"$1").replace(/\s{2,}/g," ")})}e.addEventListener("input",i),e.addEventListener("change",i),i()}function q(e){if(!e.__fwSeats){e.__fwSeats=!0;var a={};try{a=JSON.parse(e.getAttribute("data-fw-seats")||"{}")}catch{return}var t=function(r){return r.left<=0?g("full"):r.left===1?g("oneLeft"):g("left").replace("%d",r.left)};Array.prototype.forEach.call(e.querySelectorAll('input[type="radio"], input[type="checkbox"], option'),function(r){var i=a[r.value];if(i){var n=" ("+t(i)+")";if(r.tagName==="OPTION")r.textContent+=n;else{var o=r.closest("label")||r.id&&e.querySelector('label[for="'+r.id+'"]');if(o){var l=document.createElement("span");l.className="fw-form-seats"+(i.left<=0?" is-full":""),l.textContent=n,o.appendChild(l)}}i.left<=0&&(r.disabled=!0,(r.checked||r.selected)&&(r.checked=!1,r.selected=!1))}})}}function b(e){if(e.__fwSig)return;e.__fwSig=!0;var a=e.querySelector("[data-fw-signature-pad]"),t=a&&a.querySelector("canvas"),r=e.querySelector("[data-fw-signature-image]");if(!t||!t.getContext||!r)return;a.hidden=!1;var i=e.querySelector("[data-fw-signature-typed-label]");i&&(i.textContent=g("orType"));var n=t.getContext("2d"),o=!1,l=!1,c=null,p=Math.max(1,window.devicePixelRatio||1);function y(){var d=t.clientWidth||600,s=t.clientHeight||180;t.width=Math.round(d*p),t.height=Math.round(s*p),n.setTransform(p,0,0,p,0,0),n.lineWidth=2.2,n.lineCap="round",n.lineJoin="round",n.strokeStyle=getComputedStyle(e).color||"#111",l=!1,r.value=""}y();function u(d){var s=t.getBoundingClientRect();return{x:d.clientX-s.left,y:d.clientY-s.top}}t.addEventListener("pointerdown",function(d){o=!0,c=u(d),t.setPointerCapture(d.pointerId),d.preventDefault()}),t.addEventListener("pointermove",function(d){if(o){var s=u(d);n.beginPath(),n.moveTo(c.x,c.y),n.lineTo(s.x,s.y),n.stroke(),c=s,l=!0}});var f=function(){o&&(o=!1,l&&(r.value=t.toDataURL("image/png"),r.dispatchEvent(new Event("change",{bubbles:!0}))))};t.addEventListener("pointerup",f),t.addEventListener("pointercancel",f),e.querySelector("[data-fw-signature-clear]").addEventListener("click",function(){y()});var v=e.closest("form");v&&v.addEventListener("fw-forms:sent",function(){y()})}function h(e){e=e||document,Array.prototype.forEach.call(e.querySelectorAll("[data-fw-signature]"),b),Array.prototype.forEach.call(e.querySelectorAll("[data-fw-seats]"),q),Array.prototype.forEach.call(e.querySelectorAll('.wrap-forms input[type="range"]'),S),Array.prototype.forEach.call(e.querySelectorAll("[data-fw-ranking]"),_),Array.prototype.forEach.call(e.querySelectorAll("[data-fw-repeater]"),E),Array.prototype.forEach.call(e.querySelectorAll("form[data-fw-ext-forms-type]"),A),Array.prototype.forEach.call(e.querySelectorAll(".wrap-forms :is(.field-text, .field-textarea) > :is(input, textarea)"),function(a){a.getAttribute("placeholder")||a.setAttribute("placeholder"," ")})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",function(){h()}):h(),document.addEventListener("fw-forms:sent",function(e){setTimeout(function(){Array.prototype.forEach.call((e.target||document).querySelectorAll('input[type="range"]'),function(a){a.dispatchEvent(new Event("input"))})},0)})})();
;