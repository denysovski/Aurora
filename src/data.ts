import hero from './assets/photos/hero.jpg';
import thumbCabin from './assets/photos/thumb-cabin.jpg';
import thumbLake from './assets/photos/thumb-lake.jpg';
import land1 from './assets/photos/land-1.jpg';
import land2 from './assets/photos/land-2.jpg';
import land3 from './assets/photos/land-3.jpg';
import wild1 from './assets/photos/wild-1.jpg';
import wild2 from './assets/photos/wild-2.jpg';
import wild3 from './assets/photos/wild-3.jpg';
import arch1 from './assets/photos/arch-1.jpg';
import arch2 from './assets/photos/arch-2.jpg';
import arch3 from './assets/photos/arch-3.jpg';
import travel1 from './assets/photos/travel-1.jpg';
import travel2 from './assets/photos/travel-2.jpg';
import travel3 from './assets/photos/travel-3.jpg';
import portrait1 from './assets/photos/portrait-1.jpg';
import portrait2 from './assets/photos/portrait-2.jpg';
import portrait3 from './assets/photos/portrait-3.jpg';
import workSavanna from './assets/photos/work-savanna.jpg';
import workTemple from './assets/photos/work-temple.jpg';
import workPortrait from './assets/photos/work-portrait.jpg';
import award1 from './assets/photos/award-1.jpg';
import award2 from './assets/photos/award-2.jpg';
import award3 from './assets/photos/award-3.jpg';
import award4 from './assets/photos/award-4.jpg';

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
  { label: 'Awards', href: 'awards/' },
  { label: 'Contact Us', href: 'contact/' },
];

/** Hero: the three stories the progress bar counts through. */
export const heroSlides = [
  { img: hero, thumb: hero, title: 'Silent House in the Dune Grass', caption: 'Shot with Sony Alpha a7R', alt: 'A black timber house in tall dune grass under a grey sky' },
  { img: thumbCabin, thumb: thumbCabin, title: 'Lonely Life at the Baltimore', caption: 'Shot with Fujifilm GFX 100', alt: 'A small red cabin alone on a green hill' },
  { img: thumbLake, thumb: thumbLake, title: 'A Symphony of Serene Shores', caption: 'Shot with Canon EOS R5', alt: 'A boathouse on a still mountain lake' },
];

export const categories = [
  {
    id: 'landscape', name: 'Landscape',
    slides: [
      { img: land1, title: "Chasing Clouds at Mont Blanc's Pinnacle", place: 'Mont Blanc, France', alt: 'Granite cliffs and a pine valley under soft cloud' },
      { img: land2, title: 'Emerald Stillness of Lago di Braies', place: 'South Tyrol, Italy', alt: 'A wooden boat on a turquoise alpine lake' },
      { img: land3, title: 'First Light over the Southern Alps', place: 'Canterbury, New Zealand', alt: 'Snowy peaks above a wide forested valley' },
    ],
  },
  {
    id: 'wildlife', name: 'Wildlife',
    slides: [
      { img: wild1, title: 'The Quiet Gaze of the Leopard', place: 'Okavango Delta, Botswana', alt: 'A leopard resting on a mossy branch' },
      { img: wild2, title: 'A Fox at the Edge of Winter', place: 'Hokkaido, Japan', alt: 'A red fox standing against a blue background' },
      { img: wild3, title: 'Giants Crossing the Plains', place: 'Amboseli, Kenya', alt: 'Three elephants walking across grassland' },
    ],
  },
  {
    id: 'architectural', name: 'Architectural',
    slides: [
      { img: arch1, title: 'Lines of Light after Dusk', place: 'Melbourne, Australia', alt: 'A modern house glowing at night' },
      { img: arch2, title: 'Water, Stone and Shadow', place: 'Marbella, Spain', alt: 'A white villa above a long pool' },
      { img: arch3, title: 'The Cantilevered Summer House', place: 'Los Angeles, USA', alt: 'A two-storey modern house with a pool' },
    ],
  },
  {
    id: 'travel', name: 'Travel',
    slides: [
      { img: travel1, title: 'Evening Walk through Higashiyama', place: 'Kyoto, Japan', alt: 'A lantern-lit street with a pagoda at sunset' },
      { img: travel2, title: 'Fuji Rising above the Pagoda', place: 'Fujiyoshida, Japan', alt: 'Mount Fuji behind a red pagoda' },
      { img: travel3, title: 'Fog Lifting off the Golden Gate', place: 'San Francisco, USA', alt: 'The Golden Gate Bridge over blue water' },
    ],
  },
  {
    id: 'portrait', name: 'Portrait',
    slides: [
      { img: portrait1, title: 'Stories Written in a Face', place: 'Lisbon, Portugal', alt: 'Black and white profile portrait of a bearded man' },
      { img: portrait2, title: 'Stillness in Natural Light', place: 'Berlin, Germany', alt: 'Portrait of a man on a black background' },
      { img: portrait3, title: 'An Easy Smile at Golden Hour', place: 'Austin, USA', alt: 'A smiling man in a field at golden hour' },
    ],
  },
];

export const works = [
  {
    img: workSavanna, title: 'Majestic Creatures of the African Savanna', short: 'African Savanna',
    text: "Capturing the Exquisite Majesty and Untamed Beauty of Africa's Most Iconic Big Cat",
    tags: ['Wildlife Portraits', 'Nature', 'Mammals', '#2023'], alt: 'A lion walking through tall savanna grass', pos: '50% 50%',
  },
  {
    img: workTemple, title: "A Temple's Serene Silhouette", short: "A Temple's Silhouette",
    text: 'The Five-Storey Pagoda of Kyoto Standing Quietly Against a Soft Evening Sky',
    tags: ['Travel', 'Architecture', 'Japan', '#2023'], alt: 'A five-storey pagoda above Kyoto at dusk', pos: '88% 50%',
  },
  {
    img: workPortrait, title: 'Moments Framed in Portraits', short: 'Framed Portraits',
    text: 'A Wanderer Pausing in Open Fields, Where the Landscape Becomes Part of the Story',
    tags: ['Portraits', 'Outdoor', 'People', '#2022'], alt: 'A man seen from behind standing in a field', pos: '50% 50%',
  },
];

export const awards = [
  { year: '2015', name: 'Sony World Photography Awards', img: award1, title: 'A Quiet Afternoon in the Countryside', text: 'As the sun gently descends in the western sky, casting a warm golden glow upon the rolling hills and meadows, the countryside settles into a tranquil serenity.', alt: 'An old barn and silo in a field at sunset' },
  { year: '2017', name: 'Travel Photographer Of The Year', img: award2, title: 'Where the Mountain Meets the Temple', text: 'A clear winter morning above Fujiyoshida, when the pagoda and the snow-capped summit share one frame for a few quiet minutes.', alt: 'Mount Fuji behind a red pagoda' },
  { year: '2022', name: 'Magnum Photography Awards', img: award3, title: 'The Watchful Stag at Dawn', text: 'Low light through the long grass, one patient hour and a single glance back before the stag disappeared into the trees.', alt: 'A young deer standing in tall grass' },
  { year: '2023', name: 'International Photography Awards', img: award4, title: 'Emerald Stillness of Lago di Braies', text: 'Before the first visitors arrive, the alpine lake turns into a mirror and a lone rowing boat drifts across the reflection.', alt: 'A wooden boat on a turquoise alpine lake' },
];

export const contact = {
  address: ['436 Oak Avenue,', 'Cityville, MA 55783', 'United States'],
  phone: '+1 (555) 123-4567',
  email: 'creacy@hello.com',
};

export const footerNav = [
  { label: 'About Us', href: 'about/' },
  { label: 'Project', href: 'projects/' },
  { label: 'Services', href: 'services/' },
  { label: 'Terms & Condition', href: 'terms/' },
];

/** Footer directory above the bottom bar. */
export const footerCols = [
  { title: 'Studio', links: [{ label: 'Home', href: '' }, { label: 'About Us', href: 'about/' }, { label: 'Awards', href: 'awards/' }, { label: 'Contact Us', href: 'contact/' }] },
  { title: 'Services', links: [{ label: 'All services', href: 'services/' }, ...categories.map((c) => ({ label: c.name, href: `services/${c.id}/` }))] },
  { title: 'Projects', links: [{ label: 'All projects', href: 'projects/' }, ...works.map((w) => ({ label: w.short, href: `projects/${slug(w.title)}/` }))] },
  { title: 'Help', links: [{ label: 'Questions', href: 'faq/' }, { label: 'Book a call', href: 'contact/' }, { label: 'Terms & Condition', href: 'terms/' }, { label: 'Privacy', href: 'privacy/' }] },
];

export function slug(t: string) {
  return t.toLowerCase().replace(/'/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

/** One sentence or two per photograph, shown on its own page. */
const stories: Record<string, string> = {
  "Chasing Clouds at Mont Blanc's Pinnacle": 'The valley was still in shade when the cloud began to lift. We kept the river in the foreground so the eye walks slowly towards the peaks.',
  'Emerald Stillness of Lago di Braies': 'A lake this green looks unreal at noon. We waited for the wind to drop, until one wooden boat was the only thing moving.',
  'First Light over the Southern Alps': 'The first minutes of sun touch only the summits. The forest stays cold and blue, and that contrast carries the whole frame.',
  'The Quiet Gaze of the Leopard': 'He looked up once and settled again. A long lens kept us far enough away for the moment to stay his.',
  'A Fox at the Edge of Winter': 'Low sun, thin snow and a fox that stopped to listen. The plain blue background is the shadow of the hill behind it.',
  'Giants Crossing the Plains': 'Three elephants in a line, walking at their own pace. A vertical frame gives the open sky as much weight as the animals.',
  'Lines of Light after Dusk': 'For about ten minutes after sunset the sky and the rooms are equally bright. That is when a house explains itself.',
  'Water, Stone and Shadow': 'Photographed straight on, so the water repeats every horizontal line of the terrace above it.',
  'The Cantilevered Summer House': 'The upper floor hangs over the pool. We stood low, at the far corner, to let it float.',
  'Evening Walk through Higashiyama': 'The lanterns come on before the sky turns dark. Two people in kimono gave the street its scale.',
  'Fuji Rising above the Pagoda': 'A clear morning is never promised here. The pagoda sits at the edge of the frame and leaves the middle to the mountain.',
  'Fog Lifting off the Golden Gate': 'The bridge appears in pieces as the fog leaves. From the headland it reads as one long red line over blue water.',
  'Stories Written in a Face': 'One window, one plain wall and a profile. Without colour, only the light and the lines of the face are left.',
  'Stillness in Natural Light': 'A dark background and a single soft light from the side. We talked for a while and took the picture in a pause.',
  'An Easy Smile at Golden Hour': 'Late sun behind the grass and a joke just out of frame. The best portraits rarely come from posing.',
  'Majestic Creatures of the African Savanna': 'He crossed in front of us without a glance. We kept the shutter fast and the frame wide enough to show where he was going.',
  "A Temple's Serene Silhouette": 'After sunset the pagoda turns into a shape and the city behind it into small lights. The red leaves hold the last of the colour.',
  'Moments Framed in Portraits': 'A portrait does not need a face. The jacket, the grass and the distance say enough about the person standing there.',
};
const workCat = ['wildlife', 'travel', 'portrait'];
const workPlace = ['African savanna', 'Kyoto, Japan', 'Open country'];

/** Everything with its own page under /projects/. */
export const projects = [
  ...works.map((w, i) => ({ slug: slug(w.title), title: w.title, img: w.img, alt: w.alt, place: workPlace[i], cat: workCat[i], text: stories[w.title] })),
  ...categories.flatMap((c) => c.slides.map((s) => ({ slug: slug(s.title), title: s.title, img: s.img, alt: s.alt, place: s.place, cat: c.id, text: stories[s.title] }))),
];
export const catName = (id: string) => categories.find((c) => c.id === id)!.name;

export const services: Record<string, { lead: string; text: string; includes: string[] }> = {
  landscape: { lead: 'Wide places, photographed at the hour they look most like themselves.', text: 'For hotels, regions, publishers and walls that need more than a stock view. We scout the place first, then come back when the light is right.', includes: ['Location scouting and a light plan', 'Sunrise and sunset sessions', 'Colour-managed files ready for large prints'] },
  wildlife: { lead: 'Patience, distance and respect for the animal in the frame.', text: 'For conservation projects, magazines and lodges. We work with long lenses and local guides, and never bait or disturb the animals.', includes: ['Planning with local guides', 'Long-lens work from a safe distance', 'Captions with species and place'] },
  architectural: { lead: 'Buildings shown the way their architect drew them.', text: 'For architects, developers and hotels. Straight lines, true proportions and the short window when inside and outside light meet.', includes: ['A shot list agreed with the architect', 'Day, dusk and interior views', 'Corrected perspective and clean retouching'] },
  travel: { lead: 'Streets, people and weather, told as one story.', text: 'For travel brands and editors who need a full set, from the wide opening picture to the small detail that makes it real.', includes: ['A story outline before departure', 'A balanced set of wide, middle and close views', 'Permissions for recognisable people'] },
  portrait: { lead: 'Natural light, no stiff poses and time to talk first.', text: 'For people, teams and artists. Outdoors or by a window, at a pace that lets you forget about the camera.', includes: ['A short call before the session', 'One or two locations', 'A private gallery to choose from'] },
};

export const steps = [
  { title: 'Talk', text: 'A short call about the place, the purpose and the date.' },
  { title: 'Plan', text: 'A quote with a shot list. The date is confirmed with a 30 % deposit.' },
  { title: 'Shoot', text: 'We come early, wait for the light and stay until the set is complete.' },
  { title: 'Deliver', text: 'Edited photographs in a private online gallery within 21 days.' },
];

export const faq = [
  { q: 'How do I book a session?', a: 'Write to us through the contact page with the place, the date and what the pictures are for. We reply with a quote, and the date is yours once it is accepted and the 30 % deposit is paid.' },
  { q: 'When will I get the photographs?', a: 'Within 21 days of the shoot, in a private online gallery with full resolution and web sizes.' },
  { q: 'What if the weather turns?', a: 'You can move the date once, free of charge, up to 14 days before the shoot. For outdoor work we also agree on a backup day in the quote.' },
  { q: 'How may I use the pictures?', a: 'The licence covers the use agreed in your quote. If you need more later, for example an advertising campaign, we extend it.' },
  { q: 'Do you travel?', a: 'Yes. Travel costs are part of the quote, so the price you accept is the final one.' },
  { q: 'Can I ask for a different edit?', a: 'Yes. Tell us which pictures and what you would change, and we will adjust them before the final delivery.' },
];
