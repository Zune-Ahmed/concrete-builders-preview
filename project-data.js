// Public project details only. Media files use sequential numbers inside the project directory.
const records = [
  {
    id: "lake-view",
    name: "Lake View",
    status: "ongoing",
    plot: "011",
    road: "502",
    sector: "13A",
    landmark: "Lakeside apartments with views over the water in Sector 13A.",
    start: "March 2024",
    handover: "September 2027",
    progress: "70%",
    coords: "23.8063407,90.4976398",
    features: ["5 katha plot","Ground + mezzanine + 8 floors","25 ft road","One flat per floor","Living and dining areas","Lift access"],
    layouts: [{"area":2850,"bedrooms":4,"bathrooms":5,"balconies":5,"facing":"South"}],
    images: ["Exterior render","Construction photo","View from the building","Interior in progress","Lake view"],
    plans: ["Second floor","Third floor"]
  },
  {
    id: "masqan-muaqat",
    name: "Masqan Muaqta",
    status: "completed",
    plot: "011",
    road: "505A",
    sector: "16",
    landmark: "This completed building combines single and split floors, with open space at the front and rear.",
    start: "April 2023",
    handover: "November 2026",
    features: ["5 katha plot","Ground + mezzanine + 8 floors","25 ft road","Single and split floors","Living and dining areas","Lift access"],
    layouts: [{"area":2850,"bedrooms":4,"bathrooms":5,"balconies":5,"facing":"South"}],
    images: ["Completed exterior","Living room","Kitchen","Dining area","Washbasin","Staircase"],
    plans: []
  },
  {
    id: "andromeda",
    name: "Andromeda",
    status: "ongoing",
    plot: "035",
    road: "503",
    sector: "16",
    landmark: "An east-facing residence with open space at the front and rear, near the Sector 16 petrol station.",
    start: "April 2024",
    handover: "October 2027",
    progress: "50%",
    coords: "23.8135819,90.4916378",
    features: ["5 katha plot","Ground + mezzanine + 8 floors","One flat per floor","Living and dining areas","Lift access"],
    layouts: [{"area":2850,"bedrooms":4,"bathrooms":5,"balconies":5,"facing":"East"}],
    images: ["Exterior render","Evening render","Aerial render","Furnished layout render"],
    plans: ["Typical floor"]
  },
  {
    id: "amirs-garden",
    name: "Amir’s Garden",
    status: "ongoing",
    plot: "003",
    road: "502H",
    sector: "17",
    landmark: "Near the neighbourhood mosque, restaurants and playground. The typical plan shows four bedrooms plus a separate staff room.",
    start: "September 2023",
    handover: "March 2027",
    progress: "70%",
    features: ["5.5 katha plot","Ground + mezzanine + 8 floors","20 ft road","One flat per floor","Living and dining areas","Lift access"],
    layouts: [{"area":2850,"bedrooms":4,"bathrooms":5,"balconies":4,"facing":"North"}],
    images: ["Exterior render","Street view render","Entrance render"],
    plans: ["Typical floor"]
  },
  {
    id: "neel-kunjo",
    name: "Neel Kunjo",
    status: "completed",
    plot: "013",
    road: "403",
    sector: "12",
    landmark: "The building has both single and split floors, near Jolshiri Cantonment School and College.",
    start: "February 2023",
    handover: "April 2026",
    coords: "23.811647,90.497381",
    features: ["5 katha plot","Ground + 8 floors","20 ft road","Single and split floors","Family living room","Lift access"],
    layouts: [{"area":2850,"bedrooms":4,"bathrooms":5,"balconies":3,"facing":"South"},{"area":1425,"bedrooms":3,"bathrooms":3,"balconies":3,"facing":"South"}],
    images: ["Completed exterior","Exterior render","Kitchen","Living space","Bedroom","Staircase"],
    plans: ["Single apartment","Two apartments"]
  },
  {
    id: "dream-house",
    name: "Dream House",
    status: "ongoing",
    plot: "010",
    road: "507",
    sector: "16",
    landmark: "Near Central Park and Link Bridge No. 3, with access to the 300 Feet Road.",
    start: "April 2024",
    handover: "October 2027",
    progress: "70%",
    coords: "23.8171507,90.4956028",
    features: ["5 katha plot","Ground + mezzanine + 8 floors","20 ft road","One flat per floor","Living and dining areas","Lift access"],
    layouts: [{"area":2850,"bedrooms":4,"bathrooms":5,"balconies":4,"facing":"West"}],
    images: ["Exterior render","Front elevation render"],
    plans: []
  },
  {
    id: "kabirs-castle",
    name: "Kabir’s Castle",
    status: "ongoing",
    plot: "011",
    road: "506B",
    sector: "12",
    landmark: "Near the lake, playground and Jolshiri Cantonment School and College.",
    start: "July 2024",
    handover: "January 2028",
    progress: "70%",
    coords: "23.813623,90.49849",
    features: ["5 katha plot","Ground + mezzanine + 8 floors","25 ft road","One flat per floor","Living and dining areas","Lift access"],
    layouts: [{"area":2850,"bedrooms":4,"bathrooms":5,"balconies":5,"facing":"South"}],
    images: ["Exterior render","Construction photo","Facade in progress"],
    plans: ["Typical floor"]
  },
  {
    id: "sakib-suhees-garden",
    name: "Sakib Suhee’s Garden",
    status: "ongoing",
    plot: "009",
    road: "506B",
    sector: "12",
    landmark: "Close to the lake, with one apartment on each residential floor.",
    start: "December 2023",
    handover: "March 2027",
    progress: "70%",
    coords: "23.813738,90.498374",
    features: ["5 katha plot","Ground + mezzanine + 8 floors","25 ft road","One flat per floor","Living and dining areas","Lift access"],
    layouts: [{"area":2850,"bedrooms":4,"bathrooms":5,"balconies":5,"facing":"South"}],
    images: ["Exterior render","Construction photo"],
    plans: ["Typical floor"]
  },
  {
    id: "mah-aziz",
    name: "Mah Aziz",
    status: "completed",
    plot: "002",
    road: "504A",
    sector: "17",
    landmark: "A completed corner residence on a 25-foot road in Sector 17.",
    features: ["5 katha plot","Ground + mezzanine + 8 floors","25 ft road","One flat per floor","Living and dining areas","Corner plot"],
    layouts: [{"area":2850,"bedrooms":4,"bathrooms":5,"balconies":5,"facing":"South"}],
    images: ["Exterior render"],
    plans: []
  },
  {
    id: "sector-12-road-406",
    name: "Sector 12 · Road 406",
    status: "ongoing",
    plot: "008",
    road: "406",
    sector: "12",
    landmark: "Near Jolshiri Cantonment School and College, with open space on two sides.",
    start: "October 2025",
    handover: "April 2030",
    progress: "Foundation work",
    features: ["5 katha plot","Ground + mezzanine + 8 floors","One flat per floor","Family living room","Lift access"],
    layouts: [{"area":2850,"bedrooms":4,"bathrooms":5,"balconies":5,"facing":"North and south"}],
    images: ["Exterior render","Street view render","Aerial render"],
    plans: ["Residential floor"]
  },
  {
    id: "project-10",
    name: "Project 10",
    status: "ongoing",
    plot: "050",
    road: "402",
    sector: "08",
    landmark: "Near the Army International Islamic Institute. The residential plan is preliminary.",
    start: "August 2025",
    handover: "August 2029",
    progress: "Foundation work",
    features: ["5 katha plot","Ground + mezzanine + 8 floors","25 ft road","One flat per floor","Family living room","Lift access"],
    layouts: [{"area":2850,"bedrooms":4,"bathrooms":5,"balconies":5,"facing":"East"}],
    images: [],
    plans: ["Preliminary layout"]
  },
  {
    id: "taqwa",
    name: "Taqwa",
    status: "upcoming",
    plot: "011",
    road: "407",
    sector: "13",
    landmark: "Concrete Builders is providing engineering support for this project opposite Central Park.",
    features: ["5 katha plot","Ground + mezzanine + 8 floors","25 ft road","One flat per floor","Family living room","Engineering support"],
    layouts: [{"area":2850,"bedrooms":4,"bathrooms":5,"balconies":5,"facing":"North"}],
    images: ["Exterior render"],
    plans: []
  }
];

const portfolio = records.map(item => {
  const { id, name, plot, road, sector } = item;
  const dir = 'assets/portfolio/' + id + '/';
  const plans = item.plans.map((caption, i) => ({
    caption, src: dir + 'plan-' + (i+1) + '.webp', thumb: dir + 'small-' + (i+1) + '.webp'
  }));
  const gallery = item.images.map((caption, i) => ({
    caption, alt: name + ' · ' + caption, src: dir + (i+1) + '.webp', thumb: dir + 'thumb-' + (i+1) + '.webp'
  }));
  const cover = gallery[0] || plans[0];
  return {
    ...item, gallery, plans, image: cover.thumb, alt: name + ' · ' + cover.caption,
    imageType: !gallery.length ? 'Preliminary plan' : cover.caption.includes('render') ? 'Render' : 'Photo',
    location: `Plot ${plot}, Road ${road}, Sector ${sector}, Jolshiri`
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
  return (min === max ? '' : min.toLocaleString('en-US') + ' & ') + projectArea(max);
}
const categories = ['ongoing', 'upcoming', 'completed'];
