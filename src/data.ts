import houseSofa from './assets/photos/dune-house-sofa-table.jpg';
import houseStove from './assets/photos/dune-house-stove-chairs.jpg';
import houseMountains from './assets/photos/house-under-mountains.jpg';
import houseGrass from './assets/photos/dune-house-tall-grass.jpg';
import houseGrassTall from './assets/photos/dune-house-tall-grass-tall.jpg';
import houseFar from './assets/photos/dune-house-landscape.jpg';
import houseFarTall from './assets/photos/dune-house-landscape-tall.jpg';
import houseWinter from './assets/photos/dune-house-winter.jpg';
import houseWinterTall from './assets/photos/dune-house-winter-tall.jpg';
import houseSea from './assets/photos/dune-house-sea-view.jpg';
import houseVeranda from './assets/photos/dune-house-veranda.jpg';
import houseRoom from './assets/photos/dune-house-living-room.jpg';
import houseFire from './assets/photos/dune-house-fire-pit.jpg';
import houseDoor from './assets/photos/dune-house-entrance.jpg';
import houseAerial from './assets/photos/dune-house-aerial.jpg';
import houseTerrace from './assets/photos/dune-house-terrace.jpg';
import houseSauna from './assets/photos/dune-house-sauna.jpg';
import houseTimber from './assets/photos/weathered-timber-detail.jpg';
import houseBedroom from './assets/photos/dune-house-bedroom.jpg';
import houseDining from './assets/photos/dune-house-dining-table.jpg';
import houseBath from './assets/photos/dune-house-bathroom.jpg';

export const nav = [
  { label: 'Home', href: '' },
  { label: 'Service', href: 'services/' },
  { label: 'Projects', href: 'projects/' },
  { label: 'Contact Us', href: 'contact/' },
];
export const menuNav = [
  { label: 'Home', href: '' },
  { label: 'About Us', href: 'about/' },
  { label: 'Services', href: 'services/' },
  { label: 'Projects', href: 'projects/' },
  { label: 'Seasons', href: 'seasons/' },
  { label: 'Contact Us', href: 'contact/' },
];

/** Hero: the three stories the progress bar counts through. `tall` is the crop for phones. */
export const heroSlides = [
  { img: houseGrass, tall: houseGrassTall, title: 'Silent House in the Dune Grass', caption: 'Hidden in the tall grass', alt: 'A dark timber house behind tall dune grass under a grey sky' },
  { img: houseFar, tall: houseFarTall, title: 'Lonely Life in the Dunes', caption: 'No neighbours, only forest', alt: 'A small timber house alone in wide green dunes with a forest and the sea behind it' },
  { img: houseWinter, tall: houseWinterTall, title: 'A Symphony of Serene Shores', caption: 'Warm inside, all winter', alt: 'A timber house in snow beside a calm winter sea at dusk' },
];

export const categories = [
  {
    id: 'land', name: 'Land', service: 'Finding the land',
    slides: [
      { img: houseFar, title: 'Lonely Life in the Dunes', place: 'Dune coast', alt: 'A small timber house alone in wide green dunes with a forest and the sea behind it' },
      { img: houseSea, title: 'A Roof between the Dunes and the Sea', place: 'Dune coast', alt: 'A timber house with a wooden terrace in green dunes, the sea on the horizon' },
      { img: houseGrass, title: 'Silent House in the Dune Grass', place: 'Dune coast', alt: 'A dark timber house behind tall dune grass under a grey sky' },
    ],
  },
  {
    id: 'nature', name: 'Nature', service: 'Living with nature',
    slides: [
      { img: houseTerrace, title: 'A Table at the Edge of the Dunes', place: 'Dune coast', alt: 'A covered timber terrace with a table, dunes and the sea behind it' },
      { img: houseSauna, title: 'A Sauna Facing the Grass', place: 'Dune coast', alt: 'A sauna with wooden benches and a window to the dunes' },
      { img: houseTimber, title: 'Timber Shaped by the Wind', place: 'North coast', alt: 'Weathered timber boards, a black window frame and a stone base' },
    ],
  },
  {
    id: 'houses', name: 'Houses', service: 'House building',
    slides: [
      { img: houseVeranda, title: 'The Veranda out of the Wind', place: 'Dune coast', alt: 'A timber house with a covered veranda and a table, seen from the side' },
      { img: houseAerial, title: 'The House from Above', place: 'Dune coast', alt: 'A timber house with a terrace, a boardwalk and a fire pit seen from the air' },
      { img: houseDoor, title: 'A Door of Weathered Wood', place: 'Dune coast', alt: 'A dark wooden front door in a wall of vertical weathered boards' },
    ],
  },
  {
    id: 'off-grid', name: 'Off-grid', service: 'Off-grid living',
    slides: [
      { img: houseWinter, title: 'A Symphony of Serene Shores', place: 'Dune coast, winter', alt: 'A timber house in snow beside a calm winter sea at dusk' },
      { img: houseMountains, title: 'A Serene Silhouette under the Mountains', place: 'North coast', alt: 'A timber house by the sea below a dark mountain covered in cloud' },
      { img: houseFire, title: 'Stones around the Fire Pit', place: 'Dune coast', alt: 'A stone fire pit and a wooden path in front of a glazed timber house' },
    ],
  },
  {
    id: 'interiors', name: 'Interiors', service: 'Interiors',
    slides: [
      { img: houseRoom, title: 'A Living Room Open to the Dunes', place: 'Dune coast', alt: 'A living room with dark beams, a wood stove and glass walls facing the dunes' },
      { img: houseBedroom, title: 'Waking Up with the Dunes', place: 'Dune coast', alt: 'A bedroom with a linen bed and a glass wall facing the dunes' },
      { img: houseDining, title: 'A Long Table under Dark Beams', place: 'Dune coast', alt: 'A long wooden table under dark beams with dunes outside' },
      { img: houseStove, title: 'Moments Framed by Glass Walls', place: 'Dune coast', alt: 'Two woven chairs, a wooden table and a black stove in front of glass walls' },
      { img: houseBath, title: 'A Bath with a View of the Sea', place: 'Dune coast', alt: 'A bathroom with a freestanding tub, a slate shower and a view of the sea' },
      { img: houseSofa, title: 'A Sofa with a View', place: 'Dune coast', alt: 'A grey linen sofa facing the dunes through tall windows' },
    ],
  },
];

/** The three cards on the home page. Titles match the photos above, so each opens its own project. */
export const works = [
  {
    img: houseTerrace, title: 'A Table at the Edge of the Dunes', short: 'Edge of the Dunes',
    text: 'A Roof, a Long Table and the Sea on the Horizon, with Nobody Else at the Next One',
    tags: ['Nature', 'Terrace', 'Open dunes', 'Sea view'], alt: 'A covered timber terrace with a table, dunes and the sea behind it', pos: '50% 50%',
  },
  {
    img: houseMountains, title: 'A Serene Silhouette under the Mountains', short: 'Under the Mountains',
    text: 'A Timber House between a Dark Mountain and the Ocean, with No Other Roof in Sight',
    tags: ['Off-grid', 'Timber', 'Ocean', 'Mountains'], alt: 'A timber house by the sea below a dark mountain covered in cloud', pos: '42% 50%',
  },
  {
    img: houseStove, title: 'Moments Framed by Glass Walls', short: 'Framed by Glass',
    text: 'A Wood Stove, Two Woven Chairs and the Ocean, Where the Landscape Becomes Part of the Room',
    tags: ['Interiors', 'Wood stove', 'Glass walls', 'Dunes'], alt: 'Two woven chairs, a wooden table and a black stove in front of glass walls', pos: '58% 50%',
  },
];

/** One year in a remote house, told in four rows. */
export const seasons = [
  { id: 'spring', year: 'Spring', name: 'The first breakfast outside', img: houseTerrace, title: 'A Table at the Edge of the Dunes', text: 'The grass comes back and the first warm mornings move breakfast to the terrace. The dunes turn green, and the only sound is the sea behind them.', alt: 'A covered timber terrace with a table, dunes and the sea behind it' },
  { id: 'summer', year: 'Summer', name: 'Long evenings on the terrace', img: houseSea, title: 'A Roof between the Dunes and the Sea', text: 'Doors stay open until late. You hear the ocean from every room and see nobody on the path.', alt: 'A timber house with a wooden terrace in green dunes, the sea on the horizon' },
  { id: 'autumn', year: 'Autumn', name: 'Storms you can watch from the sofa', img: houseGrass, title: 'Silent House in the Dune Grass', text: 'The wind moves the grass and the clouds hang low. Inside, the stove is lit and the thick timber walls keep the noise out.', alt: 'A dark timber house behind tall dune grass under a grey sky' },
  { id: 'winter', year: 'Winter', name: 'Snow, smoke and a calm sea', img: houseWinter, title: 'A Symphony of Serene Shores', text: 'Snow covers the terrace and the road goes quiet. The house keeps its own warmth, light and water until spring.', alt: 'A timber house in snow beside a calm winter sea at dusk' },
];

export const contact = {
  address: ['436 Oak Avenue,', 'Cityville, MA 55783', 'United States'],
  phone: '+1 (555) 123-4567',
  email: 'aurora@hello.com',
};

export const footerNav = [
  { label: 'About Us', href: 'about/' },
  { label: 'Project', href: 'projects/' },
  { label: 'Services', href: 'services/' },
  { label: 'Terms & Condition', href: 'terms/' },
];

/** Footer directory above the bottom bar. */
export const footerCols = [
  { title: 'Company', links: [{ label: 'Home', href: '' }, { label: 'About Us', href: 'about/' }, { label: 'Seasons', href: 'seasons/' }, { label: 'Contact Us', href: 'contact/' }] },
  { title: 'Services', links: [{ label: 'All services', href: 'services/' }, ...categories.map((c) => ({ label: c.name, href: `services/${c.id}/` }))] },
  { title: 'Projects', links: [{ label: 'All projects', href: 'projects/' }, ...works.map((w) => ({ label: w.short, href: `projects/${slug(w.title)}/` }))] },
  { title: 'Help', links: [{ label: 'Questions', href: 'faq/' }, { label: 'Book a call', href: 'contact/' }, { label: 'Terms & Condition', href: 'terms/' }, { label: 'Privacy', href: 'privacy/' }] },
];

export function slug(t: string) {
  return t.toLowerCase().replace(/'/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

/** One sentence or two per project, shown on its own page. */
const stories: Record<string, string> = {
  'Lonely Life in the Dunes': 'Forest on one side, ocean on the other and open dunes all around. The house takes up only a small corner of the land, and the rest stays as wild as it was.',
  'A Roof between the Dunes and the Sea': 'The terrace runs along the side that is sheltered from the wind. From the table you look straight over the dunes to the water.',
  'Silent House in the Dune Grass': 'From the path you see a roof, a chimney and the sky. The grass hides the rest, so the house keeps its privacy without a single fence.',
  'A Table at the Edge of the Dunes': 'A roof, a long table and the dunes a few steps away. Most days here begin and end on this terrace, with the sea on the horizon and nobody in between.',
  'A Sauna Facing the Grass': 'Warm wood, hot stones and one window. You sit at the height of the grass and watch the wind move through it while the heat does its work.',
  'Timber Shaped by the Wind': 'Up close the house is only timber, steel and stone. The weather finishes the surface, so no two boards ever look the same.',
  'The Veranda out of the Wind': 'The roof reaches out over the table and keeps out the rain and the sea wind. You can eat outside on days when others stay in.',
  'The House from Above': 'From the air the plan becomes clear: one simple house, a terrace, a boardwalk and a fire pit. Everything else is left to the dunes.',
  'A Door of Weathered Wood': 'The timber is left untreated and turns silver grey in the salt air. In a few years the house looks as if it has always been here.',
  'A Symphony of Serene Shores': 'Snow on the terrace, smoke from the chimney and a calm sea. Thick insulation and one stove keep the rooms warm when the road is closed.',
  'A Serene Silhouette under the Mountains': 'The slope of the roof repeats the line of the mountain. The house makes its own power and collects its own water, because the last cable ends far away.',
  'Stones around the Fire Pit': 'The stones come from the plot itself. A wooden path leads from the kitchen door to the fire, and on a clear night it is the best seat in the house.',
  'A Living Room Open to the Dunes': 'Glass from the floor to the beams on two sides. The room is built around the view, with the stove in the middle and the ocean on the horizon.',
  'Moments Framed by Glass Walls': 'Dark frames divide the dunes into separate pictures. Deep glass and thick walls keep the storm outside while you watch it.',
  'Waking Up with the Dunes': 'The bed looks straight out through the glass. Morning light comes over the dunes, moves across the linen and wakes you up without an alarm.',
  'A Long Table under Dark Beams': 'Room for ten people, or for two and a lot of maps. The table follows the main beam, and the dunes fill the windows behind it.',
  'A Bath with a View of the Sea': 'A freestanding tub, a shower of dark slate and the sea in the window. Nobody walks past, so the glass can stay clear.',
  'A Sofa with a View': 'Linen, wood and stone, and nothing that asks for attention. The room stays quiet, so the grass outside can move.',
};
/** Everything with its own page under /projects/. */
const every = [
  ...categories.flatMap((c) => c.slides.map((s) => ({ slug: slug(s.title), title: s.title, img: s.img, alt: s.alt, place: s.place, cat: c.id, text: stories[s.title] }))),
];
export const projects = every.filter((p, i) => every.findIndex((x) => x.slug === p.slug) === i);
export const catName = (id: string) => categories.find((c) => c.id === id)!.name;

export const services: Record<string, { lead: string; text: string; includes: string[] }> = {
  land: { lead: 'Plots by the ocean, far from the next house.', text: 'We look for land where you hear the sea and nobody else. Before you decide, we walk it with you and check the access, the ground, the wind and what may be built there.', includes: ['A search for plots that match your idea of distance', 'A visit to the land together with you', 'A check of access, ground and building rules'] },
  nature: { lead: 'A house that leaves the land the way it found it.', text: 'Remote places stay special only if they stay wild. We keep the building small on its plot, protect the ground during the work and leave the old paths open.', includes: ['One track for machines, the rest left untouched', 'Native grass and stone instead of a garden', 'No fences unless you need them'] },
  houses: { lead: 'Timber houses made for salt, wind and silence.', text: 'Simple shapes, thick walls and large windows towards the water. We design the house for its exact spot, prepare it in parts and put it together on site.', includes: ['A design drawn for your plot and its views', 'Weathered timber that needs little care', 'One contact person from the drawing to the keys'] },
  'off-grid': { lead: 'Power, water and heat, even where the road ends.', text: 'Living far away should not mean living without comfort. We plan energy, water and heating so the house can look after itself for weeks.', includes: ['Solar power with battery storage', 'Your own water source and treatment', 'A wood stove and insulation for hard winters'] },
  interiors: { lead: 'Warm, quiet rooms that look out to the sea.', text: 'Wood, linen, stone and as little else as possible. We plan the rooms around the view and the stove, and can furnish the house so you arrive with one bag.', includes: ['Rooms planned around the view', 'Natural materials that age well', 'Furniture and lighting, if you want them'] },
};

export const steps = [
  { title: 'Talk', text: 'A short call about how you want to live and how far away.' },
  { title: 'Walk', text: 'We visit the land together and listen to it for a while.' },
  { title: 'Build', text: 'The house is prepared in parts and put together on site.' },
  { title: 'Arrive', text: 'You get the keys, a warm stove and a view with nobody in it.' },
];

export const faq = [
  { q: 'How remote are the places?', a: 'You choose. Some people want a village within a short drive, others want no light on the horizon. We look for land that fits your idea of distance.' },
  { q: 'Can I bring my own land?', a: 'Yes. We visit it, check the access, the ground and the building rules, and tell you honestly whether a house there makes sense.' },
  { q: 'How does a house work without the grid?', a: 'Solar panels and batteries cover the power, water comes from your own source and the stove helps with the heat. We size everything for the place and the way you live.' },
  { q: 'What about storms and salt air?', a: 'The houses are built for them. The shape is low and simple, the timber may weather, and the details are chosen for wind and salt.' },
  { q: 'How do people reach the house in winter?', a: 'We look at the access before you buy the land. If the road can close, we plan storage, fuel and water so you can stay in comfort until it opens.' },
  { q: 'How do we start?', a: 'With a call. Write to us through the contact page, tell us which coast you dream about, and we will suggest a time to talk.' },
];
