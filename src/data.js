export const assetPath = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`

export const activities = [
  { title: 'Geological Mapping Fieldwork', category: 'Fieldwork', icon: 'mountain', text: 'Build practical geological mapping skills through field observation and documentation.' },
  { title: 'Earth Science Research', category: 'Academics', icon: 'gem', text: 'Develop research skills and share information about Earth Science and related technologies.' },
  { title: 'Skills Training', category: 'Training', icon: 'map', text: 'Strengthen practical, teamwork, leadership and innovation skills through student learning activities.' },
  { title: 'Student Mentorship', category: 'Mentorship', icon: 'briefcase', text: 'Encourage mentorship and exchange between Earth Sciences students, alumni and lecturers.' },
  { title: 'Academic & Professional Exchange', category: 'Professional', icon: 'pickaxe', text: 'Connect members with organizations and societies working toward similar aims.' },
  { title: 'Student Representation & Welfare', category: 'Community', icon: 'leaf', text: 'Provide a platform for Earth Sciences students to represent their interests and support their welfare.' },
]

export const events = [
  { id: 1, title: 'Geological Mapping Field Day', date: '2026-12-12', time: '08:00', venue: 'MUST Campus & Field Site', category: 'Field Trip', status: 'Upcoming', image: assetPath('images/malawi-field-1.jpg'), description: 'A hands-on introduction to mapping techniques, compass use and outcrop documentation.' },
  { id: 2, title: 'GIS for Earth Scientists', date: '2026-12-19', time: '14:00', venue: 'Science Laboratory 4', category: 'Workshop', status: 'Upcoming', image: assetPath('images/member-group-1.jpg'), description: 'Practical training in geospatial analysis using open-source mapping software.' },
  { id: 3, title: 'Student Research Showcase', date: '2026-11-21', time: '10:00', venue: 'Ndata Hall', category: 'Conference', status: 'Completed', image: assetPath('images/member-group-2.jpg'), description: 'Society members presented ongoing research, posters and geological investigations.' },
]

export const projects = [
  { id: 'qwerty-quarry', title: 'Quarry Geological Investigation', summary: 'Lithological logging and rock strength assessment.', status: 'In progress', image: assetPath('images/malawi-field-1.jpg'), contributors: ['Geology Team', 'MESS Members'], description: 'A student-led assessment of quarry geology, material variation and engineering applications.' },
  { id: 'watershed-gis', title: 'Upper Watershed GIS Mapping', summary: 'Mapping drainage, land use and erosion risk.', status: 'In progress', image: assetPath('images/malawi-field-2.jpg'), contributors: ['GIS Team'], description: 'A geospatial project that combines field observations with satellite-derived information.' },
  { id: 'geological-heritage', title: 'Malawi Geological Heritage', summary: 'Documenting accessible geological heritage sites.', status: 'Planning', image: assetPath('images/member-group-5.jpg'), contributors: ['Outreach Team'], description: 'A growing catalogue of notable landscapes, rock exposures and educational destinations.' },
]

export const gallery = [
  { category: 'Geological Sites', title: 'MESS geological fieldwork', image: assetPath('images/malawi-field-1.jpg') },
  { category: 'Field Trips', title: 'Malawi field excursion', image: assetPath('images/malawi-field-2.jpg') },
  { category: 'Society Meetings', title: 'MESS members together', image: assetPath('images/member-group-1.jpg') },
  { category: 'Workshops', title: 'MESS workshop group', image: assetPath('images/member-group-2.jpg') },
  { category: 'Community Outreach', title: 'MESS community activity', image: assetPath('images/member-group-3.jpg') },
  { category: 'Field Trips', title: 'MESS field team', image: assetPath('images/member-group-4.jpg') },
  { category: 'Society Meetings', title: 'MESS society members', image: assetPath('images/member-group-5.jpg') },
]

export const resources = [
  { title: 'Introduction to Mineralogy', category: 'Mineralogy', type: 'PDF', description: 'Core concepts, crystal systems and mineral identification.', url: '#' },
  { title: 'Field Mapping Guide', category: 'Geological Mapping', type: 'PDF', description: 'A practical guide to field notes, traverses and map compilation.', url: '#' },
  { title: 'QGIS for Geoscientists', category: 'GIS & QGIS', type: 'External link', description: 'A curated collection of spatial data and mapping tutorials.', url: 'https://qgis.org/' },
  { title: 'Structural Geology Notes', category: 'Structural Geology', type: 'PDF', description: 'Folds, faults, stereonets and geological structures.', url: '#' },
]

export const leadership = [
  { name: 'Kondwani Chabwera', position: 'President', year: 'Year 3' },
  { name: 'Praise Mghogho', position: 'Vice President', year: 'Year 2' },
  { name: 'Uchizi Nyondo', position: 'Secretary', year: 'Year 2' },
  { name: 'Clifford Namputu', position: 'Vice Secretary', year: 'Year 3' },
  { name: 'Stephano Lawrent', position: 'Financial Controller', year: 'Year 3' },
  { name: 'Maclean Simenti', position: 'Academic Director', year: 'Year 2' },
  { name: 'Victor Likome', position: 'Publicity Director', year: 'Year 2' },
  { name: 'Tawonga Siwu', position: 'Project Manager', year: 'Year 2' },
  { name: 'Frank Sopo', position: 'Vice Project Manager', year: 'Year 2' },
  { name: 'Precious Moses', position: 'Social Welfare Director', year: 'Year 2' },
  { name: 'Joy Pompi', position: 'Committee Member', year: 'Year 1' },
  { name: 'Seretse Gondwe', position: 'Committee Member', year: 'Year 1' },
  { name: 'Vianney Chiromo', position: 'Committee Member', year: 'Year 1' },
  { name: 'Anthony Longwe', position: 'Committee Member', year: 'Year 1' },
]
