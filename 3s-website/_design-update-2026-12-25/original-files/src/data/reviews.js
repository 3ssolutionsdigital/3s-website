// Customer reviews shown on the homepage and /reviews/.
//
// These entries are SAMPLES so the layout can be reviewed. Replace each one with a
// verbatim review from the Google Business Profile, then set `placeholder: false`.
// Do not edit the wording of a real review, and do not invent ratings: review markup
// that does not match visible, verifiable reviews can get a site penalised.

export const reviews = [
  {
    placeholder: true,
    rating: 5,
    text: 'Straight answers on what our roof could actually take, and the net metering file was handled without us chasing anyone.',
    who: 'Homeowner',
    where: 'Kukatpally, Hyderabad',
    source: 'Google',
  },
  {
    placeholder: true,
    rating: 5,
    text: 'They supplied structures for our project along with the modules. Packing was by block, which saved our crew a day on site.',
    who: 'EPC contractor',
    where: 'Hyderabad',
    source: 'Google',
  },
  {
    placeholder: true,
    rating: 4,
    text: 'Installation was quick and tidy. The DISCOM approval took longer than expected, but we were kept informed at each stage.',
    who: 'Business owner',
    where: 'Vijayawada',
    source: 'Google',
  },
];

export const reviewSummary = {
  // Fill these from the live Google Business Profile, never estimate them.
  average: null,
  count: null,
  profileUrl: '', // e.g. https://g.page/r/... — leave blank until the listing is claimed
};
