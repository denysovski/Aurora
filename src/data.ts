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
  { label: 'Home', href: '#top' },
  { label: 'Service', href: '#expertise' },
  { label: 'Projects', href: '#work' },
  { label: 'Contact Us', href: '#contact' },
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
    img: workSavanna, title: 'Majestic Creatures of the African Savanna',
    text: "Capturing the Exquisite Majesty and Untamed Beauty of Africa's Most Iconic Big Cat",
    tags: ['Wildlife Portraits', 'Nature', 'Mammals', '#2023'], alt: 'A lion walking through tall savanna grass', pos: '50% 50%',
  },
  {
    img: workTemple, title: "A Temple's Serene Silhouette",
    text: 'The Five-Storey Pagoda of Kyoto Standing Quietly Against a Soft Evening Sky',
    tags: ['Travel', 'Architecture', 'Japan', '#2023'], alt: 'A five-storey pagoda above Kyoto at dusk', pos: '88% 50%',
  },
  {
    img: workPortrait, title: 'Moments Framed in Portraits',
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
  { label: 'About Us', href: '#about' },
  { label: 'Project', href: '#work' },
  { label: 'Services', href: '#expertise' },
  { label: 'Terms & Condition', href: 'terms/' },
];
