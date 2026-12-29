/* ============================================================
   DATA: teams, colleges, positions, money, names
   The teams and colleges are real, as they stood for 2026. The players, coaches, bowls and trophies are invented.
   ============================================================ */

const CONFS = ['AFC', 'NFC'];
const DIVS = ['East', 'North', 'South', 'West'];

/* city, nickname, letters, main colour, second colour, local tax on top of federal (rough), market size 1-5,
   and anything odd: at is where they really play, short is for tables when two teams share a city.
   Saved careers and the schedule know a team by where it is in this list, so keep the order. */
const TEAMS = [
  // AFC East
  ['New York', 'Jets', 'NYJ', '#125740', '#FFFFFF', .11, 5, { short: 'NY Jets' }],
  ['New England', 'Patriots', 'NWE', '#002244', '#C60C30', .09, 4, { at: 'Boston' }],
  ['Buffalo', 'Bills', 'BUF', '#00338D', '#C60C30', .11, 2],
  ['Miami', 'Dolphins', 'MIA', '#008E97', '#FC4C02', 0, 4],
  // AFC North
  ['Pittsburgh', 'Steelers', 'PIT', '#101820', '#FFB612', .04, 3],
  ['Cleveland', 'Browns', 'CLE', '#311D00', '#FF3C00', .05, 2],
  ['Cincinnati', 'Bengals', 'CIN', '#FB4F14', '#101010', .04, 2],
  ['Baltimore', 'Ravens', 'BAL', '#241773', '#9E7C0C', .09, 3],
  // AFC South
  ['Houston', 'Texans', 'HOU', '#03202F', '#A71930', 0, 4],
  ['Indianapolis', 'Colts', 'IND', '#002C5F', '#FFFFFF', .05, 2],
  ['Tennessee', 'Titans', 'TEN', '#4B92DB', '#0C2340', 0, 3, { at: 'Nashville' }],
  ['Jacksonville', 'Jaguars', 'JAX', '#006778', '#D7A22A', 0, 1],
  // AFC West
  ['Las Vegas', 'Raiders', 'LVR', '#101010', '#A5ACAF', 0, 4],
  ['Denver', 'Broncos', 'DEN', '#FB4F14', '#002244', .044, 3],
  ['Kansas City', 'Chiefs', 'KAN', '#E31837', '#FFB81C', .047, 3],
  ['Los Angeles', 'Chargers', 'LAC', '#0080C6', '#FFC20E', .133, 4, { short: 'LA Chargers' }],
  // NFC East
  ['Philadelphia', 'Eagles', 'PHI', '#004C54', '#A5ACAF', .07, 4],
  ['Washington', 'Commanders', 'WAS', '#5A1414', '#FFB612', .1, 4],
  ['Dallas', 'Cowboys', 'DAL', '#003594', '#A5ACAF', 0, 5],
  ['New York', 'Giants', 'NYG', '#0B2265', '#A71930', .11, 5, { short: 'NY Giants' }],
  // NFC North
  ['Chicago', 'Bears', 'CHI', '#0B162A', '#C83803', .05, 5],
  ['Detroit', 'Lions', 'DET', '#0076B6', '#B0B7BC', .05, 3],
  ['Green Bay', 'Packers', 'GNB', '#203731', '#FFB612', .077, 2],
  ['Minnesota', 'Vikings', 'MIN', '#4F2683', '#FFC62F', .0985, 3, { at: 'Minneapolis' }],
  // NFC South
  ['Atlanta', 'Falcons', 'ATL', '#A71930', '#101010', .052, 4],
  ['New Orleans', 'Saints', 'NOR', '#D3BC8D', '#101820', .03, 2],
  ['Tampa Bay', 'Buccaneers', 'TAM', '#D50A0A', '#34302B', 0, 3, { at: 'Tampa' }],
  ['Carolina', 'Panthers', 'CAR', '#0085CA', '#101820', .04, 2, { at: 'Charlotte' }],
  // NFC West
  ['Los Angeles', 'Rams', 'LAR', '#003594', '#FFA300', .133, 5, { short: 'LA Rams' }],
  ['San Francisco', '49ers', 'SFO', '#AA0000', '#B3995D', .133, 4],
  ['Seattle', 'Seahawks', 'SEA', '#002244', '#69BE28', .099, 3],
  ['Arizona', 'Cardinals', 'ARI', '#97233F', '#FFB612', .025, 3, { at: 'Phoenix' }],
].map((t, i) => ({ id: i, city: t[0], name: t[1], abbr: t[2], c1: t[3], c2: t[4], tax: t[5], mkt: t[6], at: (t[7] || {}).at || t[0], short: (t[7] || {}).short || t[0],
  conf: i >> 4, div: (i >> 2) & 3, dv: i >> 2 }));

const divName = t => CONFS[TEAMS[t].conf] + ' ' + DIVS[TEAMS[t].div];
const full = t => TEAMS[t].city + ' ' + TEAMS[t].name;

/* name, nickname, letters, 2 a powerhouse 1 solid 0 small, two colours, and what the mascot is dressed as (blank is just "mascot").
   That's all of the top division but Army, Navy and Air Force, because you'd owe them five years.
   Saved careers know a college by where it is in this list, so new ones go on the end. */
const COLLEGES = `
Florida|Gators|FLA|2|#0021A5|#FA4616|alligator
Oklahoma|Sooners|OU|2|#841617|#FDF9D8|horse
Alabama|Crimson Tide|ALA|2|#9E1B32|#FFFFFF|elephant
Michigan|Wolverines|MICH|2|#00274C|#FFCB05|wolverine
Oregon|Ducks|ORE|2|#154733|#FEE123|duck
Clemson|Tigers|CLEM|2|#F56600|#522D80|tiger
USC|Trojans|USC|2|#990000|#FFC72C|horse
Tennessee|Volunteers|TENN|2|#FF8200|#FFFFFF|bluetick hound
Cincinnati|Bearcats|CIN|1|#E00122|#111111|bearcat
Iowa State|Cyclones|ISU|1|#C8102E|#F1BE48|cardinal
Boise State|Broncos|BSU|1|#0033A0|#D64309|bronco
Minnesota|Golden Gophers|MINN|1|#7A0019|#FFCC33|gopher
Tulane|Green Wave|TULN|1|#006747|#418FDE|pelican
Boston College|Eagles|BC|1|#98002E|#BC9B6A|eagle
Mississippi State|Bulldogs|MSST|1|#660000|#FFFFFF|bulldog
California|Golden Bears|CAL|1|#003262|#FDB515|bear
Western Michigan|Broncos|WMU|0|#532E1F|#F1C500|bronco
Rice|Owls|RICE|0|#00205B|#C1C6C8|owl
Wyoming|Cowboys|WYO|0|#492F24|#FFC425|cowboy
Ball State|Cardinals|BALL|0|#BA0C2F|#FFFFFF|cardinal
New Mexico State|Aggies|NMSU|0|#861F41|#FFFFFF|cowboy
ULM|Warhawks|ULM|0|#840029|#FDB913|warhawk
UMass|Minutemen|MASS|0|#881C1C|#FFFFFF|
UTEP|Miners|UTEP|0|#041E42|#FF8200|miner
Auburn|Tigers|AUB|2|#0C2340|#E87722|tiger
Florida State|Seminoles|FSU|2|#782F40|#CEB888|
Georgia|Bulldogs|UGA|2|#BA0C2F|#111111|bulldog
LSU|Tigers|LSU|2|#461D7C|#FDD023|tiger
Miami (Florida)|Hurricanes|MIA|2|#F47321|#005030|ibis
Notre Dame|Fighting Irish|ND|2|#0C2340|#C99700|leprechaun
Ohio State|Buckeyes|OSU|2|#BB0000|#A7B1B7|buckeye
Ole Miss|Rebels|MISS|2|#14213D|#CE1126|shark
Penn State|Nittany Lions|PSU|2|#041E42|#FFFFFF|lion
Texas|Longhorns|TEX|2|#BF5700|#FFFFFF|longhorn
Texas A&M|Aggies|TAMU|2|#500000|#FFFFFF|collie
Indiana|Hoosiers|IND|2|#990000|#EEEDEB|bison
Texas Tech|Red Raiders|TTU|2|#CC0000|#111111|
Arizona|Wildcats|ARIZ|1|#0C234B|#AB0520|wildcat
Arizona State|Sun Devils|ASU|1|#8C1D40|#FFC627|devil
Arkansas|Razorbacks|ARK|1|#9D2235|#FFFFFF|razorback
Baylor|Bears|BAY|1|#154734|#FFB81C|bear
BYU|Cougars|BYU|1|#002E5D|#FFFFFF|cougar
Colorado|Buffaloes|COLO|1|#111111|#CFB87C|buffalo
Duke|Blue Devils|DUKE|1|#00539B|#FFFFFF|devil
Georgia Tech|Yellow Jackets|GT|1|#B3A369|#003057|yellow jacket
Houston|Cougars|HOU|1|#C8102E|#FFFFFF|cougar
Illinois|Fighting Illini|ILL|1|#E84A27|#13294B|kingfisher
Iowa|Hawkeyes|IOWA|1|#111111|#FFCD00|hawk
James Madison|Dukes|JMU|1|#450084|#CBB677|bulldog
Kansas|Jayhawks|KU|1|#0051BA|#E8000D|jayhawk
Kansas State|Wildcats|KSU|1|#512888|#FFFFFF|wildcat
Kentucky|Wildcats|UK|1|#0033A0|#FFFFFF|wildcat
Louisville|Cardinals|LOU|1|#AD0000|#111111|cardinal
Maryland|Terrapins|MD|1|#E03A3E|#FFD520|terrapin
Memphis|Tigers|MEM|1|#003087|#898D8D|tiger
Michigan State|Spartans|MSU|1|#18453B|#FFFFFF|
Missouri|Tigers|MIZ|1|#111111|#F1B82D|tiger
NC State|Wolfpack|NCST|1|#CC0000|#111111|wolf
Nebraska|Cornhuskers|NEB|1|#E41C38|#FDF2D9|farmer
North Carolina|Tar Heels|UNC|1|#7BAFD4|#13294B|ram
Northwestern|Wildcats|NW|1|#4E2A84|#FFFFFF|wildcat
Oklahoma State|Cowboys|OKST|1|#FF7300|#111111|cowboy
Oregon State|Beavers|ORST|1|#DC4405|#111111|beaver
Pittsburgh|Panthers|PITT|1|#003594|#FFB81C|panther
Purdue|Boilermakers|PUR|1|#111111|#CEB888|railway engine
Rutgers|Scarlet Knights|RUTG|1|#CC0033|#5F6A72|knight
San Diego State|Aztecs|SDSU|1|#A6192E|#111111|
SMU|Mustangs|SMU|1|#0033A0|#C8102E|mustang
South Carolina|Gamecocks|SCAR|1|#73000A|#111111|gamecock
South Florida|Bulls|USF|1|#006747|#CFC493|bull
Stanford|Cardinal|STAN|1|#8C1515|#FFFFFF|tree
Syracuse|Orange|SYR|1|#F76900|#000E54|orange
TCU|Horned Frogs|TCU|1|#4D1979|#A3A9AC|horned frog
UCF|Knights|UCF|1|#111111|#BA9B37|knight
UCLA|Bruins|UCLA|1|#2774AE|#FFD100|bear
UNLV|Rebels|UNLV|1|#CF0A2C|#666666|
Utah|Utes|UTAH|1|#CC0000|#FFFFFF|hawk
Vanderbilt|Commodores|VAN|1|#111111|#CFAE70|commodore
Virginia|Cavaliers|UVA|1|#232D4B|#F84C1E|cavalier
Virginia Tech|Hokies|VT|1|#630031|#CF4420|turkey
Wake Forest|Demon Deacons|WAKE|1|#111111|#9E7E38|deacon
Washington|Huskies|WASH|1|#4B2E83|#B7A57A|husky
Washington State|Cougars|WSU|1|#981E32|#5E6A71|cougar
West Virginia|Mountaineers|WVU|1|#002855|#EAAA00|mountaineer
Wisconsin|Badgers|WIS|1|#C5050C|#FFFFFF|badger
Akron|Zips|AKR|0|#041E42|#A89968|kangaroo
Appalachian State|Mountaineers|APP|0|#111111|#FFCC00|mountaineer
Arkansas State|Red Wolves|ARST|0|#CC092F|#111111|wolf
Bowling Green|Falcons|BGSU|0|#FE5000|#4F2C1D|falcon
Buffalo|Bulls|BUFF|0|#005BBB|#FFFFFF|bull
Central Michigan|Chippewas|CMU|0|#6A0032|#FFC82E|
Charlotte|49ers|CLT|0|#005035|#A49665|miner
Coastal Carolina|Chanticleers|CCU|0|#006F71|#A27752|rooster
Colorado State|Rams|CSU|0|#1E4D2B|#C8C372|ram
Delaware|Fightin’ Blue Hens|DEL|0|#00539F|#FFDD31|blue hen
East Carolina|Pirates|ECU|0|#592A8A|#FDC82F|pirate
Eastern Michigan|Eagles|EMU|0|#006633|#FFFFFF|eagle
FIU|Panthers|FIU|0|#081E3F|#B6862C|panther
Florida Atlantic|Owls|FAU|0|#003366|#CC0000|owl
Fresno State|Bulldogs|FRES|0|#DB0032|#002E6D|bulldog
Georgia Southern|Eagles|GASO|0|#011E41|#87714D|eagle
Georgia State|Panthers|GAST|0|#0039A6|#CC0000|panther
Hawaii|Rainbow Warriors|HAW|0|#024731|#FFFFFF|
Jacksonville State|Gamecocks|JVST|0|#CC0000|#FFFFFF|gamecock
Kennesaw State|Owls|KENN|0|#0B1315|#FDBB30|owl
Kent State|Golden Flashes|KENT|0|#002664|#EAAB00|golden eagle
Liberty|Flames|LIB|0|#0A254E|#990000|eagle
Louisiana|Ragin’ Cajuns|ULL|0|#CE181E|#FFFFFF|cayenne pepper
Louisiana Tech|Bulldogs|LAT|0|#002F8B|#E31B23|bulldog
Marshall|Thundering Herd|MRSH|0|#00B140|#FFFFFF|buffalo
Miami (Ohio)|RedHawks|M-OH|0|#C41230|#FFFFFF|hawk
Middle Tennessee|Blue Raiders|MTSU|0|#0066CC|#111111|winged horse
Missouri State|Bears|MOST|0|#5E0009|#FFFFFF|bear
Nevada|Wolf Pack|NEV|0|#003366|#807F84|wolf
New Mexico|Lobos|UNM|0|#BA0C2F|#A7A8AA|wolf
North Dakota State|Bison|NDSU|0|#0A5640|#FFC72C|bison
North Texas|Mean Green|UNT|0|#00853E|#111111|eagle
Northern Illinois|Huskies|NIU|0|#BA0C2F|#111111|husky
Ohio|Bobcats|OHIO|0|#00694E|#CDA077|bobcat
Old Dominion|Monarchs|ODU|0|#003057|#7C878E|lion
Sacramento State|Hornets|SAC|0|#043927|#C4B581|hornet
Sam Houston|Bearkats|SHSU|0|#F56423|#FFFFFF|bearkat
San Jose State|Spartans|SJSU|0|#0055A2|#E5A823|
South Alabama|Jaguars|USA|0|#00205B|#BF0D3E|jaguar
Southern Miss|Golden Eagles|USM|0|#111111|#FFAA3C|golden eagle
Temple|Owls|TEM|0|#9D2235|#FFFFFF|owl
Texas State|Bobcats|TXST|0|#501214|#AC9155|bobcat
Toledo|Rockets|TOL|0|#15397F|#FFDA00|rocket
Troy|Trojans|TROY|0|#8A2432|#B3B5B8|
Tulsa|Golden Hurricane|TLSA|0|#002D72|#C5B783|
UAB|Blazers|UAB|0|#1E6B52|#F4C300|dragon
UConn|Huskies|CONN|0|#000E2F|#FFFFFF|husky
Utah State|Aggies|USU|0|#00263A|#8A8D8F|bull
UTSA|Roadrunners|UTSA|0|#0C2340|#F15A22|roadrunner
Western Kentucky|Hilltoppers|WKU|0|#C60C30|#FFFFFF|
`.trim().split('\n').map((l, i) => { const c = l.split('|'); return { id: i, name: c[0], nick: c[1], abbr: c[2], tier: +c[3], c1: c[4], c2: c[5], masc: c[6] || 'mascot' }; });

const TIER = ['Small programme', 'Solid programme', 'Powerhouse'];

/* what they were called before they were real, in list order, so that a career saved back then reads properly */
const OLD = {
  teams: 'New York/Ironworkers|Boston/Lamplighters|Buffalo/Snowplows|Toronto/Voyageurs|Pittsburgh/Furnace|Cleveland/Anvils|Cincinnati/Steamboats|Baltimore/Ospreys|Houston/Moonshots|San Antonio/Drovers|Nashville/Twang|Jacksonville/Herons|Las Vegas/Sundowners|Denver/Yetis|Kansas City/Pitmasters|San Diego/Lifeguards|Philadelphia/Kites|Washington/Filibusters|Dallas/Rustlers|London/Drizzle|Chicago/Gales|Detroit/Overdrive|Milwaukee/Cheesemakers|Minnesota/Mosquitoes|Atlanta/Gridlock|New Orleans/Trombones|Tampa/Sunburn|Charlotte/Auditors|Los Angeles/Stuntmen|San Francisco/Sourdoughs|Seattle/Ferrymen|Phoenix/Saguaros',
  colleges: 'Gulf State|Great Plains State|Magnolia A&M|Lakeshore State|Cascade Union|Tidewater State|Copper Valley|Blue Ridge State|Ohio Valley Tech|Prairie Union|High Desert State|Northern Lakes|Bayou Tech|Harbour City|Piney Woods State|Sierra Poly|Eastern Western State|St Swithin’s|Potato Valley State|Flatland College|Three Forks A&M|Marshland Teachers|Cape Fogg|Dry Creek State',
};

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
