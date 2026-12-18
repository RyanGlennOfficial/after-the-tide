// The new present-day park is defined in metres. Coordinates are [x, z, elevation].
// zoneOffsets survives only for dormant legacy gameplay data; master-world.js never
// uses it to build, place, or navigate the active park.
export const zoneOffsets=[
 {x:0,z:0},         // Wildlands and entrance
 {x:-189,z:-108},   // Great Aviary
 {x:225,z:-186},    // World Ocean
 {x:-228,z:-248},   // Hidden Kingdom
 {x:0,z:-343}       // Celestial Observatory
];

export const districts=[
 {id:'arrival-exchange',name:'Arrival & Visitor Exchange',x:0,z:-22,state:'open',level:'surface'},
 {id:'sanctuary-core',name:'Ratlaw Animal Sanctuary',x:0,z:70,state:'open',level:'surface'},
 {id:'great-aviary',name:'The Great Aviary',x:-189,z:174,state:'partial',level:'canopy'},
 {id:'lake-country',name:'Great Lake Country',x:0,z:190,state:'partial',level:'shore'},
 {id:'resort-gardens',name:'Grand Hotel & Garden Quarter',x:102,z:29,state:'planned',level:'garden'},
 {id:'grand-carnival',name:'Grand Carnival & Music Grounds',x:-102,z:29,state:'planned',level:'midway'},
 {id:'ocean-coast',name:'Ocean Coast & Harbor',x:225,z:181,state:'planned',level:'coast'},
 {id:'woodland-range',name:'Woodland & Mountain Range',x:-228,z:281,state:'planned',level:'range'},
 {id:'skyward-exchange',name:'Skytower & Transport Exchange',x:0,z:467,state:'planned',level:'overlook'},
 {id:'ratlaw-airfield',name:'Ratlaw Airfield',x:-163,z:487,state:'closed',level:'terminal'},
 {id:'world-ocean',name:'The World Ocean',x:225,z:277,state:'partial',level:'aquarium'},
 {id:'hidden-kingdom',name:'The Hidden Kingdom',x:-228,z:392,state:'partial',level:'cavern'},
 {id:'celestial-observatory',name:'Celestial Observatory',x:0,z:480,state:'partial',level:'overlook'}
];

// Stable IDs and sockets for all 56 owner-planned regions. Planned and hidden
// destinations are represented in the graph before their scenes are built.
const regionRows=[
 ['ws001-central-lake','Central Lake',0,198,'lake-country','open','shore'],
 ['ws002-canal-quarter','Canal Quarter',-132,270,'lake-country','planned','shore'],
 ['ws003-river-delta','River Delta',-164,307,'lake-country','planned','wetland'],
 ['ws004-ocean-coast','Ocean Coast',245,227,'ocean-coast','planned','coast'],
 ['ws005-offshore-archipelago','Offshore Archipelago',373,285,'ocean-coast','planned','island'],
 ['ws006-mountain-resort','Mountain Resort',-351,318,'woodland-range','planned','alpine'],
 ['ws007-polar-station','Polar Station',-414,423,'woodland-range','planned','polar'],
 ['ws008-desert-oasis','Desert Oasis',-333,438,'woodland-range','planned','desert'],
 ['ws009-rainforest-reserve','Rainforest Reserve',-251,204,'great-aviary','planned','canopy'],
 ['ws010-prairie-ranch','Prairie and Ranch',-73,122,'sanctuary-core','planned','prairie'],
 ['ws011-wetland-sanctuary','Wetland Sanctuary',-151,250,'lake-country','planned','wetland'],
 ['ws012-volcanic-island','Volcanic Island',343,365,'ocean-coast','planned','island'],
 ['ws013-waterfall-gorge','Waterfall Gorge',-318,366,'woodland-range','planned','gorge'],
 ['ws014-crystal-caverns','Crystal Caverns',-230,353,'hidden-kingdom','partial','cavern'],
 ['ws015-grand-hotel-campus','Grand Hotel Campus',123,16,'resort-gardens','planned','hotel'],
 ['ws016-hillside-town','Hillside Town',177,54,'resort-gardens','planned','town'],
 ['ws017-seaside-village','Seaside Village',284,184,'ocean-coast','planned','coast'],
 ['ws018-retro-row','Retro Row',-147,-5,'grand-carnival','planned','town'],
 ['ws019-music-village','Music Village',-95,-43,'grand-carnival','planned','music'],
 ['ws020-grand-carnival','Grand Carnival',-129,40,'grand-carnival','planned','midway'],
 ['ws021-artisan-quarter','Artisan Quarter',159,12,'resort-gardens','planned','culture'],
 ['ws022-museum-boulevard','Museum Boulevard',71,91,'sanctuary-core','planned','culture'],
 ['ws023-market-town','Market Town',69,-4,'resort-gardens','planned','market'],
 ['ws024-book-village','Book Village',193,17,'resort-gardens','planned','culture'],
 ['ws025-culinary-district','Culinary District',142,-29,'resort-gardens','planned','food'],
 ['ws026-sports-commons','Sports Commons',82,115,'sanctuary-core','planned','sports'],
 ['ws027-motor-village','Motor Village',-195,30,'grand-carnival','planned','motorsport'],
 ['ws028-quiet-gardens','Quiet Gardens',78,66,'resort-gardens','planned','garden'],
 ['ws029-film-theater-district','Film and Theater District',-141,-55,'grand-carnival','planned','culture'],
 ['ws030-festival-commons','Festival Commons',-68,83,'grand-carnival','planned','festival'],
 ['ws031-canopy-settlement','Canopy Settlement',-232,140,'great-aviary','planned','canopy'],
 ['ws032-rooftop-city','Rooftop City',82,433,'skyward-exchange','planned','overlook'],
 ['ws033-shopping-arcade','Grand Shopping Arcade',116,52,'resort-gardens','planned','market'],
 ['ws034-little-town-square','Little Town Square',44,8,'resort-gardens','planned','town'],
 ['ws035-toymakers-village','Toymaker’s Village',-85,-4,'grand-carnival','planned','craft'],
 ['ws036-creative-residency','Creative Residency Campus',-53,-51,'grand-carnival','planned','culture'],
 ['ws037-ratlaw-hq-campus','Ratlaw HQ Campus',-60,-27,'arrival-exchange','planned','operations'],
 ['ws038-grand-railway-terminal','Grand Railway Terminal',42,458,'skyward-exchange','planned','transit'],
 ['ws039-airport','Airport',-167,498,'ratlaw-airfield','closed','terminal'],
 ['ws040-skytower','Skytower',18,467,'skyward-exchange','planned','overlook'],
 ['ws041-harbor-research-campus','Harbor Research Campus',296,236,'ocean-coast','planned','research'],
 ['ws042-weather-earth-science','Weather and Earth Science',-301,245,'woodland-range','planned','science'],
 ['ws043-astronomy-campus','Astronomy Campus',22,505,'celestial-observatory','partial','science'],
 ['ws044-spaceport','Spaceport',68,513,'skyward-exchange','planned','spaceport'],
 ['ws045-orbital-station','Orbital Station',175,609,'ws044-spaceport','remote','orbital'],
 ['ws046-moon-settlement','Moon Settlement',277,687,'ws045-orbital-station','remote','lunar'],
 ['ws047-mars-colony','Mars Colony',385,642,'ws045-orbital-station','remote','martian'],
 ['ws048-airship-port','Airship Port',-85,467,'skyward-exchange','planned','transit'],
 ['ws049-underground-transit-commons','Underground Transit Commons',-301,378,'hidden-kingdom','planned','transit'],
 ['ws050-hidden-yesterday-city','Hidden Yesterday City',-356,385,'hidden-kingdom','secret','hidden'],
 ['ws051-forgotten-park','Forgotten Park',-113,157,'sanctuary-core','secret','ruins'],
 ['ws052-time-research-archive','Time Research Archive',-48,-39,'arrival-exchange','planned','archive'],
 ['ws053-vr-laboratory','VR Laboratory',78,477,'skyward-exchange','planned','simulation'],
 ['ws054-remote-field-lodge','Remote Field Lodge',-388,288,'woodland-range','planned','expedition'],
 ['ws055-grand-aquarium-annex','Grand Aquarium Annex',252,302,'world-ocean','partial','aquarium'],
 ['ws056-invisible-junction','Invisible Junction',-29,-60,'ws052-time-research-archive','secret','hidden']
];
export const regions=regionRows.map(([id,name,x,z,parentId,state,level])=>({id,name,x,z,parentId,state,level,kind:'master-region'}));

export const arrival=[-24,24,-43,0];
export const lawns=[[-50,50,-8,40],[-118,118,36,91],[-55,55,89,151],[70,133,0,45],[-133,-70,0,45]];
export const lake=[[51,202],[83,214],[107,239],[118,277],[112,310],[86,338],[46,353],[0,360],[-52,350],[-86,334],[-110,309],[-119,272],[-108,236],[-78,211],[-46,202]];
export const islands=[[46,278,15,'Picnic Island','L08'],[-44,289,17,'Lighthouse Island','L09']];
// Explicit local geography for the lake's 18 planned stops. Partial means an
// open shoreline/bridge anchor exists; it does not imply the attraction is built.
export const lakePlaces=[
 {id:'lake.l01.grand-marina',code:'L01',name:'Grand Marina',x:0,z:190,parentId:'ws001-central-lake',state:'partial',level:'shore'},
 {id:'lake.l02.willow-cove',code:'L02',name:'Willow Cove',x:5.6,z:199.6,parentId:'ws001-central-lake',state:'open',level:'shore'},
 {id:'lake.l03.sailing-club',code:'L03',name:'Sailing Club',x:56,z:190,parentId:'ws001-central-lake',state:'partial',level:'shore'},
 {id:'lake.l04.paddling-center',code:'L04',name:'Paddling Center',x:-51,z:190,parentId:'ws001-central-lake',state:'partial',level:'shore'},
 {id:'lake.l05.swimming-cove',code:'L05',name:'Swimming Cove',x:86,z:200,parentId:'ws001-central-lake',state:'partial',level:'shore'},
 {id:'lake.l06.fishing-pier',code:'L06',name:'Fishing Pier',x:121,z:314,parentId:'ws001-central-lake',state:'partial',level:'shore'},
 {id:'lake.l07.floating-market',code:'L07',name:'Floating Market',x:0,z:236,parentId:'ws001-central-lake',state:'planned',level:'water'},
 {id:'lake.l08.picnic-island',code:'L08',name:'Picnic Island',x:46,z:278,parentId:'ws001-central-lake',state:'partial',level:'shore'},
 {id:'lake.l09.lighthouse-island',code:'L09',name:'Lighthouse Island',x:-44,z:289,parentId:'ws001-central-lake',state:'partial',level:'shore'},
 {id:'lake.l10.houseboat-docks',code:'L10',name:'Houseboat Docks',x:120,z:231,parentId:'ws001-central-lake',state:'partial',level:'shore'},
 {id:'lake.l11.dinner-cruise',code:'L11',name:'Dinner Cruise',x:0,z:256,parentId:'ws001-central-lake',state:'planned',level:'water'},
 {id:'lake.l12.floating-stage',code:'L12',name:'Floating Stage',x:0,z:330,parentId:'ws001-central-lake',state:'planned',level:'water'},
 {id:'lake.l13.lakeside-cabins',code:'L13',name:'Lakeside Cabins',x:-118,z:232,parentId:'ws001-central-lake',state:'partial',level:'shore'},
 {id:'lake.l14.submerged-observatory',code:'L14',name:'Submerged Observatory',x:0,z:270,parentId:'ws001-central-lake',state:'planned',level:'underwater'},
 {id:'lake.l15.model-boat-pond',code:'L15',name:'Model Boat Pond',x:-124,z:315,parentId:'ws001-central-lake',state:'partial',level:'shore'},
 {id:'lake.l16.canal-lock-exhibit',code:'L16',name:'Canal Lock Exhibit',x:-138,z:270,parentId:'ws002-canal-quarter',state:'planned',level:'shore'},
 {id:'lake.l17.hidden-island-cabin',code:'L17',name:'Hidden Island Cabin',x:52,z:287,parentId:'ws001-central-lake',state:'secret',level:'hidden'},
 {id:'lake.l18.deep-water-anomaly',code:'L18',name:'Deep-water Anomaly',x:-20,z:315,parentId:'ws001-central-lake',state:'secret',level:'underwater'}
];
// Explicit local geography for the Ocean Coast catalog. These are reserved
// anchors for the future coast package; none are open until their district
// terrain, safety systems and activities are built.
export const coastPlaces=[
 {id:'coast.c01.grand-beach',code:'C01',name:'Grand Beach',x:225,z:145,parentId:'ws004-ocean-coast',state:'planned',level:'coast'},
 {id:'coast.c02.surf-school',code:'C02',name:'Surf School',x:252,z:142,parentId:'ws004-ocean-coast',state:'planned',level:'coast'},
 {id:'coast.c03.lifeguard-station',code:'C03',name:'Lifeguard Station',x:280,z:151,parentId:'ws004-ocean-coast',state:'planned',level:'coast'},
 {id:'coast.c04.seaside-boardwalk',code:'C04',name:'Seaside Boardwalk',x:315,z:169,parentId:'ws017-seaside-village',state:'planned',level:'boardwalk'},
 {id:'coast.c05.fishing-harbor',code:'C05',name:'Fishing Harbor',x:336,z:204,parentId:'ws041-harbor-research-campus',state:'planned',level:'harbor'},
 {id:'coast.c06.marine-biology-center',code:'C06',name:'Marine Biology Center',x:320,z:238,parentId:'ws041-harbor-research-campus',state:'planned',level:'research'},
 {id:'coast.c07.tide-pool-trail',code:'C07',name:'Tide-pool Trail',x:291,z:249,parentId:'ws004-ocean-coast',state:'planned',level:'shore'},
 {id:'coast.c08.snorkel-cove',code:'C08',name:'Snorkel Cove',x:272,z:276,parentId:'ws004-ocean-coast',state:'planned',level:'water'},
 {id:'coast.c09.dive-center',code:'C09',name:'Dive Center',x:260,z:311,parentId:'ws055-grand-aquarium-annex',state:'planned',level:'water'},
 {id:'coast.c10.reef-tunnel',code:'C10',name:'Reef Tunnel',x:248,z:340,parentId:'ws055-grand-aquarium-annex',state:'planned',level:'underwater'},
 {id:'coast.c11.sightseeing-pier',code:'C11',name:'Sightseeing Pier',x:291,z:351,parentId:'ws017-seaside-village',state:'planned',level:'pier'},
 {id:'coast.c12.coastal-village',code:'C12',name:'Coastal Village',x:332,z:182,parentId:'ws017-seaside-village',state:'planned',level:'village'},
 {id:'coast.c13.coastal-lighthouse',code:'C13',name:'Coastal Lighthouse',x:346,z:247,parentId:'ws004-ocean-coast',state:'planned',level:'tower'},
 {id:'coast.c14.seaside-theater',code:'C14',name:'Seaside Theater',x:355,z:220,parentId:'ws017-seaside-village',state:'planned',level:'venue'},
 {id:'coast.c15.offshore-islands',code:'C15',name:'Offshore Islands',x:390,z:285,parentId:'ws005-offshore-archipelago',state:'planned',level:'island'},
 {id:'coast.c16.floating-research-station',code:'C16',name:'Floating Research Station',x:354,z:318,parentId:'ws041-harbor-research-campus',state:'planned',level:'research'},
 {id:'coast.c17.wreck-preserve',code:'C17',name:'Wreck Preserve',x:394,z:343,parentId:'ws005-offshore-archipelago',state:'planned',level:'underwater'},
 {id:'coast.c18.distant-light',code:'C18',name:'Distant Light',x:449,z:241,parentId:'ws005-offshore-archipelago',state:'planned',level:'horizon'}
];
// Concealed-city sockets. Secret entries remain omitted from the visitor map
// until the existing discovery ledger reveals them.
export const undergroundPlaces=[
 {id:'underground.u01.concealed-entrance',code:'U01',name:'Concealed Entrance',x:-340,z:402,parentId:'ws050-hidden-yesterday-city',state:'secret',level:'entrance'},
 {id:'underground.u02.town-square',code:'U02',name:'Town Square',x:-357,z:390,parentId:'ws050-hidden-yesterday-city',state:'planned',level:'civic'},
 {id:'underground.u03.diner',code:'U03',name:'1950s Diner',x:-370,z:370,parentId:'ws050-hidden-yesterday-city',state:'planned',level:'commercial'},
 {id:'underground.u04.residential-neighborhood',code:'U04',name:'Residential Neighborhood',x:-385,z:360,parentId:'ws050-hidden-yesterday-city',state:'planned',level:'residential'},
 {id:'underground.u05.apartment-towers',code:'U05',name:'Apartment Towers',x:-392,z:390,parentId:'ws050-hidden-yesterday-city',state:'planned',level:'residential'},
 {id:'underground.u06.underground-railway',code:'U06',name:'Underground Railway',x:-320,z:385,parentId:'ws049-underground-transit-commons',state:'planned',level:'transit'},
 {id:'underground.u07.daylight-gardens',code:'U07',name:'Artificial Daylight Gardens',x:-342,z:345,parentId:'ws050-hidden-yesterday-city',state:'planned',level:'garden'},
 {id:'underground.u08.school-museum',code:'U08',name:'School and Museum',x:-370,z:345,parentId:'ws050-hidden-yesterday-city',state:'planned',level:'education'},
 {id:'underground.u09.radio-station',code:'U09',name:'Radio Station',x:-395,z:375,parentId:'ws050-hidden-yesterday-city',state:'planned',level:'studio'},
 {id:'underground.u10.community-theater',code:'U10',name:'Community Theater',x:-402,z:405,parentId:'ws050-hidden-yesterday-city',state:'planned',level:'venue'},
 {id:'underground.u11.mechanical-workshop',code:'U11',name:'Mechanical Workshop',x:-380,z:425,parentId:'ws050-hidden-yesterday-city',state:'planned',level:'workshop'},
 {id:'underground.u12.municipal-archives',code:'U12',name:'Municipal Archives',x:-350,z:430,parentId:'ws050-hidden-yesterday-city',state:'planned',level:'archive'},
 {id:'underground.u13.food-market',code:'U13',name:'Food Market',x:-315,z:410,parentId:'ws049-underground-transit-commons',state:'planned',level:'market'},
 {id:'underground.u14.education-clinic',code:'U14',name:'Education Clinic',x:-300,z:425,parentId:'ws049-underground-transit-commons',state:'planned',level:'education'},
 {id:'underground.u15.recreation-hall',code:'U15',name:'Recreation Hall',x:-280,z:400,parentId:'ws049-underground-transit-commons',state:'planned',level:'recreation'},
 {id:'underground.u16.observation-chamber',code:'U16',name:'Observation Chamber',x:-335,z:420,parentId:'ws050-hidden-yesterday-city',state:'planned',level:'observation'},
 {id:'underground.u17.abandoned-district',code:'U17',name:'Abandoned District',x:-410,z:410,parentId:'ws050-hidden-yesterday-city',state:'secret',level:'ruins'},
 {id:'underground.u18.surface-liaison',code:'U18',name:'Surface Liaison',x:-250,z:390,parentId:'ws014-crystal-caverns',state:'planned',level:'liaison'}
];
export const skytowerPlaces=[
 {id:'skytower.sk01.lobby-plaza',code:'SK01',name:'Skytower Lobby and Plaza',x:18,z:458,parentId:'ws040-skytower',state:'planned',level:'tower'},
 {id:'skytower.sk02.panoramic-elevators',code:'SK02',name:'Panoramic Elevators',x:12,z:478,parentId:'ws040-skytower',state:'planned',level:'tower'},
 {id:'skytower.sk03.observation-deck',code:'SK03',name:'Observation Deck',x:18,z:500,parentId:'ws040-skytower',state:'planned',level:'tower'},
 {id:'skytower.sk04.rotating-restaurant',code:'SK04',name:'Rotating Restaurant',x:31,z:490,parentId:'ws040-skytower',state:'planned',level:'tower'},
 {id:'skytower.sk05.rooftop-garden',code:'SK05',name:'Rooftop Garden and Concerts',x:25,z:520,parentId:'ws032-rooftop-city',state:'planned',level:'rooftop'},
 {id:'skytower.sk06.sky-suites',code:'SK06',name:'Sky Suites',x:42,z:510,parentId:'ws032-rooftop-city',state:'planned',level:'hotel'},
 {id:'skytower.sk07.glass-floor',code:'SK07',name:'Glass Floor Observation',x:18,z:535,parentId:'ws032-rooftop-city',state:'planned',level:'tower'},
 {id:'skytower.sk08.gondola-station',code:'SK08',name:'Gondola Station',x:0,z:470,parentId:'ws040-skytower',state:'planned',level:'transit'},
 {id:'skytower.sk09.meteorology-center',code:'SK09',name:'Meteorology Center',x:55,z:540,parentId:'ws043-astronomy-campus',state:'planned',level:'science'},
 {id:'skytower.sk10.radio-studio',code:'SK10',name:'Original Radio Studio',x:75,z:520,parentId:'ws043-astronomy-campus',state:'planned',level:'studio'},
 {id:'skytower.sk11.maintenance-museum',code:'SK11',name:'Maintenance Puzzle Museum',x:42,z:550,parentId:'ws040-skytower',state:'planned',level:'workshop'},
 {id:'skytower.sk12.concealed-floor',code:'SK12',name:'Concealed Observation Floor',x:78,z:555,parentId:'ws043-astronomy-campus',state:'secret',level:'hidden'}
];
export const airportPlaces=[
 {id:'airport.ap01.terminal',code:'AP01',name:'Terminal and Tickets',x:-190,z:470,parentId:'ws039-airport',state:'planned',level:'terminal'},
 {id:'airport.ap02.baggage',code:'AP02',name:'Baggage Hall',x:-180,z:482,parentId:'ws039-airport',state:'planned',level:'terminal'},
 {id:'airport.ap03.gates',code:'AP03',name:'Gates and Announcements',x:-170,z:495,parentId:'ws039-airport',state:'planned',level:'terminal'},
 {id:'airport.ap04.viewing-lounge',code:'AP04',name:'Viewing Lounge',x:-155,z:505,parentId:'ws039-airport',state:'planned',level:'terminal'},
 {id:'airport.ap05.hotel-shuttle',code:'AP05',name:'Hotel Shuttle',x:-145,z:475,parentId:'ws039-airport',state:'planned',level:'transit'},
 {id:'airport.ap06.flight-museum',code:'AP06',name:'Flight Museum',x:-135,z:490,parentId:'ws048-airship-port',state:'planned',level:'museum'},
 {id:'airport.ap07.scenic-plane',code:'AP07',name:'Assisted Scenic Propeller Plane',x:-120,z:505,parentId:'ws039-airport',state:'planned',level:'airfield'},
 {id:'airport.ap08.passenger-flight',code:'AP08',name:'Scheduled Passenger Flight',x:-105,z:515,parentId:'ws039-airport',state:'planned',level:'airfield'},
 {id:'airport.ap09.seaplane-link',code:'AP09',name:'Seaplane Lake and Coast Link',x:-95,z:485,parentId:'ws039-airport',state:'planned',level:'airfield'},
 {id:'airport.ap10.helicopter-tours',code:'AP10',name:'Helicopter Tours',x:-80,z:500,parentId:'ws039-airport',state:'planned',level:'airfield'},
 {id:'airport.ap11.restoration-hangar',code:'AP11',name:'Restoration Hangar',x:-165,z:530,parentId:'ws048-airship-port',state:'planned',level:'hangar'},
 {id:'airport.ap12.tower-coordination',code:'AP12',name:'Tower Coordination Game',x:-145,z:545,parentId:'ws039-airport',state:'planned',level:'tower'},
 {id:'airport.ap13.mail-cargo',code:'AP13',name:'Mail and Cargo Delivery',x:-115,z:545,parentId:'ws039-airport',state:'planned',level:'logistics'},
 {id:'airport.ap14.future-destinations',code:'AP14',name:'Future Destinations',x:-90,z:560,parentId:'ws048-airship-port',state:'planned',level:'transit'}
];
export const hqPlaces=[
 {id:'hq.hq01.reception',code:'HQ01',name:'HQ Reception',x:-76,z:-22,parentId:'ws037-ratlaw-hq-campus',state:'planned',level:'public'},
 {id:'hq.hq02.operations-dashboard',code:'HQ02',name:'Park Operations Dashboard',x:-70,z:-12,parentId:'ws037-ratlaw-hq-campus',state:'planned',level:'operations'},
 {id:'hq.hq03.scheduling',code:'HQ03',name:'Scheduling and Booking',x:-62,z:-5,parentId:'ws037-ratlaw-hq-campus',state:'planned',level:'operations'},
 {id:'hq.hq04.conservation-education',code:'HQ04',name:'Conservation and Education',x:-52,z:-8,parentId:'ws037-ratlaw-hq-campus',state:'planned',level:'education'},
 {id:'hq.hq05.exhibit-design',code:'HQ05',name:'Exhibit Design',x:-45,z:-18,parentId:'ws037-ratlaw-hq-campus',state:'planned',level:'design'},
 {id:'hq.hq06.engineering',code:'HQ06',name:'Engineering and Maintenance',x:-42,z:-30,parentId:'ws037-ratlaw-hq-campus',state:'planned',level:'workshop'},
 {id:'hq.hq07.performer-liaison',code:'HQ07',name:'Performer Liaison',x:-52,z:-38,parentId:'ws037-ratlaw-hq-campus',state:'planned',level:'operations'},
 {id:'hq.hq08.lost-found',code:'HQ08',name:'Lost and Found',x:-65,z:-42,parentId:'ws037-ratlaw-hq-campus',state:'planned',level:'service'},
 {id:'hq.hq09.map-planning',code:'HQ09',name:'Map Planning',x:-78,z:-38,parentId:'ws037-ratlaw-hq-campus',state:'planned',level:'planning'},
 {id:'hq.hq10.staff-cafeteria',code:'HQ10',name:'Staff Cafeteria',x:-88,z:-28,parentId:'ws037-ratlaw-hq-campus',state:'planned',level:'service'},
 {id:'hq.hq11.archive-library',code:'HQ11',name:'Archive and Library',x:-92,z:-16,parentId:'ws037-ratlaw-hq-campus',state:'planned',level:'archive'},
 {id:'hq.hq12.communications-studio',code:'HQ12',name:'Communications Studio',x:-84,z:-4,parentId:'ws037-ratlaw-hq-campus',state:'planned',level:'studio'},
 {id:'hq.hq13.meeting-rooms',code:'HQ13',name:'Meeting Rooms and Management',x:-60,z:-52,parentId:'ws037-ratlaw-hq-campus',state:'planned',level:'operations'},
 {id:'hq.hq14.model-workshop',code:'HQ14',name:'Model Testing Workshop',x:-42,z:-48,parentId:'ws037-ratlaw-hq-campus',state:'planned',level:'workshop'},
 {id:'hq.hq15.nightglass-records',code:'HQ15',name:'Nightglass Records',x:-30,z:-58,parentId:'ws037-ratlaw-hq-campus',state:'secret',level:'hidden'}
];
export const submarinePlaces=[
 {id:'submarine.sm01.mission-briefing',code:'SM01',name:'Mission Briefing',x:303,z:235,parentId:'ws041-harbor-research-campus',state:'planned',level:'vessel'},
 {id:'submarine.sm02.helm',code:'SM02',name:'Helm and Propulsion',x:310,z:245,parentId:'ws041-harbor-research-campus',state:'planned',level:'vessel'},
 {id:'submarine.sm03.depth-control',code:'SM03',name:'Depth and Buoyancy Control',x:316,z:255,parentId:'ws041-harbor-research-campus',state:'planned',level:'vessel'},
 {id:'submarine.sm04.sonar',code:'SM04',name:'Sonar',x:322,z:265,parentId:'ws041-harbor-research-campus',state:'planned',level:'vessel'},
 {id:'submarine.sm05.navigation',code:'SM05',name:'Navigation',x:328,z:275,parentId:'ws041-harbor-research-campus',state:'planned',level:'vessel'},
 {id:'submarine.sm06.engineering',code:'SM06',name:'Engineering',x:334,z:285,parentId:'ws041-harbor-research-campus',state:'planned',level:'vessel'},
 {id:'submarine.sm07.observation',code:'SM07',name:'Observation',x:340,z:295,parentId:'ws041-harbor-research-campus',state:'planned',level:'vessel'},
 {id:'submarine.sm08.research',code:'SM08',name:'Research',x:346,z:305,parentId:'ws041-harbor-research-campus',state:'planned',level:'vessel'},
 {id:'submarine.sm09.communications',code:'SM09',name:'Communications',x:352,z:315,parentId:'ws041-harbor-research-campus',state:'planned',level:'vessel'},
 {id:'submarine.sm10.coop-roles',code:'SM10',name:'Co-op Roles',x:358,z:325,parentId:'ws041-harbor-research-campus',state:'planned',level:'vessel'},
 {id:'submarine.sm11.recoverable-malfunctions',code:'SM11',name:'Recoverable Malfunctions',x:364,z:335,parentId:'ws041-harbor-research-campus',state:'planned',level:'vessel'},
 {id:'submarine.sm12.mission-variants',code:'SM12',name:'Mission Variants',x:381,z:330,parentId:'ws005-offshore-archipelago',state:'planned',level:'vessel'}
];
export const localPlaces=[...lakePlaces,...coastPlaces,...undergroundPlaces,...skytowerPlaces,...airportPlaces,...hqPlaces,...submarinePlaces];
export const coastline=[[214,132],[255,126],[301,132],[340,153],[370,186],[392,226],[402,275],[401,322],[384,365],[352,398],[308,411],[263,406],[229,385],[215,366]];
const south=[0,190],west=[-130,270],east=[130,276],north=[0,373];
const westLoop=[south,[-56,190],[-91,203],[-118,232],west,[-124,315],[-95,349],[-50,366],north];
const eastLoop=[north,[57,362],[95,345],[121,314],east,[120,231],[86,200],[51,190],south];
const crossing=[east,[92,282,2],[46,278,2],[0,284,4],[-44,289,2],[-86,284,2],west];
export const routes=[];
function addPath(id,name,from,to,points,width=7,kind='path',state='open'){
 const line=points.map(([x,z,h=0])=>[x,z,h]);
 const length=line.slice(1).reduce((d,[x,z,h],j)=>d+Math.hypot(x-line[j][0],z-line[j][1],h-line[j][2]),0);
 routes.push({id,name,from,to,points:line,width,kind,state,length});
}
addPath('route-arrival-sanctuary','Arrival Promenade','arrival-exchange','sanctuary-core',[[0,-30],[0,-8],[0,36],[0,70]],9);
addPath('route-sanctuary-lake','Willow Walk','sanctuary-core','lake-country',[[0,70],[0,122],[0,148],[13,163],[12,177],south],8);
addPath('route-willow-east','Sycamore Bend','sanctuary-core','lake-country',[[49,122],[49,147],[58,164],[56,190]],7);
addPath('route-willow-west','Reed Garden Walk','sanctuary-core','lake-country',[[-49,122],[-49,147],[-62,168],[-51,190]],7);
addPath('route-lake-west-loop','Great Lake Shore Loop','lake-country','north-shore',westLoop,8);
addPath('route-lake-east-loop','East Shore Trail','north-shore','lake-country',eastLoop,8);
addPath('route-island-crossing','Twin Island Crossing','east-bank','west-bank',crossing,6.6,'bridge');
addPath('route-willow-dock','Willow Cove Dock','lake-country','willow-cove',[south,[0,199.6],[5.6,199.6]],6,'boardwalk');
addPath('route-aviary-walk','Aviary Walk','sanctuary-core','great-aviary',[[-49,70],[-118,70],[-149,103],[-189,126],[-189,174]],8,'trail','closed');
addPath('route-aviary-shore','Heron Landing','great-aviary','west-bank',[[-189,232],[-189,252],[-158,265],west],7,'trail','closed');
addPath('route-lake-range','Ridge Descent','west-bank','woodland-range',[west,[-158,265],[-179,275,-2],[-228,268,-5],[-228,281,-5]],7,'ramp','closed');
addPath('route-cavern-north','Gorge Walk','hidden-kingdom','north-shore',[[-228,420,-5],[-228,443,-5],[-176,446,-2],[-120,408],[-57,362],[-25,371],north],7,'ramp','closed');
addPath('route-lake-coast','Harbor Approach','east-bank','ocean-coast',[east,[118,232],[140,172],[181,158,-2.5],[225,164,-5],[225,181,-5]],8,'ramp','closed');
addPath('route-north-coast','Tidepool Trail','world-ocean','north-shore',[[225,366,-5],[225,391,-5],[225,409,-5],[150,409],[95,349],[50,366],north],7,'ramp','closed');
addPath('route-garden-approach','Garden Approach','sanctuary-core','resort-gardens',[[41,18],[68,23],[102,23]],7,'trail','closed');
addPath('route-carnival-approach','Music Promenade','sanctuary-core','grand-carnival',[[-41,18],[-68,23],[-102,23]],7,'trail','closed');
addPath('route-east-waterlink','Cypress Walk','resort-gardens','east-bank',[[102,23],[132,38],[146,96],[140,172],[130,230],east],7,'trail','closed');
addPath('route-carnival-aviary','Songbird Lane','grand-carnival','great-aviary',[[-102,23],[-134,34],[-149,103],[-189,126],[-189,174]],6,'trail','closed');
addPath('route-carnival-skyward','Star Rise','north-shore','celestial-observatory',[north,[-8,397,2],[0,424,4],[9,445,6],[0,467,8],[0,480,8]],8,'ramp','closed');
addPath('route-stargazer','Sunset Rise','north-shore','celestial-observatory',[[50,366],[71,386,2],[62,424,4],[35,456,6],[0,467,8],[0,480,8]],7,'ramp','closed');

export const gates=[
 {id:'gate-main-arrival',name:'Visitor Welcome Center',at:[0,-2.65],start:[0,-8],district:'arrival-exchange',state:'open'},
 {id:'gate-aviary-entry',name:'Aviary Walk',at:[-58,70],start:[-49,70],district:'great-aviary'},
 {id:'gate-aviary-canopy',name:'Canopy Trail',at:[-249,248],start:[-189,248],district:'great-aviary'},
 {id:'gate-world-ocean',name:'Aquarium Shore',at:[225,377,-8],start:[225,366,-8],district:'world-ocean'},
 {id:'gate-hidden-kingdom',name:'Crystal Cavern Passage',at:[-228,431,-5],start:[-228,420,-5],district:'hidden-kingdom'},
 {id:'gate-ocean-harbor',name:'Ocean Boardwalk',at:[264,164,-5],start:[225,164,-5],district:'ocean-coast'},
 {id:'gate-mountain-resort',name:'Mountain Resort',at:[-270,443,-5],start:[-228,443,-5],district:'woodland-range'},
 {id:'gate-grand-hotel',name:'Grand Hotel Gardens',at:[133,11],start:[120,24],district:'resort-gardens'},
 {id:'gate-grand-carnival',name:'Grand Carnival',at:[-133,11],start:[-120,24],district:'grand-carnival'},
 {id:'gate-observatory-rise',name:'Observatory Rise',at:[0,455,7],start:[0,445,6],district:'celestial-observatory'},
 {id:'gate-airfield',name:'Ratlaw Airfield',at:[-120,433],start:[-120,408],district:'ratlaw-airfield'},
 {id:'gate-skytower',name:'Skytower Plaza',at:[94,424,4],start:[62,424,4],district:'skyward-exchange'}
];

export const routeAnchors=[
 {id:'west-bank',name:'West Landing',x:-130,z:270,level:'shore'},
 {id:'east-bank',name:'East Landing',x:130,z:276,level:'shore'},
 {id:'north-shore',name:'North Shore',x:0,z:373,level:'shore'},
 {id:'willow-cove',name:'Willow Cove',x:5.6,z:199.6,level:'shore'}
];

export const paths=routes;
export function zoneWorldPoint(zone,x,z){const o=zoneOffsets[Math.max(0,Math.min(zoneOffsets.length-1,zone))];return [x+o.x,z+o.z]}
export function inside([l,r,s,n],x,z){return x>=l&&x<=r&&z>=s&&z<=n}
export function segmentPoint(x,z,[ax,az,ay=0],[bx,bz,by=0]){
 const dx=bx-ax,dz=bz-az,f=Math.max(0,Math.min(1,((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz||1)));
 return {d2:(x-ax-dx*f)**2+(z-az-dz*f)**2,y:ay+(by-ay)*f};
}
export function inLake(x,z){
 let wet=false;
 for(let i=0,j=lake.length-1;i<lake.length;j=i++){
  const [a,b]=lake[i],[c,d]=lake[j];
  if((z>b)!==(z>d)&&x<(c-a)*(z-b)/(d-b)+a)wet=!wet;
 }
 return wet;
}

export function addGeography(graph){
 const site=(id,name,x,z,level='park.surface',metadata={})=>graph.registerRegion({id,name,levelId:'park.'+level,
  bounds:{minX:x-5,maxX:x+5,minZ:z-5,maxZ:z+5},access:metadata.access==='secret'?'secret':'public',metadata});
 // Dormant content systems still register these IDs; the active master world uses the
 // 13 district anchors and stable region catalog above, not these former map bands.
 const legacy=[
  ['wildlands','The Wildlands',0,-48,208,118,'zoo','surface'],
  ['great-aviary','The Great Aviary',-189,100,248,53,'aviary','canopy'],
  ['world-ocean','The World Ocean',225,181,391,62,'water','aquarium'],
  ['hidden-kingdom','The Hidden Kingdom',-228,281,465,53,'cave','cavern'],
  ['celestial-observatory','Celestial Observatory',0,449,533,33,'night','overlook']
 ];
 legacy.forEach(([id,name,cx,a,b,w,theme,level],legacyZoneIndex)=>graph.registerRegion({id,name,levelId:'park.'+level,
  legacyZoneIndex,bounds:{minX:cx-w,maxX:cx+w,minZ:a,maxZ:b},metadata:{theme,elevation:[0,0,-5,-5,8][legacyZoneIndex],layout:'master-geography'}}));
 for(const d of districts)if(!graph.getRegion(d.id))site(d.id,d.name,d.x,d.z,d.level,{state:d.state,kind:'district'});
 for(const r of regions)site(r.id,r.name,r.x,r.z,r.level,{parentId:r.parentId,state:r.state,kind:r.kind,access:r.state==='secret'?'secret':'public'});
 for(const p of localPlaces)site(p.id,p.name,p.x,p.z,p.level,{parentId:p.parentId,state:p.state,kind:'local-place',access:p.state==='secret'?'secret':'public'});
 for(const a of routeAnchors)site(a.id,a.name,a.x,a.z,a.level,{kind:'route-anchor'});
 for(const g of gates)site(g.id,g.name,g.at[0],g.at[1],g.district==='ratlaw-airfield'?'terminal':'surface',{state:g.state||'closed',kind:'gate'});
 const register=(id,from,to,points,kind='path',state='open')=>{
  if(!graph.getRegion(from)||!graph.getRegion(to)||from===to)return;
  const cost=points.slice(1).reduce((d,[x,z,h=0],j)=>d+Math.hypot(x-points[j][0],z-points[j][1],h-(points[j][2]||0)),0);
  graph.registerLink({id,from,to,kind,cost:Math.max(.01,cost),points,access:state==='secret'?'secret':'public',
   accessibility:state==='open'?'accessible':'not-accessible',metadata:{state}});
 };
 for(const p of routes)register(p.id,p.from,p.to,p.points,p.kind,p.state);
 register('link-sanctuary-center','sanctuary-core','wildlands',[[0,70],[0,48]],'path','open');
 register('link-west-landing','lake-country','west-bank',westLoop.slice(0,5),'path','open');
 register('link-east-landing','east-bank','lake-country',eastLoop.slice(4),'path','open');
 register('link-north-west','west-bank','north-shore',westLoop.slice(4),'path','open');
 register('link-north-east','north-shore','east-bank',eastLoop.slice(0,5),'path','open');
 for(const r of regions){
  const parent=regions.find(d=>d.id===r.parentId)||districts.find(d=>d.id===r.parentId);
  if(!parent)continue;
  const pState=['open','partial'].includes(r.state)&&['ws001-central-lake','ws014-crystal-caverns','ws043-astronomy-campus','ws055-grand-aquarium-annex'].includes(r.id)?'open':'closed';
  register('socket-'+r.id,r.parentId,r.id,[[parent.x,parent.z],[r.x,r.z]],r.state==='remote'?'transit':'expansion',r.state==='secret'?'secret':pState);
 }
 for(const p of localPlaces){
  const parent=regions.find(r=>r.id===p.parentId);if(!parent)continue;
  const access=['open','partial'].includes(p.state)?'open':'closed';
  register('socket-'+p.id,p.parentId,p.id,[[parent.x,parent.z],[p.x,p.z]],p.level==='water'||p.level==='underwater'?'boat':'path',p.state==='secret'?'secret':access);
 }
 for(const g of gates)if(g.state!=='open')register('approach-'+g.id,g.district,g.id,[g.start,g.at],'gate','closed');
 return {regionCount:graph.regions().length,linkCount:graph.links().length};
}
