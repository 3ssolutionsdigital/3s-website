/* Sends a visitor's details to 3S. Nothing is sent until PUBLIC_LEAD_ENDPOINT holds the address
   that 3S has chosen to receive leads. Returns 'sent', 'failed' or 'off'. */
const ENDPOINT = import.meta.env.PUBLIC_LEAD_ENDPOINT || '';

export async function sendLead(lead) {
  if (!ENDPOINT) return 'off';
  try {
    const r = await fetch(ENDPOINT, { method: 'POST', body: JSON.stringify(lead), keepalive: true });
    return r.ok ? 'sent' : 'failed';
  } catch {
    return 'failed';
  }
}

/* Indian mobile number, with or without +91 or a leading 0. Returns the 10 digits, or '' when it is not one. */
export function mobile(text) {
  const d = text.replace(/[\s\-().]/g, '').replace(/^(\+91|0091|91(?=\d{10}$)|0)/, '');
  return /^[6-9]\d{9}$/.test(d) ? d : '';
}
