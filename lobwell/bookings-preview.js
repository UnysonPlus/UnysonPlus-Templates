/* Static preview of a template with Bookings: there is no WordPress behind this copy, so the booking calendar's three
   questions are answered here, in the browser, from each bookable's weekly times and prices (export-static.mjs writes them in
   below, read from the template's subsite). Only GET .../wp-json/fw-bookings/v1/(availability|quote|choices) is answered;
   everything else goes to the real fetch, and the form still does not send. tools/check-bookings-shim.mjs compares these
   answers with the subsite's before every export. Written into site/<slug>/ only, never into a package or a subsite. */
(function (D) {
	var pad = function (n) { return (n < 10 ? '0' : '') + n; };
	var ymd = function (d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
	var parse = function (s) { var p = s.split('-'); return new Date(+p[0], p[1] - 1, +p[2]); };
	var money = function (x) { return D.money.symbol + (Math.round(x * 100) % 100 ? x.toFixed(D.money.decimals) : String(Math.round(x))); };
	var DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
	var clock = function (t) { var h = +t.slice(0, 2), m = t.slice(3); return (h % 12 || 12) + ':' + m + ' ' + (h < 12 ? 'am' : 'pm'); };
	var longDate = function (d) { return DOW[d.getDay()] + ' ' + d.getDate() + ' ' + MON[d.getMonth()] + ' ' + d.getFullYear(); };

	// The slots of one bookable on one day: none before today + lead time, none past the horizon.
	function slots(b, day, now) {
		var d = parse(day), today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
		if (d < today || (d - today) / 864e5 > b.horizon) { return []; }
		var list = b.week[d.getDay()] || [], first = new Date(now.getTime() + b.lead * 36e5);
		return list.filter(function (s) { var p = s.t.split(':'); return new Date(d.getFullYear(), d.getMonth(), d.getDate(), +p[0], +p[1]) >= first; })
			.map(function (s) { return { t: s.t, end: s.end, left: b.units }; });
	}
	function price(b, guests, extras) {
		var rows = [], base = b.perPerson ? b.price * guests : b.price, total = base;
		rows.push({ label: 'Price', note: '', amount: money(base) });
		(extras || []).forEach(function (k) {
			var e = b.extras[k]; if (!e) { return; }
			var n = e.per === 'person' ? guests : 1, x = e.price * n; total += x;
			rows.push({ label: e.name + (n > 1 ? ' \u00d7 ' + n : ''), note: '', amount: money(x) });
		});
		return { rows: rows, total: total, names: (extras || []).filter(function (k) { return b.extras[k]; }).map(function (k) { var e = b.extras[k], n = e.per === 'person' ? guests : 1; return e.name + (n > 1 ? ' \u00d7 ' + n : ''); }) };
	}
	var NOT = { ok: false, message: 'That time is not available. Please choose another.' };
	function pick(b, q, now) {
		var s = slots(b, q.date, now).filter(function (x) { return x.t === q.time; })[0];
		return s && (+q.guests || 1) <= b.maxGuests ? s : null;
	}

	// The answer for one address, or null when it is not one of ours.
	function answer(url, now) {
		var u = new URL(url, 'https://x.invalid/'), m = u.pathname.match(/\/wp-json\/fw-bookings\/v1\/(availability|quote|choices)$/);
		if (!m) { return null; }
		var q = {}; u.searchParams.forEach(function (v, k) { q[k] = v; });
		var guests = +q.guests || 1, extras = q.extras ? q.extras.split(',') : [];
		if (m[1] === 'availability') {
			var b = D.bookables[q.bookable], days = {};
			if (!b) { return { mode: 'slots', days: {} }; }
			for (var d = parse(q.from); d <= parse(q.to); d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1)) {
				var list = slots(b, ymd(d), now); if (list.length) { days[ymd(d)] = list; }
			}
			return { mode: 'slots', days: days };
		}
		if (m[1] === 'quote') {
			var bq = D.bookables[q.bookable], s = bq && pick(bq, q, now);
			if (!s) { return NOT; }
			var p = price(bq, guests, extras);
			return { ok: true, quote: { rows: p.rows, total: money(p.total), raw: p.total, deposit: '' },
				label: bq.title + ': ' + longDate(parse(q.date)) + ', ' + clock(s.t) + ' to ' + clock(s.end) + ', ' + guests + (guests === 1 ? ' guest' : ' guests') + (p.names.length ? ', ' + p.names.join(', ') : '') + ', ' + money(p.total) };
		}
		return { choices: (q.ids || '').split(',').filter(Boolean).map(function (id) {
			var bc = D.bookables[id], sc = bc && pick(bc, q, now);
			return sc ? { id: +id, ok: true, total: money(price(bc, guests, []).total) } : { id: +id, ok: false, message: NOT.message };
		}) };
	}

	if (typeof window === 'undefined') { module.exports = answer; return; } // tools/check-bookings-shim.mjs
	// The page was saved on export day: the calendar must count from the visitor's today.
	var today = ymd(new Date());
	Array.prototype.forEach.call(document.querySelectorAll('[data-fw-bk]'), function (el) {
		el.setAttribute('data-fw-bk', el.getAttribute('data-fw-bk').replace(/"today":"\d{4}-\d{2}-\d{2}"/g, '"today":"' + today + '"'));
	});
	var real = window.fetch.bind(window);
	window.fetch = function (input, init) {
		var url = typeof input === 'string' ? input : input && input.url, method = ((init && init.method) || (input && input.method) || 'GET').toUpperCase();
		var a = method === 'GET' && url ? answer(url, new Date()) : null;
		if (!a) { return real(input, init); }
		return Promise.resolve(new Response(JSON.stringify(a), { status: 200, headers: { 'Content-Type': 'application/json' } }));
	};
})({"bookables":{"17":{"title":"Padel court","units":6,"price":40,"perPerson":false,"lead":1,"horizon":14,"maxGuests":4,"extras":{"racket-hire":{"name":"Racket hire","price":3,"per":"person"},"new-balls":{"name":"New balls","price":6,"per":"booking"}},"week":{"0":[{"t":"06:30","end":"08:00"},{"t":"08:00","end":"09:30"},{"t":"09:30","end":"11:00"},{"t":"11:00","end":"12:30"},{"t":"12:30","end":"14:00"},{"t":"14:00","end":"15:30"},{"t":"15:30","end":"17:00"},{"t":"17:00","end":"18:30"},{"t":"18:30","end":"20:00"},{"t":"20:00","end":"21:30"},{"t":"21:30","end":"23:00"}],"1":[{"t":"06:30","end":"08:00"},{"t":"08:00","end":"09:30"},{"t":"09:30","end":"11:00"},{"t":"11:00","end":"12:30"},{"t":"12:30","end":"14:00"},{"t":"14:00","end":"15:30"},{"t":"15:30","end":"17:00"},{"t":"17:00","end":"18:30"},{"t":"18:30","end":"20:00"},{"t":"20:00","end":"21:30"},{"t":"21:30","end":"23:00"}],"2":[{"t":"06:30","end":"08:00"},{"t":"08:00","end":"09:30"},{"t":"09:30","end":"11:00"},{"t":"11:00","end":"12:30"},{"t":"12:30","end":"14:00"},{"t":"14:00","end":"15:30"},{"t":"15:30","end":"17:00"},{"t":"17:00","end":"18:30"},{"t":"18:30","end":"20:00"},{"t":"20:00","end":"21:30"},{"t":"21:30","end":"23:00"}],"3":[{"t":"06:30","end":"08:00"},{"t":"08:00","end":"09:30"},{"t":"09:30","end":"11:00"},{"t":"11:00","end":"12:30"},{"t":"12:30","end":"14:00"},{"t":"14:00","end":"15:30"},{"t":"15:30","end":"17:00"},{"t":"17:00","end":"18:30"},{"t":"18:30","end":"20:00"},{"t":"20:00","end":"21:30"},{"t":"21:30","end":"23:00"}],"4":[{"t":"06:30","end":"08:00"},{"t":"08:00","end":"09:30"},{"t":"09:30","end":"11:00"},{"t":"11:00","end":"12:30"},{"t":"12:30","end":"14:00"},{"t":"14:00","end":"15:30"},{"t":"15:30","end":"17:00"},{"t":"17:00","end":"18:30"},{"t":"18:30","end":"20:00"},{"t":"20:00","end":"21:30"},{"t":"21:30","end":"23:00"}],"5":[{"t":"06:30","end":"08:00"},{"t":"08:00","end":"09:30"},{"t":"09:30","end":"11:00"},{"t":"11:00","end":"12:30"},{"t":"12:30","end":"14:00"},{"t":"14:00","end":"15:30"},{"t":"15:30","end":"17:00"},{"t":"17:00","end":"18:30"},{"t":"18:30","end":"20:00"},{"t":"20:00","end":"21:30"},{"t":"21:30","end":"23:00"}],"6":[{"t":"06:30","end":"08:00"},{"t":"08:00","end":"09:30"},{"t":"09:30","end":"11:00"},{"t":"11:00","end":"12:30"},{"t":"12:30","end":"14:00"},{"t":"14:00","end":"15:30"},{"t":"15:30","end":"17:00"},{"t":"17:00","end":"18:30"},{"t":"18:30","end":"20:00"},{"t":"20:00","end":"21:30"},{"t":"21:30","end":"23:00"}]}},"18":{"title":"Clay tennis court","units":4,"price":18,"perPerson":false,"lead":1,"horizon":14,"maxGuests":4,"extras":{"racket-hire":{"name":"Racket hire","price":3,"per":"person"},"ball-machine":{"name":"Ball machine","price":8,"per":"booking"}},"week":{"0":[{"t":"07:00","end":"08:00"},{"t":"08:00","end":"09:00"},{"t":"09:00","end":"10:00"},{"t":"10:00","end":"11:00"},{"t":"11:00","end":"12:00"},{"t":"12:00","end":"13:00"},{"t":"13:00","end":"14:00"},{"t":"14:00","end":"15:00"},{"t":"15:00","end":"16:00"},{"t":"16:00","end":"17:00"},{"t":"17:00","end":"18:00"},{"t":"18:00","end":"19:00"},{"t":"19:00","end":"20:00"},{"t":"20:00","end":"21:00"}],"1":[{"t":"07:00","end":"08:00"},{"t":"08:00","end":"09:00"},{"t":"09:00","end":"10:00"},{"t":"10:00","end":"11:00"},{"t":"11:00","end":"12:00"},{"t":"12:00","end":"13:00"},{"t":"13:00","end":"14:00"},{"t":"14:00","end":"15:00"},{"t":"15:00","end":"16:00"},{"t":"16:00","end":"17:00"},{"t":"17:00","end":"18:00"},{"t":"18:00","end":"19:00"},{"t":"19:00","end":"20:00"},{"t":"20:00","end":"21:00"}],"2":[{"t":"07:00","end":"08:00"},{"t":"08:00","end":"09:00"},{"t":"09:00","end":"10:00"},{"t":"10:00","end":"11:00"},{"t":"11:00","end":"12:00"},{"t":"12:00","end":"13:00"},{"t":"13:00","end":"14:00"},{"t":"14:00","end":"15:00"},{"t":"15:00","end":"16:00"},{"t":"16:00","end":"17:00"},{"t":"17:00","end":"18:00"},{"t":"18:00","end":"19:00"},{"t":"19:00","end":"20:00"},{"t":"20:00","end":"21:00"}],"3":[{"t":"07:00","end":"08:00"},{"t":"08:00","end":"09:00"},{"t":"09:00","end":"10:00"},{"t":"10:00","end":"11:00"},{"t":"11:00","end":"12:00"},{"t":"12:00","end":"13:00"},{"t":"13:00","end":"14:00"},{"t":"14:00","end":"15:00"},{"t":"15:00","end":"16:00"},{"t":"16:00","end":"17:00"},{"t":"17:00","end":"18:00"},{"t":"18:00","end":"19:00"},{"t":"19:00","end":"20:00"},{"t":"20:00","end":"21:00"}],"4":[{"t":"07:00","end":"08:00"},{"t":"08:00","end":"09:00"},{"t":"09:00","end":"10:00"},{"t":"10:00","end":"11:00"},{"t":"11:00","end":"12:00"},{"t":"12:00","end":"13:00"},{"t":"13:00","end":"14:00"},{"t":"14:00","end":"15:00"},{"t":"15:00","end":"16:00"},{"t":"16:00","end":"17:00"},{"t":"17:00","end":"18:00"},{"t":"18:00","end":"19:00"},{"t":"19:00","end":"20:00"},{"t":"20:00","end":"21:00"}],"5":[{"t":"07:00","end":"08:00"},{"t":"08:00","end":"09:00"},{"t":"09:00","end":"10:00"},{"t":"10:00","end":"11:00"},{"t":"11:00","end":"12:00"},{"t":"12:00","end":"13:00"},{"t":"13:00","end":"14:00"},{"t":"14:00","end":"15:00"},{"t":"15:00","end":"16:00"},{"t":"16:00","end":"17:00"},{"t":"17:00","end":"18:00"},{"t":"18:00","end":"19:00"},{"t":"19:00","end":"20:00"},{"t":"20:00","end":"21:00"}],"6":[{"t":"07:00","end":"08:00"},{"t":"08:00","end":"09:00"},{"t":"09:00","end":"10:00"},{"t":"10:00","end":"11:00"},{"t":"11:00","end":"12:00"},{"t":"12:00","end":"13:00"},{"t":"13:00","end":"14:00"},{"t":"14:00","end":"15:00"},{"t":"15:00","end":"16:00"},{"t":"16:00","end":"17:00"},{"t":"17:00","end":"18:00"},{"t":"18:00","end":"19:00"},{"t":"19:00","end":"20:00"},{"t":"20:00","end":"21:00"}]}}},"money":{"currency":"GBP","symbol":"£","decimals":2}});
