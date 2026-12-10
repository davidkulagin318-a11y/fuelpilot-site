// Fuel stop calculator (/tools/fuel-stops-calculator/).
// Everything is worked out here in the browser; nothing anyone types is sent anywhere.
(function () {
  'use strict';

  var MAX_STOPS = 200;

  // The maths: a plain function of numbers, so it can be checked on its own.
  // o: miles, tank (gallons), mpg, start, reserve and fill (% of tank).
  // Drives until the tank is down to the reserve, fills to the fill level and
  // repeats, so every stop is the latest point you could stop at. Returns null
  // if that takes more than MAX_STOPS stops.
  function plan(o) {
    var fullRange = o.tank * o.mpg;
    var stops = [];
    var pos = 0, level = o.start, bought = 0;
    for (;;) {
      var canGo = Math.max(0, fullRange * (level - o.reserve) / 100);
      if (pos + canGo >= o.miles - 1e-9) break;
      if (stops.length >= MAX_STOPS) return null;
      pos += canGo;
      var arrive = level - canGo / fullRange * 100;   // the reserve, or less if you set off below it
      var add = o.tank * (o.fill - arrive) / 100;
      stops.push({ mile: pos, arrivePct: arrive, arriveGal: o.tank * arrive / 100, addGal: add });
      bought += add;
      level = o.fill;
    }
    var endPct = level - (o.miles - pos) / fullRange * 100;
    return {
      fullRange: fullRange,
      firstLeg: Math.max(0, fullRange * (o.start - o.reserve) / 100),
      between: fullRange * (o.fill - o.reserve) / 100,
      stops: stops,
      endPct: endPct,
      endGal: o.tank * endPct / 100,
      bought: bought,
      burned: o.miles / o.mpg
    };
  }

  if (typeof module !== 'undefined' && module.exports) module.exports = { plan: plan };
  if (typeof document === 'undefined') return;

  var form = document.querySelector('form[data-calc="fuelstops"]');
  if (!form) return;
  var listBox = form.querySelector('[data-stops]');
  var list = listBox.querySelector('ol');

  function read(name) {
    var el = form.elements[name];
    if (!el || String(el.value).trim() === '') return NaN;
    return parseFloat(String(el.value).replace(/[$,%\s]/g, ''));
  }
  function orDefault(name, fallback) {
    var v = read(name);
    return isNaN(v) ? fallback : v;
  }
  function fmt(x, digits) {
    return x.toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits });
  }
  function miles(x) { return fmt(Math.round(x), 0) + ' miles'; }
  function gal(x) { return fmt(x, 1) + ' gal'; }
  function pct(x) { return fmt(Math.round(x), 0) + '%'; }
  function duration(minutes) {
    var m = Math.round(minutes), h = Math.floor(m / 60);
    return h ? h + ' hr' + (m % 60 ? ' ' + (m % 60) + ' min' : '') : m + ' min';
  }
  function out(name, value) {
    var el = form.querySelector('[data-out="' + name + '"]');
    if (el) el.textContent = value;
  }
  function emptyList() {
    while (list.firstChild) list.removeChild(list.firstChild);
  }
  function label(value) {
    var el = form.querySelector('[data-label]');
    if (el) el.textContent = value;
  }
  function fail(message) {
    var els = form.querySelectorAll('[data-out]');
    for (var i = 0; i < els.length; i++) {
      var k = els[i].getAttribute('data-out');
      if (k !== 'error') els[i].textContent = '—';
    }
    emptyList();
    listBox.hidden = true;
    var e = form.querySelector('[data-out="error"]');
    e.textContent = message;
    e.hidden = false;
  }

  function run() {
    var o = {
      miles: read('miles'), tank: read('tank'), mpg: read('mpg'),
      start: orDefault('start', 100), reserve: orDefault('reserve', 0), fill: orDefault('fill', 100)
    };
    var minutes = orDefault('minutes', 0);
    if (!(o.miles > 0 && o.tank > 0 && o.mpg > 0)) return fail('Enter the trip miles, your tank size and your MPG.');
    if (o.start < 0 || o.start > 100) return fail('The starting fuel level must be between 0 and 100%.');
    if (o.reserve < 0 || o.reserve >= 100) return fail('The reserve must be between 0 and 99%.');
    if (!(o.fill > o.reserve) || o.fill > 100) return fail('The fill level must be above the reserve and no more than 100%.');
    if (minutes < 0) return fail('Minutes per stop can\'t be negative.');

    var r = plan(o);
    if (!r) return fail('That works out to more than ' + MAX_STOPS + ' stops. Check the miles, tank size and MPG.');

    var n = r.stops.length;
    out('stops', String(n));
    label(n === 1 ? 'fuel stop needed' : 'fuel stops needed');
    out('full-range', miles(r.fullRange));
    out('first-leg', n ? (r.firstLeg > 0 ? miles(Math.floor(r.firstLeg + 1e-9)) : 'Fill before you leave') : 'No stop needed');
    out('between', miles(Math.floor(r.between + 1e-9)));
    out('arrival', gal(r.endGal) + ' (' + pct(r.endPct) + ')');
    out('bought', gal(r.bought));
    out('burned', gal(r.burned));
    out('time', minutes > 0 ? duration(n * minutes) : '—');

    emptyList();
    for (var i = 0; i < n; i++) {
      var s = r.stops[i];
      var li = document.createElement('li');
      var where = document.createElement('strong');
      var atStart = s.mile < 0.5;
      where.textContent = atStart ? 'Before you leave' : 'By mile ' + fmt(Math.floor(s.mile + 1e-9), 0);
      li.appendChild(where);
      li.appendChild(document.createTextNode(
        (atStart ? ': you have ' : ': you\'re down to ') + gal(s.arriveGal) + ' (' + pct(s.arrivePct) + '). Add about ' + gal(s.addGal) + '.'));
      list.appendChild(li);
    }
    listBox.hidden = n === 0;

    var e = form.querySelector('[data-out="error"]');
    e.textContent = '';
    e.hidden = true;
  }

  form.addEventListener('input', run);
  form.addEventListener('change', run);
  form.addEventListener('submit', function (e) { e.preventDefault(); run(); });
  run();
})();
