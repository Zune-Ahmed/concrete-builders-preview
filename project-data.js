// ID, name, plot, road, sector, start, handover, facing, landmark, image, status, flat area (sq ft), flats, parking
const records = [
  ["dream-house", "Dream House", "010", "507", "10", "April 2024", "October 2027", "West", "Near Link Bridge No. 3 in Jolshiri Abashon.", "courtyard", "ongoing", 3600, 8, 8],
  ["neel-kunjo", "Neel Kunjo", "013", "403", "12", "February 2023", "April 2026", "North", "Jolshiri Cantonment School and College lies to the northeast and the Sector 12 mosque to the south.", "canopy", "completed", 2850, 11, 11],
  ["amirs-garden", "Amir’s Garden", "003", "502H", "17", "September 2023", "March 2027", "North", "Near the Sector 17 mosque.", "horizon", "ongoing", 3600, 8, 8],
  ["masqan-muaqat", "Masqan Muaqat", "011", "505A", "16", "April 2023", "November 2026", "North and south", "The university is north of the building.", "grove", "completed", 3600, 8, 8],
  ["andromeda", "Andromeda", "035", "503", "16", "April 2024", "October 2027", "East and west", "Near the Sector 16 petrol station.", "terraces", "ongoing", 3600, 8, 8],
  ["sakib-suhees-garden", "Sakib Suhee’s Garden", "009", "506B", "12", "December 2023", "March 2027", "West", "Close to the lake.", "residence", "ongoing", 3600, 8, 8],
  ["kabirs-castle", "Kabir’s Castle", "011", "506B", "12", "July 2024", "January 2028", "West", "Close to the lake.", "living", "ongoing", 3600, 8, 8],
  ["lake-view", "Lake View", "011", "502", "13A", "March 2024", "September 2027", "South", "The apartments look out over the lake.", "terrace", "ongoing", 3600, 8, 8],
  ["faruque-shahnaj", "Late Maj Faruque / Biplabi Shahnaj", "008", "406", "12", "October 2025", "April 2030", "North and south", "Near Jolshiri Cantonment School and College.", "model", "ongoing", 3600, 8, 8],
  ["morshed-zaman", "Maj Khandaker Morshed Zaman Kallol (Retd)", "050", "402", "08", "August 2025", "August 2029", "South", "", "canopy", "ongoing", 3600, 8, 8]
];

const portfolio = records.map(([id, name, plot, road, sector, start, handover, facing, landmark, art, status, area, flats, parking]) => {
  const sharedImage = ['residence', 'model', 'living', 'terrace'].includes(art);
  return {
    id,
    name,
    status,
    plot,
    road,
    sector,
    location: `Plot ${plot}, Road ${road}, Sector ${sector}, Jolshiri`,
    image: sharedImage ? `assets/${art}.webp` : `assets/projects/${art}.webp`,
    alt: 'Architectural concept',
    position: art === 'residence' ? '80% center' : 'center',
    start,
    handover,
    landmark,
    flats,
    parking,
    features: ['Lift', 'Open roof', 'Parking', '3,600 sq ft plot'],
    layouts: [{ area, bedrooms: 4, bathrooms: 5, balconies: 2, facing }]
  };
});

function matchesProject(item, status, sector, query) {
  if (status && status !== 'all' && item.status !== status) return false;

  if (sector && item.sector !== sector) return false;

  const q = String(query == null ? '' : query).trim().toLowerCase().replace(/['\u2018\u2019\u201B\u02BC]/g, '');
  if (!q) return true;

  const haystack = `${item.location} ${item.name} ${item.landmark}`
    .toLowerCase()
    .replace(/['\u2018\u2019\u201B\u02BC]/g, '');

  return q.split(/\s+/).every(token => haystack.includes(token));
}

const projectQuery = new URLSearchParams(location.search);
const selectedProject = portfolio.find(item => item.id === projectQuery.get('project'));
const projectName = item => item.name;
const projectSuffix = selectedProject ? '&project=' + encodeURIComponent(selectedProject.id) : '';
const projectArea = n => n.toLocaleString('en-US') + ' sq ft';
function projectRange(item) {
  const areas = item.layouts.map(layout => layout.area);
  const min = Math.min(...areas);
  const max = Math.max(...areas);
  return (min === max ? '' : min.toLocaleString('en-US') + '–') + projectArea(max);
}
const categories = ['ongoing', 'upcoming', 'completed'];
