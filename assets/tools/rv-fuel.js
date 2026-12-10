// RV fuel cost calculator (/tools/rv-fuel-cost-calculator/).
// Everything is worked out here in the browser; nothing anyone types is sent
// anywhere. Starting prices are in the page (set from PRICES in _build/build.py).
(function () {
  'use strict';

  // The maths: plain functions of numbers, so they can be checked on their own.

  // Fuel stops on a drive that starts with a full tank, fills up at every stop
  // and never dips into the reserve. `between` is the miles one fill covers.
  function stopsNeeded(totalMiles, between) {
    return Math.max(0, Math.ceil(totalMiles / between - 1e-9) - 1);
  }

  // o: miles (one way), round, mpg, price, tank, reserve (%), genHours, genGph,
  // genPrice, people, nights. Blank optional fields come in as 0.
  function trip(o) {
    var total = o.miles * (o.round ? 2 : 1);
    var gallons = total / o.mpg;
    var driveCost = gallons * o.price;
    var between = o.tank > 0 ? o.tank * o.mpg * (1 - o.reserve / 100) : null;
    var genGallons = o.genHours * o.genGph;
    var genCost = genGallons * (o.genPrice > 0 ? o.genPrice : o.price);
    var totalCost = driveCost + genCost;
    var people = Math.max(1, Math.round(o.people) || 1);
    var perPerson = totalCost / people;
    return {
      totalMiles: total,
      gallons: gallons,
      driveCost: driveCost,
      perMile: o.price / o.mpg,
      fullRange: o.tank > 0 ? o.tank * o.mpg : null,
      between: between,
      stops: between ? stopsNeeded(total, between) : null,
      genGallons: genGallons,
      genCost: genCost,
      totalCost: totalCost,
      people: people,
      perPerson: perPerson,
      perPersonNight: o.nights > 0 ? perPerson / o.nights : null
    };
  }

  if (typeof module !== 'undefined' && module.exports) module.exports = { trip: trip, stopsNeeded: stopsNeeded };
  if (typeof document === 'undefined') return;

  var form = document.querySelector('form[data-calc="rvfuel"]');
  if (!form) return;

  function read(name) {
    var el = form.elements[name];
    if (!el || String(el.value).trim() === '') return NaN;
    return parseFloat(String(el.value).replace(/[$,\s]/g, ''));
  }
  function optional(name) {
    var v = read(name);
    return isNaN(v) ? 0 : v;
  }
  function fmt(x, digits) {
    return x.toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits });
  }
  function money(x) { return '$' + fmt(x, 2); }
  function miles(x) { return fmt(Math.round(x), 0) + ' miles'; }
  function out(name, value) {
    var el = form.querySelector('[data-out="' + name + '"]');
    if (el) el.textContent = value;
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
    var e = form.querySelector('[data-out="error"]');
    e.textContent = message;
    e.hidden = false;
  }

  function run() {
    var o = {
      miles: read('miles'), round: form.elements.round.checked, mpg: read('mpg'), price: read('price'),
      tank: optional('tank'), reserve: optional('reserve'),
      genHours: optional('genhours'), genGph: optional('gengph'), genPrice: optional('genprice'),
      people: optional('people'), nights: optional('nights')
    };
    if (!(o.miles > 0 && o.mpg > 0 && o.price > 0)) return fail('Enter the distance, your MPG and the fuel price.');
    if (o.reserve < 0 || o.reserve >= 100) return fail('The reserve must be between 0 and 99%.');
    if (o.tank < 0 || o.genHours < 0 || o.genGph < 0 || o.genPrice < 0 || o.nights < 0) return fail('Numbers can\'t be negative.');

    var r = trip(o);
    var gen = r.genGallons > 0;
    out('cost', money(r.totalCost));
    label(gen ? 'for fuel, driving and generator' : 'for fuel');
    out('total-miles', miles(r.totalMiles));
    out('gallons', fmt(r.gallons, 1));
    out('drive-cost', money(r.driveCost));
    out('per-mile', money(r.perMile));
    out('between', r.between ? miles(r.between) : '—');
    out('stops', r.stops === null ? '—' : String(r.stops));
    out('gen-cost', gen ? money(r.genCost) + ' (' + fmt(r.genGallons, 1) + ' gal)' : '—');
    out('per-person', money(r.perPerson));
    out('per-night', r.perPersonNight === null ? '—' : money(r.perPersonNight));

    var e = form.querySelector('[data-out="error"]');
    e.textContent = '';
    e.hidden = true;
  }

  form.addEventListener('input', run);
  form.addEventListener('change', function (e) {
    // Picking a fuel moves the price to that fuel's average, unless the price
    // has been typed in by hand.
    if (e.target.name === 'fuel') {
      var price = form.elements.price;
      if (!price.hasAttribute('data-edited')) {
        price.value = e.target.options[e.target.selectedIndex].getAttribute('data-price');
      }
    }
    run();
  });
  form.elements.price.addEventListener('input', function () { this.setAttribute('data-edited', ''); });
  form.addEventListener('submit', function (e) { e.preventDefault(); run(); });
  run();
})();
