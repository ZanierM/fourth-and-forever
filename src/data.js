/* ============================================================
   DATA: teams, colleges, positions, money, names
   Every team, college, coach and trophy here is invented.
   ============================================================ */

const CONFS = ['Liberty', 'Frontier'];
const DIVS = ['East', 'North', 'South', 'West'];

/* city, nickname, code, main colour, second colour, local tax on top of federal (rough), market size 1-5, helmet badge */
const TEAMS = [
  // Liberty East
  ['New York', 'Ironworkers', 'NYI', '#B5401A', '#F3E9DC', .11, 5, 'girder'],
  ['Boston', 'Lamplighters', 'BOS', '#23395B', '#FFC93C', .09, 4, 'lamp'],
  ['Buffalo', 'Snowplows', 'BUF', '#F2A900', '#1D1F21', .11, 2, 'plow'],
  ['Toronto', 'Voyageurs', 'TOR', '#14532D', '#F1DDB4', .16, 4, 'canoe'],
  // Liberty North
  ['Pittsburgh', 'Furnace', 'PIT', '#7A1B12', '#FF9A3D', .04, 3, 'flame'],
  ['Cleveland', 'Anvils', 'CLE', '#3C4650', '#E3E8EC', .05, 2, 'anvil'],
  ['Cincinnati', 'Steamboats', 'CIN', '#0F4C81', '#F7D9B0', .04, 2, 'boat'],
  ['Baltimore', 'Ospreys', 'BAL', '#5B2333', '#F4EDE4', .09, 3, 'bird'],
  // Liberty South
  ['Houston', 'Moonshots', 'HOU', '#2E2A72', '#D9DBFF', 0, 4, 'moon'],
  ['San Antonio', 'Drovers', 'SAN', '#6B3A18', '#FFE1A8', 0, 2, 'horseshoe'],
  ['Nashville', 'Twang', 'NSH', '#B3125B', '#FFE8F1', 0, 3, 'banjo'],
  ['Jacksonville', 'Herons', 'JAX', '#3F6FA3', '#F2F7FC', 0, 1, 'heron'],
  // Liberty West
  ['Las Vegas', 'Sundowners', 'LVS', '#8C1C6A', '#FFB45E', 0, 4, 'sunset'],
  ['Denver', 'Yetis', 'DEN', '#0B7189', '#EAFBFF', .044, 3, 'paw'],
  ['Kansas City', 'Pitmasters', 'KCP', '#2B1A17', '#FF7A2F', .047, 3, 'grill'],
  ['San Diego', 'Lifeguards', 'SDL', '#E5383B', '#FFFFFF', .133, 3, 'ring'],
  // Frontier East
  ['Philadelphia', 'Kites', 'PHI', '#0077B6', '#FFD93B', .07, 4, 'kite'],
  ['Washington', 'Filibusters', 'WSH', '#2A2D43', '#C9CDE0', .1, 4, 'podium'],
  ['Dallas', 'Rustlers', 'DAL', '#A35A12', '#1B1613', 0, 5, 'lasso'],
  ['London', 'Drizzle', 'LDN', '#4A6A7C', '#E4F1F7', .1, 5, 'umbrella'],
  // Frontier North
  ['Chicago', 'Gales', 'CHI', '#0A2F6B', '#8FD3FF', .05, 5, 'wind'],
  ['Detroit', 'Overdrive', 'DET', '#1C1C1E', '#B7F000', .05, 3, 'gear'],
  ['Milwaukee', 'Cheesemakers', 'MIL', '#D97706', '#FFF6DC', .077, 1, 'cheese'],
  ['Minnesota', 'Mosquitoes', 'MIN', '#40600F', '#FFD9DE', .0985, 3, 'mosquito'],
  // Frontier South
  ['Atlanta', 'Gridlock', 'ATL', '#33363B', '#FF5A3C', .052, 4, 'cone'],
  ['New Orleans', 'Trombones', 'NOT', '#54208A', '#FFD54A', .03, 2, 'trombone'],
  ['Tampa', 'Sunburn', 'TAM', '#F2637E', '#FFF3E8', 0, 3, 'sun'],
  ['Charlotte', 'Auditors', 'CLT', '#135E4B', '#E3F5EC', .04, 2, 'ledger'],
  // Frontier West
  ['Los Angeles', 'Stuntmen', 'LAS', '#C1121F', '#FFD60A', .133, 5, 'star'],
  ['San Francisco', 'Sourdoughs', 'SFO', '#A9713B', '#FFF4E0', .133, 4, 'loaf'],
  ['Seattle', 'Ferrymen', 'SEA', '#0C5C5E', '#F0FFFE', .099, 3, 'ferry'],
  ['Phoenix', 'Saguaros', 'PHX', '#4B7B2B', '#FFC2DE', .025, 3, 'cactus'],
].map((t, i) => ({ id: i, city: t[0], name: t[1], abbr: t[2], c1: t[3], c2: t[4], tax: t[5], mkt: t[6], icon: t[7],
  conf: i >> 4, div: (i >> 2) & 3, dv: i >> 2 }));

const divName = t => CONFS[TEAMS[t].conf] + ' ' + DIVS[TEAMS[t].div];
const full = t => TEAMS[t].city + ' ' + TEAMS[t].name;

/* tier 2 = powerhouse, 1 = solid, 0 = small */
const COLLEGES = [
  ['Gulf State', 'Barracudas', 2, '#00527A', '#FFB81C', 'barracuda'],
  ['Great Plains State', 'Twisters', 2, '#5A3E85', '#E9E3F5', 'tornado'],
  ['Magnolia A&M', 'Kingfishers', 2, '#1B4D8C', '#FF8A3D', 'kingfisher'],
  ['Lakeshore State', 'Sturgeon', 2, '#22463B', '#E8E1C9', 'sturgeon'],
  ['Cascade Union', 'Spruces', 2, '#1F5C3A', '#F3F0DF', 'spruce'],
  ['Tidewater State', 'Oystermen', 2, '#7B2D3B', '#E6E9EE', 'oyster'],
  ['Copper Valley', 'Dust Devils', 2, '#A6451C', '#FCE8D0', 'dust devil'],
  ['Blue Ridge State', 'Fiddlers', 2, '#22335C', '#F2B705', 'fiddler'],
  ['Ohio Valley Tech', 'Millers', 1, '#6A4A2B', '#F6E7C8', 'miller'],
  ['Prairie Union', 'Combines', 1, '#C48A00', '#1F2A1C', 'combine harvester'],
  ['High Desert State', 'Tumbleweeds', 1, '#8F5E2E', '#FFEFD2', 'tumbleweed'],
  ['Northern Lakes', 'Icebreakers', 1, '#1E5F8A', '#E5F5FF', 'icebreaker'],
  ['Bayou Tech', 'Crawdads', 1, '#A31621', '#FFE3C2', 'crawdad'],
  ['Harbour City', 'Foghorns', 1, '#3E4C59', '#FFD166', 'foghorn'],
  ['Piney Woods State', 'Woodpeckers', 1, '#8E1B1B', '#F1F1EC', 'woodpecker'],
  ['Sierra Poly', 'Marmots', 1, '#3B6E8F', '#FFF1D6', 'marmot'],
  ['Eastern Western State', 'Commuters', 0, '#44546A', '#F5F0E1', 'commuter'],
  ['St Swithin\u2019s', 'Fighting Librarians', 0, '#5C3A2E', '#F3E9DA', 'librarian'],
  ['Potato Valley State', 'Spuds', 0, '#7A5C2E', '#FFF4D9', 'potato'],
  ['Flatland College', 'Horizons', 0, '#2B6A8F', '#FFE9A8', 'horizon'],
  ['Three Forks A&M', 'Cutlery', 0, '#4B4F58', '#E8ECEF', 'fork'],
  ['Marshland Teachers', 'Red Pens', 0, '#B3202C', '#FFFFFF', 'red pen'],
  ['Cape Fogg', 'Keepers', 0, '#24505E', '#FCEFC7', 'lighthouse keeper'],
  ['Dry Creek State', 'Paddlers', 0, '#8A6D3B', '#EAF6F7', 'canoeist'],
].map((c, i) => ({ id: i, name: c[0], nick: c[1], tier: c[2], c1: c[3], c2: c[4], masc: c[5] }));

const TIER = ['Small college', 'Solid programme', 'Powerhouse'];
const BOWLS = ['Laminate Flooring Bowl', 'Regional Airport Bowl', 'Gravy Bowl', 'Sensible Shoes Bowl', 'Roofing Supplies Bowl',
  'Car Wash Bowl', 'Low-Interest Loan Bowl', 'Self-Storage Bowl', 'Gutter Guard Bowl', 'Lost Luggage Bowl'];

/* attribute: [key, label, type, weight]   P body, S technique, M reading the game
   pk1-pk2: peak years. wear: mileage a full season adds. hurt: injury chance per half season. */
const POS = {
  QB: { name: 'Quarterback', short: 'QB', pk1: 27, pk2: 33, wear: 3, hurt: .11, val: 5, boost: .56, fame: 2,
    blurb: 'Longest careers, biggest pay, and everything is your fault.',
    at: [['arm', 'Arm', 'P', .15], ['acc', 'Accuracy', 'S', .27], ['read', 'Reads', 'M', .24], ['poise', 'Poise', 'M', .16], ['mob', 'Mobility', 'P', .1], ['tough', 'Toughness', 'T', .08]] },
  RB: { name: 'Running back', short: 'RB', pk1: 23, pk2: 27, wear: 7, hurt: .2, val: -3, boost: .16, fame: 1.1,
    blurb: 'Hard mode. You\u2019ll peak early and they\u2019ll let you know about it.',
    at: [['spd', 'Speed', 'P', .22], ['vis', 'Vision', 'M', .22], ['pow', 'Power', 'P', .17], ['elu', 'Footwork', 'S', .19], ['hnd', 'Hands', 'S', .11], ['tough', 'Toughness', 'T', .09]] },
  WR: { name: 'Wide receiver', short: 'WR', pk1: 25, pk2: 29, wear: 4.4, hurt: .145, val: 1.5, boost: .19, fame: 1.4,
    blurb: 'Glamour, one-handed catches, and waiting for someone else to throw it.',
    at: [['spd', 'Speed', 'P', .22], ['rte', 'Routes', 'M', .24], ['hnd', 'Hands', 'S', .24], ['rel', 'Release', 'S', .13], ['str', 'Strength', 'P', .09], ['tough', 'Toughness', 'T', .08]] },
  EDGE: { name: 'Edge rusher', short: 'EDGE', pk1: 25, pk2: 29, wear: 5.2, hurt: .155, val: 2.5, boost: .2, fame: 1,
    blurb: 'Your job is to ruin the quarterback\u2019s afternoon.',
    at: [['bst', 'Burst', 'P', .23], ['pow', 'Power', 'P', .19], ['bnd', 'Bend', 'P', .13], ['tec', 'Technique', 'S', .22], ['mot', 'Motor', 'M', .14], ['tough', 'Toughness', 'T', .09]] },
  CB: { name: 'Cornerback', short: 'CB', pk1: 24, pk2: 28, wear: 4.6, hurt: .15, val: 1.5, boost: .18, fame: .9,
    blurb: 'Nobody notices you until the one time they do.',
    at: [['spd', 'Speed', 'P', .23], ['cov', 'Coverage', 'S', .26], ['ins', 'Instincts', 'M', .21], ['prs', 'Press', 'S', .12], ['tkl', 'Tackling', 'S', .09], ['tough', 'Toughness', 'T', .09]] },
  K: { name: 'Kicker', short: 'K', pk1: 27, pk2: 35, wear: .7, hurt: .03, val: -12, boost: .12, fame: .3,
    blurb: 'You can play until you\u2019re 45. Nobody will learn your name until you miss.',
    at: [['leg', 'Leg', 'P', .27], ['acc', 'Accuracy', 'S', .33], ['nrv', 'Nerve', 'M', .26], ['wnd', 'Wind', 'M', .09], ['ko', 'Kick-offs', 'P', .05], ['tkl', 'Tackling', 'X', 0]] },
};
const POSKEYS = ['QB', 'RB', 'WR', 'EDGE', 'CB', 'K'];

/* yearly pay in $m by overall rating: 60 65 70 75 80 85 90 95 99 */
const PAY = {
  QB: [1, 1.4, 3.2, 10, 26, 41, 52, 59, 65], WR: [.9, 1.1, 2.1, 6, 14, 24, 33, 39, 44], EDGE: [.9, 1.1, 2.4, 7, 16, 26, 36, 43, 49],
  CB: [.9, 1.1, 1.9, 5, 11, 18, 25, 30, 34], RB: [.9, 1, 1.5, 3, 6.5, 11, 15.5, 19, 22], K: [.9, 1, 1.2, 2, 3.2, 4.7, 6.1, 7.2, 8],
};
/* rookie four-year totals by pick, $m. First, 32nd and last picks follow published 2026 projections; the rest are interpolated. */
const SLOTS = [[1, 54.6], [5, 42], [10, 30], [20, 20], [32, 16.1], [33, 13.4], [64, 8.4], [100, 6.4], [150, 5.1], [257, 4.36]];
const MINPAY = [.885, 1.005, 1.075, 1.145, 1.215, 1.215, 1.215, 1.3];
const PSPAY = .24;

const NAMES = {
  first: ['Ray', 'Dale', 'Curtis', 'Walt', 'Lonnie', 'Gil', 'Merle', 'Vernon', 'Hollis', 'Desmond', 'Clyde', 'Barney', 'Otto', 'Leon', 'Roscoe', 'Emmett', 'Virgil', 'Lamar', 'Nate', 'Gus'],
  last: ['Ostrander', 'Grubbs', 'Kettleman', 'Birdsong', 'Tillery', 'Quarles', 'Mossman', 'Dalrymple', 'Crumley', 'Pettibone', 'Winkelman', 'Zabriskie', 'Stubblefield', 'Okonjo', 'Lindqvist', 'Yoder', 'Castellano', 'Trout', 'Hargreave', 'Szymanski', 'Bexley', 'Funderburk'],
  partner: ['Robin', 'Alex', 'Jamie', 'Quinn', 'Rowan', 'Ellis', 'Frankie', 'Marlowe', 'Nico', 'Sasha'],
  job: ['a piano tuner', 'an air-traffic controller', 'a map librarian', 'a paramedic', 'a structural engineer', 'a marine biologist', 'a supply teacher', 'a bridge inspector', 'a beekeeper', 'a tide forecaster'],
  kid: ['June', 'Otis', 'Wren', 'Mabel', 'Hank', 'Ida', 'Gus', 'Nell', 'Arlo', 'Dot'],
  dog: ['Kevin', 'Gravy', 'Punt', 'Colin', 'Biscuit', 'Fumble', 'Alan'],
};

const RANDOM_PLAYERS = ['Jack Benton', 'Tyrell Okafor-Jones', 'Danny Marsh', 'Marcus Applewhite', 'Theo Castleberry', 'Elijah Stroud', 'Cole Vandermeer', 'Isaiah Fontaine', 'Ben Hollis', 'Deshawn Pike', 'Sam Whitlock', 'Mateo Reyes'];

/* yard marks on the career field. The Hall of Fame is the end zone. */
const MARKS = [[10, 'A proper pro'], [22, 'Fan favourite'], [36, 'Household name'], [50, 'One of the best'], [68, 'Living legend'], [85, 'Hall of Fame argument'], [100, 'The Hall of Fame']];

const TITLE = 'Founders Bowl';
