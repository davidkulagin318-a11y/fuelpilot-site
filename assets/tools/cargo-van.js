// Cargo van and Sprinter cost per mile calculator (/tools/cargo-van-cost-per-mile-calculator/).
// Everything is worked out here in the browser; nothing anyone types is sent
// anywhere. Starting prices are in the page (set from PRICES in _build/build.py).
(function () {
  'use strict';

  var WEEKS_PER_MONTH = 52 / 12;

  // The maths: a plain function of numbers, so it can be checked on its own.
  // o: weekly (all miles), deadhead (%), mpg, price, maint ($/mile),
  // tolls and pay ($ a week), monthly ($ a month: payment, insurance, subscriptions, other).
  function costs(o) {
    var loadedShare = 1 - o.deadhead / 100;
    var monthMiles = o.weekly * WEEKS_PER_MONTH;
    var fuel = o.price / o.mpg;
    var tolls = o.tolls / o.weekly;
    var run = fuel + o.maint + tolls;
    var fixed = o.monthly / monthMiles;
    var pay = o.pay / o.weekly;
    var total = run + fixed + pay;
    return {
      fuelMile: fuel,
      tollsMile: tolls,
      runMile: run,
      fixedMile: fixed,
      payMile: pay,
      totalMile: total,
      perLoaded: total / loadedShare,
      loadedWeek: o.weekly * loadedShare,
      weekTotal: total * o.weekly,
      monthMiles: monthMiles,
      monthFuel: fuel * monthMiles,
      monthTotal: total * monthMiles
    };
  }

  if (typeof module !== 'undefined' && module.exports) module.exports = { costs: costs };
  if (typeof document === 'undefined') return;

  var form = document.querySelector('form[data-calc="cargovan"]');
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
      weekly: read('weekly'), deadhead: optional('deadhead'), mpg: read('mpg'), price: read('price'),
      maint: optional('maint'), tolls: optional('tolls'), pay: optional('pay')
    };
    var bills = [optional('payment'), optional('insurance'), optional('subs'), optional('other')];
    o.monthly = bills[0] + bills[1] + bills[2] + bills[3];
    if (!(o.weekly > 0 && o.mpg > 0 && o.price > 0)) return fail('Enter your miles per week, your MPG and the fuel price.');
    if (o.deadhead < 0 || o.deadhead >= 100) return fail('Deadhead must be between 0 and 99%.');
    if (o.maint < 0 || o.tolls < 0 || o.pay < 0 || Math.min.apply(null, bills) < 0) return fail('Costs can\'t be negative.');

    var r = costs(o);
    out('per-loaded', money(r.perLoaded));
    label(o.pay > 0 ? 'per loaded mile to cover costs and your pay' : 'per loaded mile to break even, before you\'re paid');
    out('total-mile', money(r.totalMile));
    out('fuel-mile', money(r.fuelMile));
    out('run-mile', money(r.runMile));
    out('fixed-mile', money(r.fixedMile));
    out('pay-mile', o.pay > 0 ? money(r.payMile) : '—');
    out('loaded-week', fmt(Math.round(r.loadedWeek), 0));
    out('week-total', money(r.weekTotal));
    out('month-miles', fmt(Math.round(r.monthMiles), 0));
    out('month-fuel', money(r.monthFuel));
    out('month-total', money(r.monthTotal));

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
