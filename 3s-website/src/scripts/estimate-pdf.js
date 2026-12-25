/* Draws the one-page A4 estimate in the visitor's browser. Loaded only when someone asks for the PDF. */
import { jsPDF } from '../vendor/jspdf.js';
import { manrope, manropeBold, bricolage } from '../vendor/pdf-fonts.js';
import { RATES as R, SUBSIDY as S } from '../data/solar-rates.js';

const BLUE = '#007a99', DEEP = '#06465a', LIME = '#a3be21', INK = '#24424d', MUTE = '#557079', PALE = '#eef7fa', LINE = '#cfe3ea';

const load = (src) => new Promise((ok) => {
  const i = new Image();
  i.onload = () => ok(i);
  i.onerror = () => ok(null);
  i.src = src;
});

/* The PDF fonts hold Latin letters only, so a name in Telugu, Hindi or Urdu is drawn as a picture. */
function nameImage(text) {
  const c = document.createElement('canvas'), x = c.getContext('2d'), font = '700 60px Manrope, "Noto Sans Telugu", "Noto Sans Devanagari", sans-serif';
  x.font = font;
  c.width = Math.ceil(x.measureText(text).width) + 8;
  c.height = 90;
  x.font = font;
  x.fillStyle = DEEP;
  x.textBaseline = 'middle';
  x.fillText(text, 4, 45);
  return c;
}

export async function makePdf(e, { name, phone, ref, date, words, rupees, logoSrc }) {
  const d = new jsPDF({ unit: 'mm', format: 'a4', compress: true });
  for (const [file, data, fam, style] of [['m.ttf', manrope, 'M', 'normal'], ['mb.ttf', manropeBold, 'M', 'bold'], ['b.ttf', bricolage, 'B', 'bold']]) {
    d.addFileToVFS(file, data);
    d.addFont(file, fam, style);
  }
  const L = 18, W = 174, RT = L + W;
  const t = (s, x, y, { size = 10, color = INK, fam = 'M', style = 'normal', ...o } = {}) => {
    d.setFont(fam, style).setFontSize(size).setTextColor(color);
    d.text(s, x, y, o);
  };
  d.setProperties({ title: `Solar estimate ${ref}`, author: '3S Solutions India Private Limited' });

  const logo = await load(logoSrc);
  if (logo) d.addImage(logo, 'PNG', L - 1, 11, 51, 51 * logo.naturalHeight / logo.naturalWidth);
  else t('3S Solutions', L, 22, { size: 20, fam: 'B', style: 'bold', color: BLUE });
  t('Rooftop solar estimate', RT, 18, { size: 16, fam: 'B', style: 'bold', color: DEEP, align: 'right' });
  t(`${ref}  ·  ${date}`, RT, 24.5, { size: 9.5, color: MUTE, align: 'right' });
  d.setFillColor(LIME).rect(0, 34, 210, 1.4, 'F');

  t('Prepared for', L, 45, { size: 9.5, color: MUTE });
  if (/^[\x20-\x7e]+$/.test(name)) t(d.setFont('M', 'bold').setFontSize(13).splitTextToSize(name, 100)[0], L, 51.5, { size: 13, style: 'bold', color: DEEP });
  else { const c = nameImage(name), w = Math.min(100, c.width * 0.075); d.addImage(c, 'PNG', L - 0.3, 46.5, w, w * c.height / c.width); }
  t(`+91 ${phone}`, RT, 51.5, { size: 11, align: 'right' });

  d.setFillColor(DEEP).roundedRect(L, 58, W, 40, 4, 4, 'F');
  t('Recommended system', L + 9, 68, { size: 10, color: '#c9e9f2' });
  t(`${e.kw} kW`, L + 9, 84, { size: 36, fam: 'B', style: 'bold', color: '#c9de62' });
  t(words.type, L + 9, 92, { size: 10, color: '#ffffff' });
  t('You pay after subsidy', RT - 9, 68, { size: 10, color: '#c9e9f2', align: 'right' });
  t(rupees(e.net), RT - 9, 82, { size: 24, fam: 'B', style: 'bold', color: '#ffffff', align: 'right' });
  t(e.subsidy ? `after ${rupees(e.subsidy)} government subsidy` : 'no residential subsidy applies', RT - 9, 92, { size: 10, color: '#ffffff', align: 'right' });

  let y = 109;
  const head = (s) => { t(s, L, y, { size: 13, fam: 'B', style: 'bold', color: DEEP }); y += 3; };
  const row = (k, v, strong) => {
    d.setDrawColor(LINE).setLineWidth(0.25).line(L, y, RT, y);
    t(k, L, y + 5.4, { size: 10, style: strong ? 'bold' : 'normal', color: strong ? DEEP : INK });
    t(v, RT, y + 5.4, { size: 10, style: 'bold', color: strong ? BLUE : DEEP, align: 'right' });
    y += 8;
  };

  head('Your electricity use');
  row('Property', words.segment);
  row('Units used in a month', `${words.units} units`);
  row('Average price per unit', rupees(e.tariff));
  y += 6;
  head('Cost');
  row(e.batteryKwh ? `Installed cost, with a ${e.batteryKwh} kWh battery` : 'Installed cost', rupees(e.cost));
  row('PM Surya Ghar subsidy', e.subsidy ? `– ${rupees(e.subsidy)}` : 'Not applicable');
  row('Net cost', rupees(e.net), true);
  y += 6;
  head('What it gives you');
  row('Units generated in a month', `about ${words.generation} units`);
  row('Saving on your bill each month', rupees(e.saving));
  row('Time to recover the cost', `${e.payback.toFixed(1)} years`);
  row('Shadow-free roof needed', `about ${words.roofNeeded} sq ft`);
  y += 4;

  const notes = [
    words.roofNote,
    e.eligible && `Subsidy: ${rupees(S.firstPerKw)} per kW for the first ${S.firstKw} kW and ${rupees(S.nextPerKw)} for the next kW, up to ${rupees(S.max)} for ${S.fullAtKw} kW and above. It is paid by the government to eligible homes after their application is approved, so you pay the installed cost first.`,
    `This is an estimate, not a quotation. It assumes ${rupees(R.costPerKw[e.segment])} per kW and ${R.unitsPerKwPerDay} units per kW per day. A site visit, your roof structure, DISCOM charges and the equipment you choose can change the final price.`,
  ].filter(Boolean);
  for (const n of notes) {
    d.setFont('M', 'normal').setFontSize(8.8);
    const lines = d.splitTextToSize(n, W);
    t(lines, L, y + 3, { size: 8.8, color: MUTE, lineHeightFactor: 1.4 });
    y += lines.length * 4.35 + 2;
  }

  d.setFillColor(PALE).rect(0, 268, 210, 29, 'F');
  d.setFillColor(BLUE).rect(0, 268, 210, 0.8, 'F');
  t('Ready for the next step?', L, 277, { size: 12, fam: 'B', style: 'bold', color: DEEP });
  t('Call or WhatsApp +91 95811 77119', L, 283.5, { size: 10, style: 'bold', color: BLUE });
  t('Praveen@3ssol.in  ·  3ssol.in', L, 289, { size: 9.5 });
  t(['3S Solutions India Private Limited', '3rd Floor, Plot No. 196, Road No. 20, Vivekananda Nagar,', 'Kukatpally, Hyderabad, Telangana 500072', 'Mon–Sat, 9:30 AM to 6:30 PM'], RT, 276, { size: 8.8, align: 'right', lineHeightFactor: 1.4 });
  return d.output('blob');
}
