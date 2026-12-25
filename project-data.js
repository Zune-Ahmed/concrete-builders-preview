// Replace each sample with approved data. Keep ids short and stable for bookmarks.
// Status can be ongoing, upcoming or completed. Each layout uses square feet.
const portfolio = [
  {
    id: 'courtyard', name: 'The Courtyard', status: 'ongoing', sample: true,
    location: 'Sector 12, Jolshiri', handover: 'December 2028',
    image: 'assets/projects/courtyard.webp', alt: 'Brick screens and planted balconies around a sheltered entrance',
    description: 'A red brick screen filters afternoon light into the living rooms. Below, a shaded courtyard gives neighbours a place to sit under the trees.',
    features: ['Garden courtyard', 'Screened balconies', 'Covered parking', 'Rooftop lounge'],
    layouts: [
      { area: 1650, bedrooms: 3, bathrooms: 3, balconies: 2 },
      { area: 1950, bedrooms: 4, bathrooms: 4, balconies: 3 }
    ]
  },
  {
    id: 'canopy', name: 'Canopy House', status: 'upcoming', sample: true,
    location: 'Sector 16, Jolshiri', handover: 'June 2030',
    image: 'assets/projects/canopy.webp', alt: 'Light stone corner building with softly curved planted balconies',
    description: 'Curved balconies wrap around the corner of each flat. Planters along their edges soften the view from the dining table and create a private outdoor space.',
    features: ['Wraparound balconies', 'Rooftop garden', 'Children’s play space', 'Bicycle storage'],
    layouts: [
      { area: 1450, bedrooms: 2, bathrooms: 2, balconies: 2 },
      { area: 1800, bedrooms: 3, bathrooms: 3, balconies: 2 }
    ]
  },
  {
    id: 'horizon', name: 'Horizon Heights', status: 'completed', sample: true,
    location: 'Sector 10, Jolshiri', handover: 'March 2025',
    image: 'assets/projects/horizon.webp', alt: 'Stone façade and warm windows beneath a pink evening sky',
    description: 'Tall windows bring the evening sky into the living spaces. A pergola shades the shared roof terrace, with a quieter seating area beside the garden.',
    features: ['Roof terrace', 'Residents’ lounge', 'Passenger lifts', 'Garden entrance'],
    layouts: [
      { area: 1750, bedrooms: 3, bathrooms: 3, balconies: 2 },
      { area: 2200, bedrooms: 4, bathrooms: 4, balconies: 3 }
    ]
  },
  {
    id: 'terraces', name: 'The Terraces', status: 'ongoing', sample: true,
    location: 'Sector 14, Jolshiri', handover: 'September 2028',
    image: 'assets/projects/terraces.webp', alt: 'Charcoal brick apartments with bamboo planters and copper screens',
    description: 'The upper floors step back to make room for a series of terraces. Slender copper screens shade the balconies while leaving space for bamboo and climbing plants.',
    features: ['Planted terraces', 'Shaded balconies', 'Covered parking', 'Shared roof deck'],
    layouts: [
      { area: 1850, bedrooms: 3, bathrooms: 3, balconies: 3 },
      { area: 2100, bedrooms: 4, bathrooms: 4, balconies: 3 }
    ]
  },
  {
    id: 'dusk', name: 'Amber Residences', status: 'upcoming', sample: true,
    location: 'Sector 17, Jolshiri', handover: 'December 2030',
    image: 'assets/residence.webp', alt: 'Timber screens and warmly lit apartments at dusk', position: '80% center',
    description: 'Deep concrete overhangs frame each balcony. Timber ceilings continue the warmth of the interiors outside, where families can gather after sunset.',
    features: ['Deep balconies', 'Roof garden', 'Community room', 'Visitor parking'],
    layouts: [
      { area: 1550, bedrooms: 3, bathrooms: 2, balconies: 2 },
      { area: 2000, bedrooms: 4, bathrooms: 3, balconies: 3 }
    ]
  },
  {
    id: 'grove', name: 'The Grove', status: 'completed', sample: true,
    location: 'Sector 11, Jolshiri', handover: 'February 2026',
    image: 'assets/projects/grove.webp', alt: 'A leafy garden and timber louvres on a concrete residential façade',
    description: 'A garden runs along the street edge and up to the entrance. Wide living room windows face the trees, with timber louvres screening the more private rooms.',
    features: ['Entrance garden', 'Private balconies', 'Lift access', 'Bicycle parking'],
    layouts: [
      { area: 1350, bedrooms: 2, bathrooms: 2, balconies: 1 },
      { area: 1600, bedrooms: 3, bathrooms: 3, balconies: 2 }
    ]
  }
];

const projectQuery = new URLSearchParams(location.search);
const selectedProject = portfolio.find(item => item.id === projectQuery.get('project'));
const projectName = item => item.name + (item.sample ? ' (sample)' : '');
const projectSuffix = selectedProject ? '&project=' + encodeURIComponent(selectedProject.id) : '';
const projectArea = n => n.toLocaleString('en-US') + ' sq ft';
function projectRange(item) {
  const areas = item.layouts.map(layout => layout.area);
  const min = Math.min(...areas);
  const max = Math.max(...areas);
  return (min === max ? '' : min.toLocaleString('en-US') + '–') + projectArea(max);
}
const categories = ['ongoing', 'upcoming', 'completed'];
const statusQuery = () => new URLSearchParams(location.search).get('status');
