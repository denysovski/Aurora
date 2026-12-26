/** Measurements, people and the short note on the projects page. The names belong to the invented studio, like the houses. */
type Row = [string, string];
type Spec = { size: Row[]; time: string; people: string; architect: string; lead: string; partner: Row; note: string; focus?: string };
const s = (size: Row[], time: string, people: string, architect: string, lead: string, partner: Row, note: string, focus?: string): Spec => ({ size, time, people, architect, lead, partner, note, focus });
const box = (h: string, w: string, d: string, last: Row): Row[] => [['Height', `${h} m`], ['Width', `${w} m`], ['Depth', `${d} m`], last];
const IDA = 'Ida Norvang', EMIL = 'Emil Harsund', KLARA = 'Klara Wintheim', OSKAR = 'Oskar Lindhavn';

const specs: Record<string, Spec> = {
  'Lonely Life in the Dunes': s(box('4.6', '18.2', '7.4', ['Plot', '3.8 ha']), '7 months', '20+ people', IDA, KLARA, ['Land survey', 'Hav & Sand'], 'Three seasons of walking before the first line on paper.', '50% 60%'),
  'A Roof between the Dunes and the Sea': s(box('4.4', '24.0', '6.2', ['Floor area', '138 m²']), '14 months', '40+ people', IDA, OSKAR, ['Timber frame', 'Tarn Joinery'], 'One room deep, so every window gets the horizon.', '50% 50%'),
  'Silent House in the Dune Grass': s(box('4.2', '19.6', '8.0', ['Floor area', '142 m²']), '16 months', '50+ people', EMIL, KLARA, ['Planting', 'Marram Works'], 'The grass was put back by hand, tuft by tuft.', '50% 50%'),
  'A Table at the Edge of the Dunes': s(box('3.1', '9.4', '5.6', ['Terrace area', '53 m²']), '4 months', '15+ people', EMIL, OSKAR, ['Decking', 'Tarn Joinery'], 'The room that gets used most has only two walls.', '42% 50%'),
  'A Sauna Facing the Grass': s(box('2.4', '3.8', '2.9', ['Window', '2.1 m²']), '3 months', '10+ people', IDA, OSKAR, ['Cedar lining', 'Still Rooms'], 'Seventy degrees inside, snow three steps away.', '45% 50%'),
  'Timber Shaped by the Wind': s([['Board width', '145 mm'], ['Board thickness', '28 mm'], ['Longest board', '5.4 m'], ['Facade area', '210 m²']], '12 months', '15+ people', EMIL, KLARA, ['Sawmill', 'Nordre Larch'], 'Every board spent one winter outside before it was chosen.', '45% 50%'),
  'The Veranda out of the Wind': s(box('3.0', '8.8', '4.2', ['Covered area', '37 m²']), '5 months', '20+ people', IDA, KLARA, ['Structure', 'Tarn Joinery'], 'Dinner outside, even with rain on the roof.', '50% 50%'),
  'The House from Above': s(box('4.8', '21.4', '8.6', ['Boardwalk', '64 m']), '18 months', '60+ people', EMIL, OSKAR, ['Foundations', 'Hav & Sand'], 'Turned a few degrees to catch both ends of the day.', '50% 50%'),
  'A Door of Weathered Wood': s([['Height', '2.4 m'], ['Width', '1.1 m'], ['Thickness', '92 mm'], ['Weight', '118 kg']], '8 weeks', '5+ people', IDA, KLARA, ['Hardware', 'Iron & Ember'], 'Heavy in the hand and quiet when it closes.', '50% 50%'),
  'A Symphony of Serene Shores': s(box('4.6', '20.8', '8.2', ['Wall thickness', '480 mm']), '17 months', '50+ people', EMIL, KLARA, ['Insulation', 'Warm Wall Studio'], 'Drawn for January, comfortable all year.', '50% 55%'),
  'A Serene Silhouette under the Mountains': s(box('5.2', '22.6', '9.4', ['Floor area', '176 m²']), '19 months', '60+ people', IDA, OSKAR, ['Energy', 'Farlight Power'], 'The roof falls at the same angle as the slope behind it.', '38% 50%'),
  'Stones around the Fire Pit': s([['Diameter', '4.8 m'], ['Depth', '0.6 m'], ['Seats', '8'], ['Stone', '6 t']], '5 weeks', '10+ people', EMIL, OSKAR, ['Stonework', 'Hav & Sand'], 'Every stone came out of our own foundations.', '45% 50%'),
  'A Living Room Open to the Dunes': s(box('3.9', '8.6', '6.4', ['Floor area', '55 m²']), '6 months', '25+ people', IDA, KLARA, ['Glazing', 'Clear North'], 'Two walls of glass, two walls of quiet.', '55% 50%'),
  'Waking Up with the Dunes': s(box('3.4', '5.8', '4.6', ['Floor area', '27 m²']), '4 months', '15+ people', EMIL, KLARA, ['Linen', 'Undyed'], 'The first thing you see is the weather.', '62% 50%'),
  'A Long Table under Dark Beams': s([['Height', '0.74 m'], ['Length', '3.2 m'], ['Width', '1.05 m'], ['Seats', '10']], '10 weeks', '10+ people', EMIL, OSKAR, ['Table', 'Tarn Joinery'], 'Two boards, one beam above and room for ten.', '66% 50%'),
  'Moments Framed by Glass Walls': s(box('3.6', '7.2', '5.4', ['Glass', '31 m²']), '6 months', '25+ people', IDA, KLARA, ['Stove', 'Iron & Ember'], 'The best seat in the house can be carried around.', '55% 50%'),
  'A Bath with a View of the Sea': s(box('3.2', '4.6', '3.8', ['Floor area', '17 m²']), '4 months', '15+ people', EMIL, OSKAR, ['Slate', 'Low Tide Stone'], 'Nobody walks past, so the glass stays clear.', '74% 50%'),
  'A Sofa with a View': s([['Seat height', '0.41 m'], ['Length', '3.1 m'], ['Depth', '1.08 m'], ['Linen', '24 m']], '9 weeks', '5+ people', IDA, KLARA, ['Upholstery', 'Undyed'], 'Slightly too long, on purpose.', '45% 50%'),
};
export const spec = (title: string) => { const x = specs[title]; if (!x) throw new Error(`No specs for "${title}"`); return x; };

/** Short words about the people we build with, placed between the photos. */
export const notes = [
  { who: 'With the carpenters', text: 'They taught us to leave the boards outside for a winter and to choose them only then.' },
  { who: 'With the land', text: 'We ask for one track in. The rest of the plot should not notice that we were here.' },
  { who: 'With the owners', text: 'The first question is never about rooms. It is about what you want to hear in the morning.' },
];
