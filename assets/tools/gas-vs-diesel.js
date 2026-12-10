// Gas vs diesel towing cost calculator (/tools/gas-vs-diesel-towing-cost-calculator/).
// Everything is worked out here in the browser; nothing anyone types is sent
// anywhere. Starting prices are in the page (set from PRICES in _build/build.py).
(function () {
  'use strict';

  // The maths: a plain function of numbers, so it can be checked on its own.
  // defMile and premium are 0 when left blank.
  function compare(miles, gasMpg, dieselMpg, gasPrice, dieselPrice, defMile, premium) {
    var gasMile = gasPrice / gasMpg;
    var dieselFuelMile = dieselPrice / dieselMpg;
    var dieselMile = dieselFuelMile + defMile;
    var saving = gasMile - dieselMile;          // what the diesel saves per mile; negative if it costs more
    var room = gasMile - defMile;               // what the diesel can spend on fuel per mile and still tie
    return {
      gasMile: gasMile,
      dieselFuelMile: dieselFuelMile,
      dieselMile: dieselMile,
      gasCost: gasMile * miles,
      dieselCost: dieselMile * miles,
      saving: saving,
      difference: Math.abs(saving) * miles,
      tieMpg: gasMpg * dieselPrice / gasPrice,                  // fuel only
      tieMpgWithDef: room > 0 ? dieselPrice / room : Infinity,  // fuel and DEF
      payback: premium > 0 ? (saving > 1e-9 ? premium / saving : Infinity) : null
    };
  }

  if (typeof module !== 'undefined' && module.exports) module.exports = { compare: compare };
  if (typeof document === 'undefined') return;

  var form = document.querySelector('form[data-calc="gasdiesel"]');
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
  function perMile(x) { return '$' + fmt(x, 3); }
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
      if (k === 'verdict') els[i].textContent = '';
      else if (k !== 'error') els[i].textContent = '—';
    }
    label('difference over the miles you tow');
    var e = form.querySelector('[data-out="error"]');
    e.textContent = message;
    e.hidden = false;
  }

  function run() {
    var m = read('miles'), gasMpg = read('gasmpg'), dieselMpg = read('dieselmpg');
    var gasPrice = read('gasprice'), dieselPrice = read('dieselprice');
    var def = optional('def'), premium = optional('premium');
    if (!(m > 0 && gasMpg > 0 && dieselMpg > 0 && gasPrice > 0 && dieselPrice > 0)) {
      return fail('Enter the miles, both towing MPG figures and both fuel prices.');
    }
    if (def < 0 || premium < 0) return fail('DEF cost and the price premium can\'t be negative.');

    var r = compare(m, gasMpg, dieselMpg, gasPrice, dieselPrice, def, premium);
    var counted = def > 0 ? 'fuel and DEF' : 'fuel only';
    var tied = r.difference < 0.005;

    out('difference', money(r.difference));
    label(tied ? 'difference: the two tie over ' + miles(m) + ', ' + counted
      : 'less with the ' + (r.saving > 0 ? 'diesel' : 'gas') + ' truck over ' + miles(m) + ', ' + counted);
    out('gas-mile', perMile(r.gasMile));
    out('diesel-mile', perMile(r.dieselMile));
    out('gas-cost', money(r.gasCost));
    out('diesel-cost', money(r.dieselCost));
    out('tie-mpg', fmt(r.tieMpg, 1) + ' MPG');
    out('payback', r.payback === null ? '—' : (isFinite(r.payback) ? miles(r.payback) : 'Never at these prices'));

    var v = 'At these prices the diesel has to tow at ' + fmt(r.tieMpg, 1) + ' MPG or better to tie the gas truck on fuel';
    if (def > 0) {
      v += isFinite(r.tieMpgWithDef) ? ', or ' + fmt(r.tieMpgWithDef, 1) + ' MPG once DEF is counted'
        : ', and no MPG ties it once that much DEF is counted';
    }
    v += '. You entered ' + fmt(dieselMpg, 1) + ' MPG.';
    if (r.payback !== null) {
      v += isFinite(r.payback)
        ? ' The diesel saves ' + perMile(r.saving) + ' a mile, so the $' + fmt(premium, premium % 1 ? 2 : 0) + ' premium is paid back after ' + miles(r.payback) + ' of towing, ' + fmt(r.payback / m, 1) + ' times the miles you entered.'
        : ' The diesel doesn\'t cost less per mile at these numbers, so fuel never pays back the premium.';
    }
    out('verdict', v);

    var e = form.querySelector('[data-out="error"]');
    e.textContent = '';
    e.hidden = true;
  }

  form.addEventListener('input', run);
  form.addEventListener('change', run);
  form.addEventListener('submit', function (e) { e.preventDefault(); run(); });
  run();
})();
