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
(function(){"use strict";function c(e){return String(e??"").trim().toLowerCase()}function p(e,t){for(var n=[],o=e.querySelectorAll('[name="'+t+'"], [name="'+t+'[]"]'),u=0;u<o.length;u++){var r=o[u];if(r.type==="checkbox"||r.type==="radio")r.checked&&n.push(c(r.value));else if(r.tagName==="SELECT"&&r.multiple)for(var i=0;i<r.options.length;i++)r.options[i].selected&&n.push(c(r.options[i].value));else{var a=c(r.value);a!==""&&n.push(a)}}return n}function h(e,t){var n=t.length>0;switch(e.op){case"empty":return!n;case"not_empty":return n;case"is":return t.indexOf(e.value)!==-1;case"is_not":return t.indexOf(e.value)===-1;case"contains":return e.value!==""&&t.some(function(o){return o.indexOf(e.value)!==-1})}return!0}function f(e,t){var n=e.querySelector('[name="'+t+'"], [name="'+t+'[]"]');return n?n.closest('[class*="fw-col-"]')||n.parentElement:null}function m(e){var t=e.querySelector("script.fw-form-conditions");if(!t)return;var n;try{n=JSON.parse(t.textContent)}catch{return}var o=Object.keys(n);if(!o.length)return;function u(){for(var r=0;r<3;r++)o.forEach(function(i){var a=n[i],s=f(e,i);if(s){var l=f(e,a.field),y=!!(l&&l.hidden),v=y?a.op==="is_not"||a.op==="empty":h(a,p(e,a.field));s.hidden=!v,s.setAttribute("aria-hidden",v?"false":"true")}})}e.addEventListener("input",u),e.addEventListener("change",u),u()}function d(){for(var e=document.querySelectorAll("form"),t=0;t<e.length;t++)m(e[t])}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",d):d()})();
;
(function(){"use strict";function s(t){var o=window.fwFormsSubmit&&window.fwFormsSubmit.i18n,n={next:"Next",back:"Back"};return o&&o[t]||n[t]}function u(t){return!!t.querySelector('input:not([type="hidden"]):not([name^="fw_"]), select, textarea, .field-section, .field-captcha')}function p(t){if(!t.__fwConv){var o=t.closest('[data-fw-layout="conversational"]'),n=t.querySelector(".wrap-forms");if(!(!o||!n)){t.__fwConv=!0,t.setAttribute("data-fw-conversational","1");var l=n.firstElementChild&&n.firstElementChild.className||"fw-row",f=[],i=[];Array.prototype.slice.call(n.children).forEach(function(e){if(e.querySelector(".header.title")&&!i.length){f.push(e);return}Array.prototype.slice.call(e.children).forEach(function(a){if(!a.querySelector(".fw-form-step-break")){if(!u(a)&&i.length){i[i.length-1].push(a);return}i.push([a])}}),e.parentNode.removeChild(e)}),i.forEach(function(e,a){if(a>0){var r=document.createElement("div");r.className=l,r.innerHTML='<div class="fw-form-step-break" data-title="" data-next="" data-back=""></div>',r.firstChild.setAttribute("data-next",s("next")),r.firstChild.setAttribute("data-back",s("back")),n.appendChild(r)}var c=document.createElement("div");c.className=l+" fw-form-question",e.forEach(function(h){c.appendChild(h)}),n.appendChild(c)}),f.reverse().forEach(function(e){n.insertBefore(e,n.firstChild)}),t.addEventListener("keydown",function(e){if(!(e.key!=="Enter"||e.isComposing)){var a=e.target;if(!(!a||a.tagName==="TEXTAREA"||a.tagName==="BUTTON"||a.type==="submit")){var r=t.querySelector(".fw-form-steps__next");r&&!r.hidden&&(e.preventDefault(),r.click())}}})}}}function d(){Array.prototype.forEach.call(document.querySelectorAll('[data-fw-layout="conversational"] form[data-fw-ext-forms-type]'),p)}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",d):d()})();
;
(function(){"use strict";function d(r){var o=document.createElement("div");return o.textContent=r==null?"":String(r),o.innerHTML}function p(r){var o=window.fwFormsSubmit&&window.fwFormsSubmit.i18n,t={step:"Step %1$d of %2$d",question:"Question %1$d of %2$d",next:"Next",back:"Back"};return o&&o[r]||t[r]}function S(r){var o=[];return r.forEach(function(t){Array.prototype.forEach.call(t.querySelectorAll("input, select, textarea"),function(a){if(!(a.type==="hidden"||a.disabled)){var i=a.closest('[class*="fw-col-"]');i&&(i.hidden||getComputedStyle(i).display==="none")||o.push(a)}})}),o}function x(r){if(r.__fwSteps)return;var o=r.querySelector(".wrap-forms");if(!o||!o.querySelector(".fw-form-step-break"))return;r.__fwSteps=!0;var t=[{rows:[],title:"",next:"",back:""}];if(Array.prototype.forEach.call(o.children,function(n){var e=n.querySelector(".fw-form-step-break");if(e){t[t.length-1].next=e.getAttribute("data-next")||"",t.push({rows:[],title:e.getAttribute("data-title")||"",next:"",back:e.getAttribute("data-back")||""}),n.hidden=!0;return}n.querySelector(".header.title")&&t.length===1&&!t[0].rows.length||t[t.length-1].rows.push(n)}),t=t.filter(function(n,e){return n.rows.length||e===0}),t.length<2)return;var a=0,i=r.querySelector(".sc-cf-submit")||(r.querySelector('[type="submit"]')||{}).parentNode,w=r.querySelector('[type="submit"]'),l=document.createElement("div");l.className="fw-form-steps",l.innerHTML='<div class="fw-form-steps__bar" aria-hidden="true"><span></span></div><p class="fw-form-steps__label" tabindex="-1" aria-live="polite"></p>';var k=t[0].rows[0];o.insertBefore(l,k||o.firstChild);var c=document.createElement("div");c.className="fw-form-steps__nav",c.innerHTML='<button type="button" class="fw-form-steps__back btn"></button><button type="button" class="fw-form-steps__next '+d(w?w.className:"btn")+'"></button>',i&&i.parentNode?i.parentNode.insertBefore(c,i):r.appendChild(c);var b=c.querySelector(".fw-form-steps__back"),h=c.querySelector(".fw-form-steps__next");function u(n,e){a=Math.max(0,Math.min(t.length-1,n)),t.forEach(function(g,E){g.rows.forEach(function(A){A.hidden=E!==a})});var s=t[a],f=a===t.length-1;l.querySelector(".fw-form-steps__bar span").style.width=Math.round((a+1)/t.length*100)+"%";var q=p(r.hasAttribute("data-fw-conversational")?"question":"step").replace("%1$d",a+1).replace("%2$d",t.length);if(l.querySelector(".fw-form-steps__label").innerHTML=d(q)+(s.title?' <span class="fw-form-steps__title">'+d(s.title)+"</span>":""),b.hidden=a===0,b.textContent=s.back||p("back"),h.hidden=f,h.textContent=s.next||p("next"),i&&(i.hidden=!f),r.setAttribute("data-step",String(a+1)),e){var _=l.querySelector(".fw-form-steps__label");try{_.focus({preventScroll:!0})}catch{_.focus()}l.getBoundingClientRect().top<0&&l.scrollIntoView&&l.scrollIntoView({block:"start",behavior:"smooth"})}}function m(n){for(var e=0;e<t.length;e++)for(var s=0;s<t[e].rows.length;s++)if(t[e].rows[s].contains(n))return e;return-1}h.addEventListener("click",function(){var n=S(t[a].rows).filter(function(e){return e.checkValidity&&!e.checkValidity()})[0];if(n){n.reportValidity();return}u(a+1,!0)}),b.addEventListener("click",function(){u(a-1,!0)});function y(){var n=r.querySelector('[aria-invalid="true"]'),e=n?m(n):-1;e>=0&&u(e,!1)}r.addEventListener("fw-forms:errors",y),r.addEventListener("fw-forms:sent",function(){u(0,!1)}),r.addEventListener("click",function(n){var e=n.target.closest&&n.target.closest('.fw-form-error-summary a[href^="#"]');if(e){var s=document.getElementById(e.getAttribute("href").slice(1)),f=s?m(s):-1;f>=0&&f!==a&&u(f,!1)}}),u(0,!1),y()}function v(){Array.prototype.forEach.call(document.querySelectorAll("form[data-fw-ext-forms-type]"),x)}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",v):v()})();
;
(function(){"use strict";function g(e){var a=window.fwFormsSubmit&&window.fwFormsSubmit.i18n,t={up:"Move %s up",down:"Move %s down",moved:"%1$s is now number %2$d",left:"%d places left",oneLeft:"1 place left",full:"full",orType:"Or type your full name to sign"};return a&&a[e]||t[e]}function S(e){if(!e.__fwRange){e.__fwRange=!0;var a=e.parentNode.querySelector(".field-range__value"),t=function(){var r=(e.getAttribute("data-prefix")||"")+e.value+" "+(e.getAttribute("data-suffix")||"");r=r.trim(),a&&(a.textContent=r),e.setAttribute("aria-valuetext",r)};e.addEventListener("input",t),t()}}function _(e){if(e.__fwRanking)return;e.__fwRanking=!0;var a=e.querySelector(".field-ranking__list"),t=document.createElement("p");t.className="screen-reader-text",t.setAttribute("aria-live","polite"),e.appendChild(t),e.classList.add("field-ranking--js");function r(){Array.prototype.forEach.call(a.children,function(i,n){i.querySelector("select").value=String(n+1),i.querySelector(".field-ranking__up").disabled=n===0,i.querySelector(".field-ranking__down").disabled=n===a.children.length-1})}Array.prototype.forEach.call(a.children,function(i){var n=i.querySelector(".field-ranking__text").textContent.trim(),o=document.createElement("span");o.className="field-ranking__moves",o.innerHTML='<button type="button" class="field-ranking__up" aria-label=""><span aria-hidden="true">&#8593;</span></button><button type="button" class="field-ranking__down" aria-label=""><span aria-hidden="true">&#8595;</span></button>',o.querySelector(".field-ranking__up").setAttribute("aria-label",g("up").replace("%s",n)),o.querySelector(".field-ranking__down").setAttribute("aria-label",g("down").replace("%s",n)),i.appendChild(o),o.addEventListener("click",function(l){var c=l.target.closest("button");if(c){c.classList.contains("field-ranking__up")&&i.previousElementSibling?a.insertBefore(i,i.previousElementSibling):c.classList.contains("field-ranking__down")&&i.nextElementSibling&&a.insertBefore(i.nextElementSibling,i),r(),c.disabled?i.querySelector("button:not([disabled])").focus():c.focus();var p=Array.prototype.indexOf.call(a.children,i)+1;t.textContent=g("moved").replace("%1$s",n).replace("%2$d",p)}})}),r()}function E(e){if(e.__fwRepeat)return;e.__fwRepeat=!0;var a=e.querySelector(".field-repeater__rows"),t=e.querySelector("template[data-fw-repeat-template]"),r=e.querySelector("[data-fw-repeat-add]"),i=e.querySelector("[data-fw-repeat-live]"),n=e.getAttribute("data-name"),o=parseInt(e.getAttribute("data-min"),10)||0,l=parseInt(e.getAttribute("data-max"),10)||1,c=t?(t.content.querySelector("[data-fw-repeat-title]")||{textContent:""}).textContent.replace(/\s*\d+\s*$/,""):"",p=n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");function y(){var u=a.querySelectorAll("[data-fw-repeat-row]");Array.prototype.forEach.call(u,function(f,v){var d=f.querySelector("[data-fw-repeat-title]");d&&(d.textContent=(c+" "+(v+1)).trim()),Array.prototype.forEach.call(f.querySelectorAll("input"),function(m,k){m.name=m.name.replace(new RegExp("^"+p+"\\[\\d+\\]"),n+"["+v+"]");var C=e.id||(e.id="fw-rep-"+Math.random().toString(36).slice(2,8));m.id=C+"-"+v+"-"+k;var w=m.closest("label");w&&w.setAttribute("for",m.id)});var s=f.querySelector("[data-fw-repeat-remove]");s&&(s.hidden=u.length<=Math.max(1,o))}),r.hidden=u.length>=l}r.addEventListener("click",function(){if(!(!t||a.querySelectorAll("[data-fw-repeat-row]").length>=l)){var u=t.content.firstElementChild.cloneNode(!0);a.appendChild(u),y();var f=u.querySelector("input");f&&f.focus(),i&&(i.textContent=(u.querySelector("[data-fw-repeat-title]")||{textContent:""}).textContent)}}),a.addEventListener("click",function(u){var f=u.target.closest&&u.target.closest("[data-fw-repeat-remove]");if(f){var v=f.closest("[data-fw-repeat-row]"),d=v.previousElementSibling;v.parentNode.removeChild(v),y(),(d?d.querySelector("input"):r).focus()}}),e.closest("form")&&e.closest("form").addEventListener("fw-forms:sent",function(){Array.prototype.slice.call(a.querySelectorAll("[data-fw-repeat-row]"),Math.max(1,o)).forEach(function(u){u.parentNode.removeChild(u)}),y()}),y()}function A(e){if(e.__fwPipe)return;e.__fwPipe=!0;var a={};Array.prototype.forEach.call(e.querySelectorAll("input[name], select[name], textarea[name]"),function(n){a[n.name.replace(/\[.*$/,"")]=!0});var t=[];if(Array.prototype.forEach.call(e.querySelectorAll("label, legend, .field-section__title, .field-section__text, .field-info, .header.title"),function(n){for(var o=document.createTreeWalker(n,NodeFilter.SHOW_TEXT,null),l=o.nextNode();l;l=o.nextNode()){var c=l.nodeValue.match(/\{([a-z0-9_\-]+)\}/gi);c&&c.some(function(p){return a[p.slice(1,-1)]})&&t.push({node:l,tpl:l.nodeValue})}}),!t.length)return;function r(n){var o=[];return Array.prototype.forEach.call(e.querySelectorAll('[name="'+n+'"], [name^="'+n+'["]'),function(l){if(!((l.type==="checkbox"||l.type==="radio")&&!l.checked)&&l.type!=="hidden"){var c=String(l.value||"").trim();c!==""&&o.push(c)}}),o.join(" ")}function i(){t.forEach(function(n){n.node.nodeValue=n.tpl.replace(/\{([a-z0-9_\-]+)\}/gi,function(o,l){return a[l]?r(l):o}).replace(/\s+([,.!?])/g,"$1").replace(/\s{2,}/g," ")})}e.addEventListener("input",i),e.addEventListener("change",i),i()}function q(e){if(!e.__fwSeats){e.__fwSeats=!0;var a={};try{a=JSON.parse(e.getAttribute("data-fw-seats")||"{}")}catch{return}var t=function(r){return r.left<=0?g("full"):r.left===1?g("oneLeft"):g("left").replace("%d",r.left)};Array.prototype.forEach.call(e.querySelectorAll('input[type="radio"], input[type="checkbox"], option'),function(r){var i=a[r.value];if(i){var n=" ("+t(i)+")";if(r.tagName==="OPTION")r.textContent+=n;else{var o=r.closest("label")||r.id&&e.querySelector('label[for="'+r.id+'"]');if(o){var l=document.createElement("span");l.className="fw-form-seats"+(i.left<=0?" is-full":""),l.textContent=n,o.appendChild(l)}}i.left<=0&&(r.disabled=!0,(r.checked||r.selected)&&(r.checked=!1,r.selected=!1))}})}}function b(e){if(e.__fwSig)return;e.__fwSig=!0;var a=e.querySelector("[data-fw-signature-pad]"),t=a&&a.querySelector("canvas"),r=e.querySelector("[data-fw-signature-image]");if(!t||!t.getContext||!r)return;a.hidden=!1;var i=e.querySelector("[data-fw-signature-typed-label]");i&&(i.textContent=g("orType"));var n=t.getContext("2d"),o=!1,l=!1,c=null,p=Math.max(1,window.devicePixelRatio||1);function y(){var d=t.clientWidth||600,s=t.clientHeight||180;t.width=Math.round(d*p),t.height=Math.round(s*p),n.setTransform(p,0,0,p,0,0),n.lineWidth=2.2,n.lineCap="round",n.lineJoin="round",n.strokeStyle=getComputedStyle(e).color||"#111",l=!1,r.value=""}y();function u(d){var s=t.getBoundingClientRect();return{x:d.clientX-s.left,y:d.clientY-s.top}}t.addEventListener("pointerdown",function(d){o=!0,c=u(d),t.setPointerCapture(d.pointerId),d.preventDefault()}),t.addEventListener("pointermove",function(d){if(o){var s=u(d);n.beginPath(),n.moveTo(c.x,c.y),n.lineTo(s.x,s.y),n.stroke(),c=s,l=!0}});var f=function(){o&&(o=!1,l&&(r.value=t.toDataURL("image/png"),r.dispatchEvent(new Event("change",{bubbles:!0}))))};t.addEventListener("pointerup",f),t.addEventListener("pointercancel",f),e.querySelector("[data-fw-signature-clear]").addEventListener("click",function(){y()});var v=e.closest("form");v&&v.addEventListener("fw-forms:sent",function(){y()})}function h(e){e=e||document,Array.prototype.forEach.call(e.querySelectorAll("[data-fw-signature]"),b),Array.prototype.forEach.call(e.querySelectorAll("[data-fw-seats]"),q),Array.prototype.forEach.call(e.querySelectorAll('.wrap-forms input[type="range"]'),S),Array.prototype.forEach.call(e.querySelectorAll("[data-fw-ranking]"),_),Array.prototype.forEach.call(e.querySelectorAll("[data-fw-repeater]"),E),Array.prototype.forEach.call(e.querySelectorAll("form[data-fw-ext-forms-type]"),A),Array.prototype.forEach.call(e.querySelectorAll(".wrap-forms :is(.field-text, .field-textarea) > :is(input, textarea)"),function(a){a.getAttribute("placeholder")||a.setAttribute("placeholder"," ")})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",function(){h()}):h(),document.addEventListener("fw-forms:sent",function(e){setTimeout(function(){Array.prototype.forEach.call((e.target||document).querySelectorAll('input[type="range"]'),function(a){a.dispatchEvent(new Event("input"))})},0)})})();
;
(function(){"use strict";var m=200,l=["height","padding-top","padding-bottom","margin-top","margin-bottom"];function f(t){t._slideTimer&&(clearTimeout(t._slideTimer),t._slideTimer=null),l.forEach(function(e){t.style.removeProperty(e)}),t.style.removeProperty("overflow"),t.style.removeProperty("transition"),t.style.removeProperty("box-sizing")}function g(){return l.map(function(t){return t+" "+m+"ms ease"}).join(", ")}function E(t){f(t),t.style.removeProperty("display");var e=window.getComputedStyle(t).display;e==="none"&&(e="block"),t.style.display=e;var n=window.getComputedStyle(t),b=t.getBoundingClientRect().height,y={height:b+"px","padding-top":n.paddingTop,"padding-bottom":n.paddingBottom,"margin-top":n.marginTop,"margin-bottom":n.marginBottom};t.style.boxSizing="border-box",t.style.overflow="hidden",l.forEach(function(o){t.style.setProperty(o,"0px")}),t.offsetHeight,t.style.transition=g(),l.forEach(function(o){t.style.setProperty(o,y[o])}),t._slideTimer=setTimeout(function(){f(t)},m)}function T(t){f(t);var e=window.getComputedStyle(t);t.style.boxSizing="border-box",t.style.overflow="hidden",t.style.height=t.getBoundingClientRect().height+"px",t.style.paddingTop=e.paddingTop,t.style.paddingBottom=e.paddingBottom,t.style.marginTop=e.marginTop,t.style.marginBottom=e.marginBottom,t.offsetHeight,t.style.transition=g(),l.forEach(function(n){t.style.setProperty(n,"0px")}),t._slideTimer=setTimeout(function(){t.style.display="none",f(t)},m)}function v(t){var e=t.closest(".accordion-item");return{item:e,bar:e?e.querySelector(".accordion-title"):null,content:e?e.querySelector(".accordion-content"):null}}function d(t){var e=v(t);return!!(e.bar&&e.bar.classList.contains("ui-state-active"))}function p(t,e){var n=v(t);!n.bar||!n.content||(n.bar.classList.add("ui-state-active"),t.setAttribute("aria-expanded","true"),e===!1?(n.content.style.removeProperty("display"),window.getComputedStyle(n.content).display==="none"&&(n.content.style.display="block")):E(n.content),n.content.setAttribute("aria-hidden","false"))}function c(t,e){var n=v(t);!n.bar||!n.content||(n.bar.classList.remove("ui-state-active"),t.setAttribute("aria-expanded","false"),e===!1?n.content.style.display="none":T(n.content),n.content.setAttribute("aria-hidden","true"))}function L(t){if(t.__fwAccordionReady)return;t.__fwAccordionReady=!0;var e=t.getAttribute("data-multiple-open")==="true",n=t.getAttribute("data-collapsible")==="true",b=t.getAttribute("data-initially-open")||"first",y=t.getAttribute("data-hash-linking")==="true",o=Array.prototype.slice.call(t.querySelectorAll(".accordion-trigger"));function w(){return o.filter(d)}if(b==="all"&&!e&&o.slice(1).forEach(function(i){c(i,!1)}),y){var S=(window.location.hash||"").replace(/^#/,"");if(S){var s=t.querySelector("#"+window.CSS.escape(S)),u=null;if(s&&s.classList.contains("accordion-trigger"))u=s;else if(s&&s.classList.contains("accordion-content")){var A=s.closest(".accordion-item");u=A?A.querySelector(".accordion-trigger"):null}u&&(e||w().forEach(function(i){c(i,!1)}),p(u,!1),setTimeout(function(){var i=u.closest(".accordion-item");i&&i.scrollIntoView({behavior:"smooth",block:"start"})},50))}}Array.prototype.forEach.call(t.querySelectorAll('[data-accordion-action="expand-all"]'),function(i){i.addEventListener("click",function(r){r.preventDefault(),o.forEach(function(a){d(a)||p(a,!0)})})}),Array.prototype.forEach.call(t.querySelectorAll('[data-accordion-action="collapse-all"]'),function(i){i.addEventListener("click",function(r){r.preventDefault(),o.forEach(function(a){d(a)&&c(a,!0)})})}),o.forEach(function(i){i.addEventListener("click",function(){var r=d(i);if(e){if(r&&!n&&w().length<=1)return;r?c(i,!0):p(i,!0)}else if(r){if(!n)return;c(i,!0)}else w().forEach(function(a){c(a,!0)}),p(i,!0);y&&d(i)&&i.id&&history.replaceState(null,"","#"+i.id)})})}function h(t){Array.prototype.forEach.call((t||document).querySelectorAll(".accordion"),L)}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",function(){h()}):h(),window.fwShortcodeInit=window.fwShortcodeInit||[],window.fwShortcodeInit.push(h)})();
;