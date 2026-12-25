// Approved starting rates in BDT per sq ft. Keep null until management provides them.
const rates = { buy: null, build: null };
const number = new Intl.NumberFormat('en-BD', { maximumFractionDigits: 2 });
const money = amount => 'BDT ' + number.format(amount);

// Recalculate from the same inputs on both pages. No price is accepted as a quote.
function estimate(data) {
  const build = data.get('mode') === 'build';
  const area = Number(data.get('area'));
  const floors = build ? Number(data.get('floors')) : 1;
  const rate = Number(data.get('rate'));
  const parking = build ? 0 : Number(data.get('parking'));
  const other = Number(data.get('other'));
  const bounded = (n, min, max) => Number.isInteger(n) && n >= min && n <= max;
  if (!bounded(area, 1, 1000000) || !bounded(floors, 1, 200) ||
      !bounded(parking, 0, 1e9) || !bounded(other, 0, 1e9) ||
      !(rate > 0 && rate <= 1e7 && Number(rate.toFixed(2)) === rate)) return null;

  const size = area * floors;
  const base = size * Math.round(rate * 100) / 100;
  const total = base + parking + other;
  const parts = [
    build ? 'Construction' : 'Apartment',
    (build ? floors + ' floors × ' : '') + number.format(area) + ' sq ft at ' + money(rate) + '/sq ft',
    ...(!build ? ['Parking ' + money(parking)] : []),
    'Other costs ' + money(other)
  ];
  if (!build) {
    const bedrooms = data.get('bedrooms');
    const facing = data.get('facing');
    const floor = data.get('floor');
    if (['1','2','3','4','5+'].includes(bedrooms)) parts.push('Bedrooms ' + bedrooms);
    if (floor && bounded(Number(floor), 0, 200)) parts.push('Floor ' + Number(floor));
    if (['North','South','East','West'].includes(facing)) parts.push(facing + ' facing');
  }
  return {build, size, base, total, description: parts.join(' · ')};
}
