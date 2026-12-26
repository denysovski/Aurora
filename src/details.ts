/** The longer part of every project page: how it was thought out, what it is made of and what shaped it. */
import type { ImageMetadata } from 'astro';
import terrace from './assets/photos/dune-house-terrace.jpg';
import sauna from './assets/photos/dune-house-sauna.jpg';
import timber from './assets/photos/weathered-timber-detail.jpg';
import bedroom from './assets/photos/dune-house-bedroom.jpg';
import dining from './assets/photos/dune-house-dining-table.jpg';
import bath from './assets/photos/dune-house-bathroom.jpg';
import room from './assets/photos/dune-house-living-room.jpg';
import door from './assets/photos/dune-house-entrance.jpg';
import fire from './assets/photos/dune-house-fire-pit.jpg';
import veranda from './assets/photos/dune-house-veranda.jpg';
import stove from './assets/photos/dune-house-stove-chairs.jpg';

const materials = {
  larch: ['Weathered larch', 'Boards left without paint or oil. Sun and salt turn them silver grey, and that layer then protects the wood below.'],
  stone: ['Local stone', 'Collected on the plot and laid dry around the base, so the rain drains away and the wall meets the ground softly.'],
  steel: ['Blackened steel', 'Thin window frames and roof edges. The dark line disappears against the landscape and holds against the wind.'],
  glass: ['Triple glass', 'Tall panes without bars in the way. They keep the warmth in and turn the storm outside into something quiet.'],
  concrete: ['Polished concrete', 'One floor through the whole house. It stores the heat of the day and does not mind sand on bare feet.'],
  linen: ['Washed linen', 'Curtains, covers and bedding in the colours of dry grass. It creases, and it is meant to.'],
  oak: ['Solid oak', 'Tables and benches cut from thick boards and finished with wax. Marks from use become a part of them.'],
  slate: ['Dark slate', 'Rough on the wall and smooth under the feet. Water makes it almost black, like the rocks on the shore.'],
  wool: ['Raw wool', 'Blankets and rugs in natural shades, woven thick for the evenings when the fire burns low.'],
  beams: ['Dark timber beams', 'The structure stays visible. The beams carry the roof and give the rooms their rhythm.'],
  iron: ['Cast iron', 'One stove in the middle of the house. It heats the rooms, the kettle and wet gloves.'],
  cedar: ['Cedar', 'Light benches and walls that stay cool to the touch and fill the room with their scent when it gets hot.'],
  gravel: ['Shell gravel', 'Paths of crushed shells and small stones. They light up at dusk and need no lamps.'],
  grass: ['Dune grass', 'Replanted by hand after the build. Its roots hold the sand and hide the house within two summers.'],
  cord: ['Woven cord', 'Seats of paper cord on simple wooden frames, light enough to carry to the window.'],
} satisfies Record<string, [string, string]>;

type Detail = { more: string[]; made: (keyof typeof materials)[]; refs: [string, string][]; pic: ImageMetadata; picAlt: string };
const alts = {
  terrace: 'A covered timber terrace with a table, dunes and the sea behind it',
  sauna: 'A sauna with wooden benches and a window to the dunes',
  timber: 'Weathered timber boards, a black window frame and a stone base',
  bedroom: 'A bedroom with a linen bed and a glass wall facing the dunes',
  dining: 'A long wooden table under dark beams with dunes outside',
  bath: 'A bathroom with a freestanding tub, a slate shower and a view of the sea',
  room: 'A living room with dark beams, a wood stove and glass walls',
  door: 'A dark front door in a wall of vertical weathered boards',
  fire: 'A stone fire pit and a wooden path in front of the house',
  veranda: 'A covered veranda with a table, seen from the side',
  stove: 'Two woven chairs beside a black stove',
};

const details: Record<string, Detail> = {
  'Lonely Life in the Dunes': {
    more: ['We walked this land in three seasons before drawing anything. The house stands in a shallow dip between two dunes, where the wind passes over the roof and the forest closes the view to the road.', 'There is one track in and one path down to the beach. Everything else belongs to the grass.'],
    made: ['larch', 'grass', 'gravel', 'steel'], refs: [['Fishing sheds', 'Small, dark and low, always placed with their back to the weather.'], ['The line of the dunes', 'The roof never rises above the highest one.'], ['Old forest tracks', 'The access follows a path that was already there.']], pic: timber, picAlt: alts.timber },
  'A Roof between the Dunes and the Sea': {
    more: ['The plot is long and narrow, so the house is too. All rooms stand in one row and every one of them has its own piece of the horizon.', 'On the landward side the wall is almost closed. You arrive, open the door and only then see the water.'],
    made: ['larch', 'glass', 'steel', 'concrete'], refs: [['Boathouses', 'One simple roof over everything that matters.'], ['The horizon', 'A single level line that sets the height of every window.'], ['Driftwood', 'The colour we wait for the walls to reach.']], pic: terrace, picAlt: alts.terrace },
  'Silent House in the Dune Grass': {
    more: ['The brief was one sentence long: nobody should be able to tell that somebody lives here. We lowered the floor, darkened the timber and let the grass grow right up to the walls.', 'From inside it feels the other way round. You sit at the height of the grass and see a long way.'],
    made: ['larch', 'grass', 'glass', 'iron'], refs: [['Bird hides', 'A place to watch from without being seen.'], ['Tall grass in the wind', 'The vertical boards repeat its rhythm.'], ['A grey sky', 'The palette comes from a day without sun.']], pic: door, picAlt: alts.door },
  'A Table at the Edge of the Dunes': {
    more: ['The terrace has a roof, a back wall and one open side. It is the room that gets used most, from the first coffee to the last light.', 'The boards end where the sand begins, with no railing and no lawn in between.'],
    made: ['larch', 'oak', 'beams', 'grass'], refs: [['A porch at a summer house', 'Outside, but with a roof over your head.'], ['The tide', 'The table faces the water, so you always know the hour.'], ['Long meals', 'The seats are deep enough to stay for the evening.']], pic: dining, picAlt: alts.dining },
  'A Sauna Facing the Grass': {
    more: ['A small room at the quiet end of the house, with a window at eye level when you sit down. The grass moves, you do not.', 'After the heat a door leads straight outside. In winter the snow is three steps away.'],
    made: ['cedar', 'iron', 'stone', 'glass'], refs: [['Northern bathing huts', 'Wood, fire, water and nothing more.'], ['Cold sea', 'The path from the sauna leads towards it.'], ['Silence', 'No screen, no speaker and no clock on the wall.']], pic: bath, picAlt: alts.bath },
  'Timber Shaped by the Wind': {
    more: ['Three materials meet at this corner: timber, steel and stone. Each is left as it is, and each will look better in ten years than on the first day.', 'We test the boards on the plot over one winter and choose the ones the weather treats best.'],
    made: ['larch', 'steel', 'stone', 'grass'], refs: [['Old barns', 'Walls that nobody painted and that still stand.'], ['Bark', 'Rough outside, tight and dry inside.'], ['Dry stone walls', 'Built without mortar, so water always finds a way out.']], pic: door, picAlt: alts.door },
  'The Veranda out of the Wind': {
    more: ['Wind on this coast comes from one side for most of the year. The veranda sits on the other, tucked under the same roof as the house.', 'A slim window lets you look through the building to the sea, so you can watch the weather while you stay dry.'],
    made: ['larch', 'beams', 'oak', 'gravel'], refs: [['Farm porches', 'The place where boots, wood and people wait for the rain to pass.'], ['A ship deck', 'Straight boards and nothing you could trip over.'], ['Low winter sun', 'The depth of the roof lets it in and keeps the summer sun out.']], pic: veranda, picAlt: alts.veranda },
  'The House from Above': {
    more: ['Seen from the air the house is one rectangle, turned a few degrees so that both the morning and the evening sun reach the terrace.', 'The boardwalk floats above the sand on short posts. If the house ever goes, the dune closes over the holes in one season.'],
    made: ['steel', 'larch', 'gravel', 'grass'], refs: [['Boardwalks on the beach', 'They cross the sand and leave it alone.'], ['Field maps', 'We draw the wind before we draw the walls.'], ['Campfires', 'The fire pit is the second centre of the plan.']], pic: fire, picAlt: alts.fire },
  'A Door of Weathered Wood': {
    more: ['There is no porch light and no bell. The door is a little darker than the wall, heavy to the hand and quiet when it closes.', 'Behind it is a small room for coats and wet boots, so the storm stays outside for good.'],
    made: ['larch', 'steel', 'stone', 'concrete'], refs: [['Barn doors', 'Wide boards and honest hardware.'], ['Lighthouses', 'A thick wall you pass through to get to the warmth.'], ['Salt', 'The best finish on this coast, and it costs nothing.']], pic: timber, picAlt: alts.timber },
  'A Symphony of Serene Shores': {
    more: ['Winter is what this house was drawn for. The walls are twice as thick as usual, the roof carries deep snow and the windows face the low sun.', 'The wood store holds enough for a whole season. When the road closes, nothing in the house changes.'],
    made: ['larch', 'iron', 'glass', 'wool'], refs: [['Mountain huts', 'Small rooms around one source of heat.'], ['Snow light', 'White outside, warm timber inside.'], ['Winter harbours', 'A calm place while the sea does what it wants.']], pic: stove, picAlt: alts.stove },
  'A Serene Silhouette under the Mountains': {
    more: ['The mountain was here first, so the house follows it. The long side of the roof falls at the same angle as the slope behind, and from the coast the two shapes read as one.', 'Panels on the roof charge the batteries, and rain and a small spring fill the tank. A display by the door shows both, and after a week you stop looking at it.', 'Inside, the rooms open towards the ocean on one side and rest against the mountain on the other.'],
    made: ['larch', 'steel', 'glass', 'stone'], refs: [['Turf farms of the north', 'Low houses that lean into the land instead of standing on it.'], ['Basalt', 'The dark layers of the cliff gave us the tone of the boards.'], ['Shelters for shepherds', 'One roof, one fire and a clear view of the weather.']], pic: timber, picAlt: alts.timber },
  'Stones around the Fire Pit': {
    more: ['We found the stones while digging for the foundations and laid them where the ground was already flat. The circle is open to the sea and closed to the wind.', 'A few low seats are enough. On clear nights there is no other light as far as you can see.'],
    made: ['stone', 'gravel', 'larch', 'grass'], refs: [['Stone circles', 'The oldest way to say that people meet here.'], ['Beach fires', 'Driftwood, sand and time.'], ['Dark skies', 'We keep the lights of the house low and pointed down.']], pic: veranda, picAlt: alts.veranda },
  'A Living Room Open to the Dunes': {
    more: ['Two walls of this room are glass and the other two are quiet. The sofa, the stove and the low table form one island, so there is always space to walk along the windows.', 'The beams run towards the sea and take your eyes with them.'],
    made: ['beams', 'glass', 'concrete', 'linen'], refs: [['Observation decks', 'A room that exists for the sake of looking.'], ['Dry grass', 'Every fabric was matched to a handful of it.'], ['Workshops', 'Exposed structure, honest joints and good light.']], pic: stove, picAlt: alts.stove },
  'Waking Up with the Dunes': {
    more: ['The bed faces the glass, so the first thing you see is the weather. There is no television and no wardrobe, only a wall of dark slats that hides both the storage and the door.', 'The curtains are thick enough for summer nights that never get fully dark.'],
    made: ['linen', 'wool', 'beams', 'cord'], refs: [['Ship cabins', 'Everything has its place and nothing is in the way.'], ['First light', 'The window looks east, over the dunes.'], ['Sand after rain', 'The colour of the linen.']], pic: bath, picAlt: alts.bath },
  'A Long Table under Dark Beams': {
    more: ['One table for breakfast, work, maps and long dinners. It is made from two boards and stands exactly under the main beam.', 'The windows start at the height of the table top, so you sit almost inside the grass.'],
    made: ['oak', 'beams', 'cord', 'glass'], refs: [['Farm kitchens', 'The table is where the house happens.'], ['Carpenter benches', 'Thick wood that gets better with every scratch.'], ['Candlelight', 'The lamps hang low and light the table only.']], pic: room, picAlt: alts.room },
  'Moments Framed by Glass Walls': {
    more: ['The two chairs are light and can be moved, so the best seat follows the sun. The stove stands between them and the kitchen and warms both.', 'Every dark frame was placed from inside, from the height of somebody sitting down.', 'In a storm you hear the fire and almost nothing else. When it clears, a door the size of the wall slides away and the room becomes part of the terrace.'],
    made: ['glass', 'iron', 'cord', 'oak'], refs: [['Landscape photographs', 'Each window crops the dunes in its own way.'], ['Woven chairs', 'Mid century frames with seats made by hand.'], ['The stove as a hearth', 'Wherever it stands, people gather.']], pic: dining, picAlt: alts.dining },
  'A Bath with a View of the Sea': {
    more: ['The tub stands free in front of the window, so the sea is at eye level when you lie down. The shower is one wall of slate and a pane of glass, with a floor that dries by itself.', 'The floor is warm underfoot, and the towel rail runs on the heat that is left over from the stove.'],
    made: ['slate', 'glass', 'oak', 'linen'], refs: [['Tide pools', 'Dark stone, still water and the sky in it.'], ['Bath houses', 'Few things in the room and all the time you need.'], ['Wet rocks', 'The reason for the colour of the slate.']], pic: sauna, picAlt: alts.sauna },
  'A Sofa with a View': {
    more: ['The sofa is deep, low and slightly too long, on purpose. It has room for a book, a blanket and somebody asleep.', 'Its back is lower than the window, so the dunes stay in sight from the kitchen as well.'],
    made: ['linen', 'wool', 'oak', 'concrete'], refs: [['Dune hollows', 'Soft, sheltered and open to the sky.'], ['Slow Sundays', 'The brief for this corner of the house.'], ['Undyed cloth', 'Four natural shades in the whole room.']], pic: bedroom, picAlt: alts.bedroom },
};

export const detail = (title: string) => {
  const d = details[title]; if (!d) throw new Error(`No details for "${title}"`);
  return { ...d, made: d.made.map((k) => ({ name: materials[k][0], text: materials[k][1] })), refs: d.refs.map(([name, text]) => ({ name, text })) };
};
