/* Solar calculator page: reads the form, asks for a name and number, shows the estimate and makes the PDF. */
import { estimate } from './solar-math.js';
import { sendLead, mobile } from './leads.js';
import { SUBSIDY } from '../data/solar-rates.js';

const WA = '919581177119';
const num = (n) => new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(Math.round(n));
const rupees = (n) => '₹' + num(n);
const TYPE = { ongrid: 'On-grid, no battery', hybrid: 'Hybrid, with battery backup', offgrid: 'Off-grid, fully independent' };
const SEGMENT = { residential: 'Home', commercial: 'Commercial or institutional', industrial: 'Industrial' };
const track = (name, data) => { if (typeof window.gtag == 'function') window.gtag('event', name, data); };

export function initCalculator() {
  const $ = (id) => document.getElementById(id);
  const form = $('calc'), box = $('lead');
  let who = null;      // { name, phone } once the visitor has given them
  let shown = null;    // the estimate on screen
  let ref = '';

  const know = () => form.elements.know.value;

  function read() {
    const tariff = Number($('tariff').value);
    const bill = Number($('bill').value), typed = Number($('units').value);
    if (know() === 'bill' && !(bill >= 500)) return { error: 'Enter a monthly bill of at least ₹500.', at: 'bill' };
    if (know() === 'units' && !(typed >= 50)) return { error: 'Enter at least 50 units a month.', at: 'units' };
    return {
      segment: $('segment').value, type: $('type').value, tariff,
      units: know() === 'bill' ? bill / tariff : typed,
      roofSqft: Math.max(0, Number($('roof').value) || 0) * Number($('roofunit').value),
    };
  }

  const roofNote = (e) => e.roofShort
    ? `Your use needs ${e.kw} kW, which takes about ${num(e.roofNeeded)} sq ft. The ${num(e.roofSqft)} sq ft you entered ` +
      (e.roofKw >= 1 ? `fits about ${e.roofKw} kW flat on the roof. A raised structure may fit more, and we check this on the site visit.`
        : 'is too small for a 1 kW system. Please check the area or its unit.')
    : '';

  function subsidyNote(e) {
    if (!e.eligible) return e.segment === 'residential' ? 'Off-grid systems do not get the PM Surya Ghar subsidy.' : 'The PM Surya Ghar subsidy is for homes only.';
    const paid = 'The subsidy is paid to eligible homes after their PM Surya Ghar application is approved.';
    return e.kw < SUBSIDY.fullAtKw ? `${paid} A ${SUBSIDY.fullAtKw} kW system gets the full ${rupees(SUBSIDY.max)}.` : paid;
  }

  function clear(note) {
    shown = null;
    $('r-kwp').textContent = '— kW';
    for (const id of ['r-cost', 'r-sub', 'r-net', 'r-save', 'r-pay', 'r-co2']) $(id).textContent = '—';
    $('r-note').textContent = note;
    $('r-roof').hidden = true;
    $('r-act').hidden = true;
    $('r-msg').textContent = '';
  }

  function show(e) {
    shown = e;
    $('r-kwp').textContent = `${e.kw} kW`;
    $('r-cost').textContent = rupees(e.cost);
    $('r-sub').textContent = e.subsidy ? rupees(e.subsidy) : 'Not applicable';
    $('r-net').textContent = rupees(e.net);
    $('r-save').textContent = rupees(e.saving);
    $('r-pay').textContent = `${e.payback.toFixed(1)} years`;
    $('r-co2').textContent = `${e.co2.toFixed(1)} t / year`;
    $('r-note').textContent = `${subsidyNote(e)} This is an estimate; a site visit can change the final price.`;
    $('r-roof').textContent = roofNote(e);
    $('r-roof').hidden = !e.roofShort;
    $('r-act').hidden = false;
    $('r-msg').textContent = '';
    $('r-cta').href = `https://wa.me/${WA}?text=` + encodeURIComponent([
      `Solar estimate ${ref}`, `Name: ${who.name}`, `Phone: ${who.phone}`, `Property: ${SEGMENT[e.segment]}`,
      `Use: ${num(e.units)} units a month at ₹${e.tariff}`, `System: ${e.kw} kW, ${TYPE[e.type]}`,
      `Cost: ${rupees(e.cost)}, after subsidy: ${rupees(e.net)}`,
    ].join('\n'));
    track('calculator_result', { segment: e.segment, system_type: e.type, kwp: e.kw, estimated_net_cost: Math.round(e.net) });
  }

  async function finish(input) {
    const e = estimate(input);
    const now = new Date();
    ref = '3S-' + [now.getFullYear() % 100, now.getMonth() + 1, now.getDate()].map((n) => String(n).padStart(2, '0')).join('') +
      '-' + String(Math.floor(Math.random() * 1e4)).padStart(4, '0');
    show(e);
    if (innerWidth <= 900) $('out').scrollIntoView({ block: 'start' });
    const mine = ref;
    const sent = await sendLead({
      ref, time: now.toISOString(), ...who, property: SEGMENT[e.segment], system: TYPE[e.type], units: Math.round(e.units),
      tariff: e.tariff, roofSqft: e.roofSqft, kw: e.kw, cost: Math.round(e.cost), subsidy: e.subsidy, net: Math.round(e.net),
    });
    if (sent === 'failed' && mine === ref) $('r-msg').textContent = 'We could not pass your details to our team. Please send them on WhatsApp with the button above.';
  }

  function go() {
    const input = read();
    $('err').textContent = input.error || '';
    if (input.error) { clear('Enter your details and press Calculate to see your estimate.'); $(input.at).focus(); return; }
    if (who) finish(input);
    else { track('calculator_lead_open'); box.showModal(); }
  }

  function submitLead() {
    const name = $('lead-n').value.trim().replace(/\s+/g, ' '), phone = mobile($('lead-p').value);
    const bad = name.length < 2 ? ['Please enter your name.', 'lead-n'] : !phone ? ['Please enter a valid 10-digit mobile number.', 'lead-p'] : null;
    $('lead-e').textContent = bad ? bad[0] : '';
    if (bad) { $(bad[1]).focus(); return; }
    who = { name, phone };
    box.close();
    track('calculator_lead');
    finish(read());
  }

  async function pdf() {
    const e = shown, b = $('r-pdf');
    if (!e || b.disabled) return;
    b.disabled = true;
    b.textContent = 'Making your PDF…';
    try {
      const { makePdf } = await import('./estimate-pdf.js');
      const blob = await makePdf(e, {
        ...who, ref, rupees, logoSrc: document.querySelector('header .logo img').src,
        date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }),
        words: { type: TYPE[e.type], segment: SEGMENT[e.segment], units: num(e.units), generation: num(e.generation), roofNeeded: num(e.roofNeeded), roofNote: roofNote(e) },
      });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `3S-Solar-Estimate-${ref}.pdf`;
      document.body.append(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 60000);
      track('calculator_pdf', { kwp: e.kw });
    } catch (x) {
      console.error(x);
      $('r-msg').textContent = 'The PDF could not be made. Please try again, or ask for it on WhatsApp.';
    }
    b.disabled = false;
    b.textContent = 'Download PDF estimate';
  }

  function swap() {
    const units = know() === 'units';
    $('l-units').hidden = !units;
    $('l-bill').hidden = units;
  }

  form.addEventListener('submit', (e) => { e.preventDefault(); go(); });
  form.addEventListener('input', () => {
    swap();
    $('err').textContent = '';
    if (shown) clear('Your details changed. Press Calculate to update the estimate.');
  });
  $('go').addEventListener('click', go);
  $('lead-go').addEventListener('click', submitLead);
  $('lead-f').addEventListener('submit', (e) => { e.preventDefault(); submitLead(); });
  $('lead-x').addEventListener('click', () => box.close());
  /* Enter works in both forms, which have no submit button of their own. */
  for (const [f, act] of [[form, go], [$('lead-f'), submitLead]])
    f.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.matches('input')) { e.preventDefault(); act(); } });
  $('r-pdf').addEventListener('click', pdf);
  $('r-cta').addEventListener('click', () => track('calculator_to_enquiry'));
  swap(); // a reloaded page can come back with "Units used" still chosen
}
