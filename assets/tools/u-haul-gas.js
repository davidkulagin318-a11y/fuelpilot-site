// U-Haul gas calculator (/tools/u-haul-gas-calculator/).
// Everything is worked out here in the browser; nothing anyone types is sent
// anywhere. The MPG and tank size for each truck are on the page's <option>s
// (U-Haul's own figures), and the starting gas price is in the page too (set
// from PRICES in _build/build.py).
(function () {
  'use strict';

  // The maths: a plain function of numbers, so it can be checked on its own.
  // o: miles, price ($ per gallon), mpg, tank (gallons).
  function gas(o) {
    var gallons = o.miles / o.mpg;
    return {
      gallons: gallons,
      cost: gallons * o.price,
      perMile: o.price / o.mpg,
      range: o.tank * o.mpg,
      // Times at the pump if the truck starts full and each tank is used up,
      // counting the top-up before it goes back. Never fewer than one.
      fillUps: Math.max(1, Math.ceil(gallons / o.tank - 1e-9))
    };
  }

  if (typeof module !== 'undefined' && module.exports) module.exports = { gas: gas };
  if (typeof document === 'undefined') return;

  var form = document.querySelector('form[data-calc="uhaulgas"]');
  if (!form) return;

  function read(name) {
    var el = form.elements[name];
    if (!el || String(el.value).trim() === '') return NaN;
    return parseFloat(String(el.value).replace(/[$,\s]/g, ''));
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
  function note(value) {
    var el = form.querySelector('[data-truck-note]');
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

  // The truck that is picked: its name and U-Haul's MPG and tank size.
  function truck() {
    var sel = form.elements.truck;
    var opt = sel.options[sel.selectedIndex];
    var name = opt.textContent.replace(/^\s+|\s+$/g, '');
    return {
      name: name.charAt(0).toLowerCase() + name.slice(1),
      mpg: parseFloat(opt.getAttribute('data-mpg')),
      mpgHigh: parseFloat(opt.getAttribute('data-mpg-high')),
      tank: parseFloat(opt.getAttribute('data-tank')),
      rangeMax: parseFloat(opt.getAttribute('data-range-max'))
    };
  }

  function run() {
    var t = truck();
    var o = { miles: read('miles'), price: read('price'), mpg: read('mpg'), tank: t.tank };
    var valid = o.miles > 0 && o.miles <= 100000 && o.price > 0 && o.mpg > 0;

    // What U-Haul says about this truck's MPG, under the result.
    if (t.mpgHigh > 0) {
      var range = 'U-Haul gives ' + fmt(t.mpg, 0) + ' to ' + fmt(t.mpgHigh, 0) + ' MPG for the ' + t.name +
        '. The MPG box starts at ' + fmt(t.mpg, 0) + '.';
      if (valid) range += ' At ' + fmt(t.mpgHigh, 0) + ' MPG this drive would cost ' + money(o.miles / t.mpgHigh * o.price) + '.';
      if (t.rangeMax > 0) range += ' U-Haul lists up to ' + fmt(t.rangeMax, 0) + ' miles per tank for this truck.';
      note(range);
    } else {
      note('U-Haul gives up to ' + fmt(t.mpg, 0) + ' MPG for the ' + t.name + ' and calls it an estimate for ideal driving.');
    }

    if (!(o.miles > 0)) return fail('Enter the miles you\'ll drive. It has to be more than 0.');
    if (o.miles > 100000) return fail('Enter 100,000 miles or less.');
    if (!(o.price > 0)) return fail('Enter the gas price. It has to be more than 0.');
    if (!(o.mpg > 0)) return fail('Enter the MPG. It has to be more than 0.');

    var r = gas(o);
    out('cost', money(r.cost));
    out('gallons', fmt(r.gallons, 1));
    out('per-mile', money(r.perMile));
    out('tank', fmt(t.tank, 0) + ' gallons');
    out('range', miles(r.range));
    out('fillups', fmt(r.fillUps, 0));

    var e = form.querySelector('[data-out="error"]');
    e.textContent = '';
    e.hidden = true;
  }

  form.addEventListener('input', run);
  form.addEventListener('change', function (e) {
    // Picking a truck puts U-Haul's MPG for it in the MPG box.
    if (e.target.name === 'truck') form.elements.mpg.value = truck().mpg;
    run();
  });
  form.addEventListener('submit', function (e) { e.preventDefault(); run(); });
  run();
})();
