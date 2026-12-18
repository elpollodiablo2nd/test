/* Tanzania Safari Atlas — data model and pure helpers.
 * Works in the browser (window.SafariData) and in Node (module.exports) for tests.
 */
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (typeof window !== 'undefined') window.SafariData = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var PARKS = [
    {
      id: 'serengeti',
      name: 'Serengeti National Park',
      size: '14,763 km²',
      tag: 'Great Migration',
      wiki: 'Serengeti National Park',
      lat: -2.3333, lng: 34.8333,
      desc: 'Endless short-grass plains that host the Great Migration. Arguably the best all-round big cat country in Africa, with lions, cheetahs and leopards spread across the Seronera valley.',
      bestFor: ['lion', 'cheetah', 'leopard', 'blue-wildebeest', 'thomsons-gazelle', 'african-elephant']
    },
    {
      id: 'ngorongoro',
      name: 'Ngorongoro Conservation Area',
      size: '8,292 km²',
      tag: 'Crater floor',
      wiki: 'Ngorongoro Conservation Area',
      lat: -3.2333, lng: 35.5500,
      desc: 'The world’s largest inactive volcanic caldera. The crater floor holds one of the densest predator populations on Earth and is Tanzania’s most reliable place to see black rhino.',
      bestFor: ['black-rhino', 'lion', 'african-buffalo', 'spotted-hyena', 'cheetah']
    },
    {
      id: 'tarangire',
      name: 'Tarangire National Park',
      size: '2,850 km²',
      tag: 'Elephant herds',
      wiki: 'Tarangire National Park',
      lat: -3.7333, lng: 35.8167,
      desc: 'Baobab-dotted savanna famous for its huge dry-season elephant herds. Quiet, less crowded, and excellent for general game including kudu-adjacent species and tree-climbing pythons.',
      bestFor: ['african-elephant', 'masai-giraffe', 'greater-kudu', 'aardvark', 'fischers-lovebird']
    },
    {
      id: 'lake-manyara',
      name: 'Lake Manyara National Park',
      size: '330 km²',
      tag: 'Tree-climbing lions',
      wiki: 'Lake Manyara National Park',
      lat: -3.3833, lng: 35.8167,
      desc: 'A compact Rift Valley lake park with groundwater forest, hot springs and thousands of flamingos. Famous for its tree-climbing lions and large baboon troops.',
      bestFor: ['lion', 'greater-flamingo', 'olive-baboon', 'african-elephant', 'hippopotamus']
    },
    {
      id: 'ruaha',
      name: 'Ruaha National Park',
      size: '20,226 km²',
      tag: 'Large lion prides',
      wiki: 'Ruaha National Park',
      lat: -7.7167, lng: 34.9500,
      desc: 'Remote, rugged and wild — Tanzania’s largest national park. Known for unusually large lion prides, excellent wild dog sightings and the greatest elephant and kudu populations in the country.',
      bestFor: ['lion', 'african-wild-dog', 'greater-kudu', 'african-elephant', 'cheetah']
    },
    {
      id: 'nyerere',
      name: 'Nyerere National Park (Selous)',
      size: '30,893 km²',
      tag: 'Wild dogs & boat safaris',
      wiki: 'Nyerere National Park',
      lat: -7.7333, lng: 37.9500,
      desc: 'Vast miombo woodland in the south, cut by the Rufiji River. Africa’s stronghold for wild dogs, plus boat safaris past hippos and crocodiles.',
      bestFor: ['african-wild-dog', 'hippopotamus', 'nile-crocodile', 'african-elephant', 'greater-kudu']
    }
  ];

  var LODGINGS = [
    // Serengeti
    { id: 'serengeti-serena', parkId: 'serengeti', name: 'Serengeti Serena Safari Lodge', type: 'Lodge', verified: true, favourite: true, lat: -2.4017, lng: 34.8394 },
    { id: 'four-seasons-serengeti', parkId: 'serengeti', name: 'Four Seasons Safari Lodge Serengeti', type: 'Lodge', verified: true, favourite: false, lat: -2.4044, lng: 34.8322 },
    { id: 'beyond-under-canvas', parkId: 'serengeti', name: 'andBeyond Serengeti Under Canvas', type: 'Camp', verified: true, favourite: true, lat: -2.3833, lng: 34.8333 },
    { id: 'nomad-serengeti', parkId: 'serengeti', name: 'Nomad Serengeti Safari Camp', type: 'Camp', verified: true, favourite: false, lat: -2.3667, lng: 34.8500 },
    { id: 'lemala-ewanjan', parkId: 'serengeti', name: 'Lemala Ewanjan Tented Camp', type: 'Camp', verified: true, favourite: false, lat: -2.1833, lng: 34.1667 },
    // Ngorongoro
    { id: 'ngorongoro-serena', parkId: 'ngorongoro', name: 'Ngorongoro Serena Safari Lodge', type: 'Lodge', verified: true, favourite: true, lat: -3.2167, lng: 35.5833 },
    { id: 'beyond-crater-lodge', parkId: 'ngorongoro', name: 'andBeyond Ngorongoro Crater Lodge', type: 'Lodge', verified: true, favourite: true, lat: -3.1833, lng: 35.6000 },
    { id: 'ngorongoro-farm-house', parkId: 'ngorongoro', name: 'Ngorongoro Farm House', type: 'Lodge', verified: true, favourite: false, lat: -3.3500, lng: 35.6333 },
    { id: 'entamanu-camp', parkId: 'ngorongoro', name: 'Entamanu Ngorongoro Camp', type: 'Camp', verified: true, favourite: false, lat: -3.2833, lng: 35.6167 },
    // Tarangire
    { id: 'tarangire-treetops', parkId: 'tarangire', name: 'Tarangire Treetops', type: 'Lodge', verified: true, favourite: true, lat: -3.8000, lng: 35.8833 },
    { id: 'tarangire-sopa', parkId: 'tarangire', name: 'Tarangire Sopa Lodge', type: 'Lodge', verified: true, favourite: false, lat: -3.8333, lng: 35.8500 },
    { id: 'olivers-camp', parkId: 'tarangire', name: 'Oliver’s Camp', type: 'Camp', verified: true, favourite: true, lat: -3.7833, lng: 35.8667 },
    { id: 'kuro-camp', parkId: 'tarangire', name: 'Kuro Tarangire Camp', type: 'Camp', verified: true, favourite: false, lat: -3.9000, lng: 35.9000 },
    { id: 'swala-camp', parkId: 'tarangire', name: 'Swala Camp', type: 'Camp', verified: true, favourite: false, lat: -3.7500, lng: 35.9167 },
    // Lake Manyara
    { id: 'africa-safari-manyara', parkId: 'lake-manyara', name: 'Africa Safari Lake Manyara', type: 'Lodge', verified: true, favourite: false, lat: -3.3833, lng: 35.8500 },
    { id: 'manyara-escarpment', parkId: 'lake-manyara', name: 'Africa Safari Manyara Escarpment', type: 'Lodge', verified: true, favourite: false, lat: -3.3667, lng: 35.8667 },
    { id: 'rift-valley-lodge', parkId: 'lake-manyara', name: 'Africa Safari Rift Valley Lodge', type: 'Lodge', verified: true, favourite: false, lat: -3.4000, lng: 35.8333 },
    { id: 'jacana-inn', parkId: 'lake-manyara', name: 'African Jacana Inn', type: 'Lodge', verified: true, favourite: false, lat: -3.3833, lng: 35.8667 },
    { id: 'manyara-tree-lodge', parkId: 'lake-manyara', name: 'andBeyond Lake Manyara Tree Lodge', type: 'Lodge', verified: true, favourite: true, lat: -3.3333, lng: 35.8500 },
    { id: 'burunge-tented', parkId: 'lake-manyara', name: 'Burunge Tented Lodge', type: 'Camp', verified: true, favourite: false, lat: -3.7000, lng: 35.7000 },
    // Ruaha
    { id: 'jongomero-camp', parkId: 'ruaha', name: 'Jongomero Camp', type: 'Camp', verified: true, favourite: true, lat: -7.7500, lng: 34.9000 },
    { id: 'mwagusi-camp', parkId: 'ruaha', name: 'Mwagusi Safari Camp', type: 'Camp', verified: true, favourite: false, lat: -7.7333, lng: 34.8833 },
    { id: 'ruaha-river-lodge', parkId: 'ruaha', name: 'Ruaha River Lodge', type: 'Lodge', verified: true, favourite: false, lat: -7.7167, lng: 34.9500 },
    { id: 'asanja-camp', parkId: 'ruaha', name: 'Asanja Ruaha Camp', type: 'Camp', verified: true, favourite: false, lat: -7.6500, lng: 35.0500 },
    // Nyerere
    { id: 'siwandu-camp', parkId: 'nyerere', name: 'Siwandu Camp', type: 'Camp', verified: true, favourite: true, lat: -7.8500, lng: 37.9833 },
    { id: 'sand-rivers-camp', parkId: 'nyerere', name: 'Sand Rivers Camp', type: 'Camp', verified: true, favourite: false, lat: -7.4333, lng: 37.5667 },
    { id: 'selous-impala-camp', parkId: 'nyerere', name: 'Selous Impala Camp', type: 'Camp', verified: true, favourite: false, lat: -7.8833, lng: 37.9167 },
    { id: 'rufiji-river-camp', parkId: 'nyerere', name: 'Rufiji River Camp', type: 'Camp', verified: true, favourite: false, lat: -7.9000, lng: 38.0500 }
  ];

  // status.level: 'lc' | 'nt' | 'vu' | 'en' | 'cr' | 'ne'
  var SPECIES = [
    // ---- Big Five ----
    {
      id: 'lion', name: 'Lion', latin: 'Panthera leo', swahili: 'Simba', category: 'mammal',
      bigFive: true, wiki: 'Lion',
      status: { level: 'vu', label: 'Vulnerable', note: 'declining populations outside protected areas.' },
      facts: [
        'The only truly social cat — prides of related females, their cubs and a coalition of males.',
        'Tanzania holds one of Africa’s largest lion populations, with the Serengeti and Ruaha especially strong.',
        'Males defend territory with roars that can carry 8 km across open plains.',
        'Lake Manyara is famous for its tree-climbing lions, a behaviour seen in few populations worldwide.'
      ],
      parks: ['serengeti', 'ngorongoro', 'ruaha', 'nyerere', 'lake-manyara']
    },
    {
      id: 'leopard', name: 'African Leopard', latin: 'Panthera pardus', swahili: 'Chui', category: 'mammal',
      bigFive: true, wiki: 'African leopard',
      status: { level: 'vu', label: 'Vulnerable', note: 'elusive and threatened by habitat loss.' },
      facts: [
        'Solitary, nocturnal and incredibly strong — it hauls carcasses twice its own weight into trees.',
        'Rosette spots are unique to each individual, like fingerprints.',
        'Seronera valley in the Serengeti and the Ngorongoro highlands are classic leopard country.',
        'Often seen draped over sausage-tree branches at dusk.'
      ],
      parks: ['serengeti', 'ngorongoro', 'lake-manyara', 'ruaha', 'nyerere']
    },
    {
      id: 'african-elephant', name: 'African Bush Elephant', latin: 'Loxodonta africana', swahili: 'Tembo', category: 'mammal',
      bigFive: true, wiki: 'African bush elephant',
      status: { level: 'en', label: 'Endangered', note: 'poaching and habitat fragmentation.' },
      facts: [
        'The largest land animal on Earth — bulls can exceed 6 tonnes.',
        'Tarangire’s dry-season herds gather in numbers seen almost nowhere else.',
        'Elephants communicate with infrasound rumbles that travel through the ground.',
        'A matriarch can remember water sources across years of drought.'
      ],
      parks: ['tarangire', 'serengeti', 'ngorongoro', 'ruaha', 'nyerere', 'lake-manyara']
    },
    {
      id: 'african-buffalo', name: 'African Buffalo', latin: 'Syncerus caffer', swahili: 'Nyati', category: 'mammal',
      bigFive: true, wiki: 'African buffalo',
      status: { level: 'nt', label: 'Near Threatened', note: 'susceptible to cattle-borne diseases.' },
      facts: [
        'One of the “Big Five” and considered the most dangerous to walkers — buffaloes ambush predators and people alike.',
        'Herds merge into massive aggregations of over 1,000 animals on the Serengeti plains.',
        'Old bulls, called dagga boys, often go solo and are highly unpredictable.',
        'Ngorongoro Crater holds a dense, habituated population.'
      ],
      parks: ['serengeti', 'ngorongoro', 'lake-manyara', 'ruaha', 'nyerere']
    },
    {
      id: 'black-rhino', name: 'Black Rhinoceros', latin: 'Diceros bicornis', swahili: 'Kifaru', category: 'mammal',
      bigFive: true, wiki: 'Black rhinoceros',
      status: { level: 'cr', label: 'Critically Endangered', note: 'poaching for horn.' },
      facts: [
        'Despite the name, its colour comes from the local soil — the name refers to the pointed (hook) upper lip.',
        'Ngorongoro Crater is one of the most reliable places on Earth to see wild black rhino.',
        'Fewer than 1,000 mature individuals remain in Tanzania, heavily protected.',
        'A browser, it feeds on woody plants using its prehensile lip.'
      ],
      parks: ['ngorongoro', 'serengeti']
    },
    // ---- Other mammals ----
    {
      id: 'cheetah', name: 'Cheetah', latin: 'Acinonyx jubatus', swahili: 'Duma', category: 'mammal',
      wiki: 'Cheetah',
      status: { level: 'vu', label: 'Vulnerable', note: 'low genetic diversity and habitat loss.' },
      facts: [
        'The fastest land animal — 0 to 100 km/h in about three seconds.',
        'Hunts by day, often using termite mounds as lookout points.',
        'The Serengeti’s open plains support one of the healthiest cheetah populations in Africa.',
        'Unlike other big cats, it cannot roar — it chirps and purrs.'
      ],
      parks: ['serengeti', 'ngorongoro', 'tarangire', 'ruaha']
    },
    {
      id: 'masai-giraffe', name: 'Masai Giraffe', latin: 'Giraffa tippelskirchi', swahili: 'Twiga', category: 'mammal',
      wiki: 'Masai giraffe',
      status: { level: 'en', label: 'Endangered', note: 'poaching and habitat loss.' },
      facts: [
        'Tanzania’s national animal, with jagged, star-like spots unique to the subspecies.',
        'The tallest land animal — males reach up to 5.5 m.',
        'A 45 cm tongue strips leaves from acacia crowns other browsers cannot reach.',
        'Only around 35,000 remain in the wild, mostly in Tanzania and Kenya.'
      ],
      parks: ['serengeti', 'tarangire', 'lake-manyara', 'ruaha', 'ngorongoro', 'nyerere']
    },
    {
      id: 'plains-zebra', name: 'Plains Zebra', latin: 'Equus quagga', swahili: 'Pundamilia', category: 'mammal',
      wiki: 'Plains zebra',
      status: { level: 'nt', label: 'Near Threatened', note: 'declining in parts of its range.' },
      facts: [
        'Every zebra’s stripe pattern is unique; stripe patterns may help deter biting flies.',
        'Joins the Great Migration in herds of hundreds of thousands alongside wildebeest.',
        'Stallions defend harems with loud barking calls.'
      ],
      parks: ['serengeti', 'ngorongoro', 'tarangire', 'lake-manyara', 'ruaha', 'nyerere']
    },
    {
      id: 'blue-wildebeest', name: 'Blue Wildebeest', latin: 'Connochaetes taurinus', swahili: 'Nyumbu', category: 'mammal',
      wiki: 'Blue wildebeest',
      status: { level: 'lc', label: 'Least Concern', note: 'stable populations.' },
      facts: [
        'Up to 1.5 million take part in the Serengeti Great Migration — the largest overland mammal migration on Earth.',
        'Calving season (Feb–Mar) sees around 8,000 calves born per day on the short-grass plains.',
        'Their grazing opens the way for zebras and gazelles that follow behind.'
      ],
      parks: ['serengeti', 'ngorongoro']
    },
    {
      id: 'hippopotamus', name: 'Hippopotamus', latin: 'Hippopotamus amphibius', swahili: 'Kiboko', category: 'mammal',
      wiki: 'Hippopotamus',
      status: { level: 'vu', label: 'Vulnerable', note: 'habitat loss and drought.' },
      facts: [
        'Spends up to 16 hours a day submerged to keep cool under the African sun.',
        'Despite its bulk it can run at 30 km/h and is among Africa’s most dangerous animals.',
        'The Rufiji River in Nyerere and the Grumeti in the Serengeti hold large pods.'
      ],
      parks: ['nyerere', 'serengeti', 'lake-manyara', 'ruaha']
    },
    {
      id: 'impala', name: 'Impala', latin: 'Aepyceros melampus', swahili: 'Swala pala', category: 'mammal',
      wiki: 'Impala',
      status: { level: 'lc', label: 'Least Concern', note: 'stable populations.' },
      facts: [
        'The most widespread antelope on Safari — recognisable by the black “M” stripes on its rear.',
        'Can leap 3 m high and 10 m long to escape predators.',
        'Males are territorial during the rut and fight with dramatic clashes of horns.'
      ],
      parks: ['serengeti', 'tarangire', 'lake-manyara', 'ruaha', 'nyerere', 'ngorongoro']
    },
    {
      id: 'thomsons-gazelle', name: 'Thomson’s Gazelle', latin: 'Eudorcas thomsonii', swahili: 'Swala Toma', category: 'mammal',
      wiki: "Thomson's gazelle",
      status: { level: 'lc', label: 'Least Concern', note: 'stable populations.' },
      facts: [
        'Known affectionately as a “Tommie” — the small, fast gazelle of the short-grass plains.',
        'Herds number in the hundreds of thousands during the migration.',
        'Performs stiff-legged “pronking” jumps to signal fitness to predators.'
      ],
      parks: ['serengeti', 'ngorongoro', 'tarangire']
    },
    {
      id: 'grants-gazelle', name: 'Grant’s Gazelle', latin: 'Nanger granti', swahili: 'Swala Granti', category: 'mammal',
      wiki: "Grant's gazelle",
      status: { level: 'lc', label: 'Least Concern', note: 'stable populations.' },
      facts: [
        'Larger than Thomson’s gazelle, with a plain rump and long, lyre-shaped horns.',
        'Can go long periods without drinking, getting moisture from browse.',
        'Often seen standing over thomson’s gazelle fawns — a misleading “babysitting” behaviour.'
      ],
      parks: ['serengeti', 'ngorongoro', 'tarangire', 'ruaha']
    },
    {
      id: 'steenbok', name: 'Steenbok', latin: 'Raphicerus campestris', category: 'mammal',
      wiki: 'Steenbok',
      status: { level: 'lc', label: 'Least Concern', note: 'stable populations.' },
      facts: [
        'A tiny, rufous antelope of open plains — usually seen alone or in pairs.',
        'Freezes flat against the ground when threatened, then bolts in zig-zag leaps.',
        'Named from the Afrikaans for “stone buck”.'
      ],
      parks: ['serengeti', 'ngorongoro', 'tarangire']
    },
    {
      id: 'spotted-hyena', name: 'Spotted Hyena', latin: 'Crocuta crocuta', swahili: 'Fisi', category: 'mammal',
      wiki: 'Spotted hyena',
      status: { level: 'lc', label: 'Least Concern', note: 'stable populations.' },
      facts: [
        'A skilled hunter in its own right — most of its food is killed by the clan, not stolen.',
        'Clans are led by dominant females and can number over 80 individuals.',
        'Its whooping calls carry several kilometres across the plains at night.',
        'Ngorongoro Crater holds one of the densest clan populations studied anywhere.'
      ],
      parks: ['serengeti', 'ngorongoro', 'tarangire', 'ruaha', 'nyerere', 'lake-manyara']
    },
    {
      id: 'african-wild-dog', name: 'African Wild Dog', latin: 'Lycaon pictus', swahili: 'Mbwa mwitu', category: 'mammal',
      wiki: 'African wild dog',
      status: { level: 'en', label: 'Endangered', note: 'habitat fragmentation and disease.' },
      facts: [
        'Also called the painted dog — every individual has a unique coat pattern.',
        'Hunts cooperatively with astonishing success rates, often above 60%.',
        'Nyerere (Selous) and Ruaha are Tanzania’s strongholds for the species.',
        'Fewer than 6,000 remain across all of Africa.'
      ],
      parks: ['nyerere', 'ruaha', 'serengeti']
    },
    {
      id: 'black-backed-jackal', name: 'Black-backed Jackal', latin: 'Lupulella mesomelas', swahili: 'Mbweha', category: 'mammal',
      wiki: 'Black-backed jackal',
      status: { level: 'lc', label: 'Least Concern', note: 'stable populations.' },
      facts: [
        'A small, fox-like canid with a silver-saddle back, common on the Serengeti short-grass plains.',
        'Pairs mate for life and defend small territories together.',
        'Often follows larger predators to scavenge leftovers.'
      ],
      parks: ['serengeti', 'ngorongoro', 'tarangire']
    },
    {
      id: 'warthog', name: 'Common Warthog', latin: 'Phacochoerus africanus', swahili: 'Ngiri', category: 'mammal',
      wiki: 'Common warthog',
      status: { level: 'lc', label: 'Least Concern', note: 'stable populations.' },
      facts: [
        'Runs with its tail held high — a classic safari sighting.',
        'Kneels on calloused wrists to graze short grass.',
        'Loves wallowing in mud to cool down and avoid parasites.'
      ],
      parks: ['serengeti', 'ngorongoro', 'tarangire', 'lake-manyara', 'ruaha', 'nyerere']
    },
    {
      id: 'olive-baboon', name: 'Olive Baboon', latin: 'Papio anubis', swahili: 'Nyani', category: 'mammal',
      wiki: 'Olive baboon',
      status: { level: 'lc', label: 'Least Concern', note: 'stable populations.' },
      facts: [
        'Lake Manyara’s groundwater forest holds famously large, habituated troops.',
        'Highly intelligent and opportunistic — hold onto your snacks!',
        'Troops sleep in trees or on cliffs for safety from leopards.'
      ],
      parks: ['lake-manyara', 'serengeti', 'ngorongoro', 'tarangire', 'ruaha']
    },
    {
      id: 'vervet-monkey', name: 'Vervet Monkey', latin: 'Chlorocebus pygerythrus', swahili: 'Tumbili', category: 'mammal',
      wiki: 'Vervet monkey',
      status: { level: 'lc', label: 'Least Concern', note: 'stable populations.' },
      facts: [
        'Identifiable by its black face and white brow-band.',
        'Uses distinct alarm calls for different predators — eagles, leopards and snakes.',
        'Common around lodges and picnic sites, where it becomes boldly habituated.'
      ],
      parks: ['lake-manyara', 'serengeti', 'tarangire', 'ngorongoro']
    },
    {
      id: 'aardvark', name: 'Aardvark', latin: 'Orycteropus afer', swahili: 'Mhanga', category: 'mammal',
      wiki: 'Aardvark',
      status: { level: 'lc', label: 'Least Concern', note: 'but declining.' },
      facts: [
        'A nocturnal, pig-like mammal that feeds almost exclusively on ants and termites.',
        'Its name means “earth pig” in Afrikaans.',
        'Can close its nostrils and ears while digging to keep insects out.',
        'Rarely seen on daytime game drives — look on night drives in Tarangire and Ruaha.'
      ],
      parks: ['tarangire', 'ruaha', 'nyerere', 'serengeti']
    },
    {
      id: 'aardwolf', name: 'Aardwolf', latin: 'Proteles cristata', swahili: 'Fisi ya Nkole', category: 'mammal',
      wiki: 'Aardwolf',
      status: { level: 'lc', label: 'Least Concern', note: 'stable populations.' },
      facts: [
        'A hyena family member that eats almost nothing but termites — up to 300,000 in one night.',
        'Shy and nocturnal, it raises its mane to look larger when threatened.',
        'Unlike other hyenas, it has weak jaws and does not scavenge large carcasses.'
      ],
      parks: ['serengeti', 'ngorongoro', 'tarangire']
    },
    {
      id: 'bat-eared-fox', name: 'Bat-eared Fox', latin: 'Otocyon megalotis', swahili: 'Soka', category: 'mammal',
      wiki: 'Bat-eared fox',
      status: { level: 'lc', label: 'Least Concern', note: 'stable populations.' },
      facts: [
        'Enormous ears — up to 13 cm — locate termites and beetles underground.',
        'Almost entirely insectivorous, unusual among canids.',
        'Often seen in pairs on the Serengeti plains at dusk.'
      ],
      parks: ['serengeti', 'ngorongoro']
    },
    {
      id: 'serval', name: 'Serval', latin: 'Leptailurus serval', swahili: 'Mundo', category: 'mammal',
      wiki: 'Serval',
      status: { level: 'lc', label: 'Least Concern', note: 'stable populations.' },
      facts: [
        'A medium-sized cat with huge ears and long legs, built for hunting in tall grass.',
        'Can leap over 2 m vertically to catch birds in flight.',
        'Most active at dawn and dusk along wetland edges.'
      ],
      parks: ['serengeti', 'ngorongoro', 'lake-manyara', 'ruaha']
    },
    {
      id: 'common-eland', name: 'Common Eland', latin: 'Taurotragus oryx', swahili: 'Pofu', category: 'mammal',
      wiki: 'Common eland',
      status: { level: 'lc', label: 'Least Concern', note: 'stable populations.' },
      facts: [
        'The largest antelope in the world — bulls can weigh over 900 kg.',
        'Despite its size it can jump 2.5 m from a standstill.',
        'Males make a loud clicking sound with their leg joints while walking.'
      ],
      parks: ['serengeti', 'ngorongoro', 'ruaha', 'tarangire']
    },
    {
      id: 'greater-kudu', name: 'Greater Kudu', latin: 'Tragelaphus strepsiceros', swahili: 'Tandala', category: 'mammal',
      wiki: 'Greater kudu',
      status: { level: 'lc', label: 'Least Concern', note: 'stable populations.' },
      facts: [
        'A majestic woodland antelope; bulls carry enormous spiral horns up to 1.8 m long.',
        'Ruaha is famous for its exceptional kudu population.',
        'Vertical white stripes help break up its outline in dappled woodland light.'
      ],
      parks: ['ruaha', 'nyerere', 'tarangire']
    },
    {
      id: 'waterbuck', name: 'Waterbuck', latin: 'Kobus ellipsiprymnus', swahili: 'Kuro', category: 'mammal',
      wiki: 'Waterbuck',
      status: { level: 'lc', label: 'Least Concern', note: 'stable populations.' },
      facts: [
        'Always found near water — it enters water to escape predators.',
        'Its shaggy coat secretes an oily, musky substance that smells strongly.',
        'The white ring on its rump gives it the nickname “the toilet-seat antelope”.'
      ],
      parks: ['tarangire', 'lake-manyara', 'ruaha', 'nyerere']
    },
    {
      id: 'cokes-hartebeest', name: 'Coke’s Hartebeest', latin: 'Alcelaphus buselaphus cokii', swahili: 'Kongoni', category: 'mammal',
      wiki: "Coke's hartebeest",
      status: { level: 'lc', label: 'Least Concern', note: 'stable populations.' },
      facts: [
        'A long-faced antelope of open plains, built for endurance running.',
        'Sentinel animals take turns watching for predators while others graze.',
        'Common on the Serengeti plains and in Nyerere.'
      ],
      parks: ['serengeti', 'tarangire', 'nyerere']
    },
    {
      id: 'topi', name: 'Topi', latin: 'Damaliscus lunatus jimsoni', swahili: 'Nyamera', category: 'mammal',
      wiki: 'Topi',
      status: { level: 'lc', label: 'Least Concern', note: 'stable populations.' },
      facts: [
        'A glossy, dark antelope with a long face — among the fastest antelopes over distance.',
        'Males lek on traditional display grounds, defending tiny territories.',
        'The Serengeti’s woodland edges are classic topi habitat.'
      ],
      parks: ['serengeti', 'nyerere']
    },
    {
      id: 'fringe-eared-oryx', name: 'Fringe-eared Oryx', latin: 'Oryx beisa', swahili: 'Choro', category: 'mammal',
      wiki: 'East African oryx',
      status: { level: 'nt', label: 'Near Threatened', note: 'declining outside protected areas.' },
      facts: [
        'A pale, straight-horned antelope of arid northern and central Tanzania.',
        'Can survive extended droughts by raising its body temperature to avoid sweating.',
        'Usually seen in small herds on dry plains.'
      ],
      parks: ['serengeti', 'ngorongoro', 'tarangire', 'ruaha']
    },
    {
      id: 'kirks-dikdik', name: 'Kirk’s Dik-dik', latin: 'Madoqua kirkii', swahili: 'Digidigi', category: 'mammal',
      wiki: "Kirk's dik-dik",
      status: { level: 'lc', label: 'Least Concern', note: 'stable populations.' },
      facts: [
        'One of the smallest antelopes — adults weigh only 4–6 kg.',
        'Named for its alarm call: a repeated “dik-dik” whistle.',
        'Pairs mate for life and defend small territories in dry bush.'
      ],
      parks: ['tarangire', 'lake-manyara', 'ruaha', 'nyerere']
    },
    {
      id: 'ground-pangolin', name: 'Ground Pangolin', latin: 'Smutsia temminckii', swahili: 'Kakenge', category: 'mammal',
      wiki: 'Ground pangolin',
      status: { level: 'en', label: 'Endangered', note: 'poached for scales and bushmeat.' },
      facts: [
        'The only mammal covered in large keratin scales — it rolls into a ball when threatened.',
        'Feeds on ants and termites with a tongue longer than its body.',
        'Extremely rarely seen; most sightings happen on night drives.'
      ],
      parks: ['tarangire', 'ruaha', 'nyerere', 'serengeti']
    },
    {
      id: 'cape-porcupine', name: 'Cape Porcupine', latin: 'Hystrix africaeaustralis', swahili: 'Nungu', category: 'mammal',
      wiki: 'Cape porcupine',
      status: { level: 'lc', label: 'Least Concern', note: 'stable populations.' },
      facts: [
        'Africa’s largest rodent — its quills can exceed 30 cm.',
        'Rattles its tail quills as a warning before charging backwards.',
        'Strictly nocturnal; look for diggings and quills on morning drives.'
      ],
      parks: ['serengeti', 'ngorongoro', 'tarangire', 'lake-manyara', 'ruaha', 'nyerere']
    },
    {
      id: 'brown-greater-galago', name: 'Brown Greater Galago', latin: 'Otolemur crassicaudatus', swahili: 'Komba', category: 'mammal',
      wiki: 'Brown greater galago',
      status: { level: 'lc', label: 'Least Concern', note: 'stable populations.' },
      facts: [
        'A big-eyed, nocturnal primate also known as the thick-tailed bushbaby.',
        'Communicates with loud, carrying calls at night — listen on evening drives.',
        'Has specialised toothcombs for grooming and tapping tree gum.'
      ],
      parks: ['lake-manyara', 'tarangire', 'serengeti']
    },
    // ---- Birds ----
    {
      id: 'common-ostrich', name: 'Common Ostrich', latin: 'Struthio camelus', swahili: 'Mbuni', category: 'bird',
      wiki: 'Common ostrich',
      status: { level: 'lc', label: 'Least Concern', note: 'stable populations.' },
      facts: [
        'The world’s largest bird — and the fastest on two legs, reaching 70 km/h.',
        'Males show black-and-white plumes during breeding displays.',
        'Its egg is the largest of any living bird — about 15 cm across.'
      ],
      parks: ['serengeti', 'ngorongoro', 'tarangire', 'ruaha', 'nyerere']
    },
    {
      id: 'grey-crowned-crane', name: 'Grey Crowned Crane', latin: 'Balearica regulorum', category: 'bird',
      wiki: 'Grey crowned crane',
      status: { level: 'en', label: 'Endangered', note: 'wetland loss and capture for trade.' },
      facts: [
        'A stunning crane with a golden crown of stiff feathers.',
        'Performs spectacular dancing displays — bowing, jumping and wing-flapping.',
        'Uganda’s national bird; in Tanzania look for it near wetlands and dams.'
      ],
      parks: ['lake-manyara', 'serengeti', 'tarangire']
    },
    {
      id: 'lilac-breasted-roller', name: 'Lilac-breasted Roller', latin: 'Coracias caudatus', swahili: 'Rakia', category: 'bird',
      wiki: 'Lilac-breasted roller',
      status: { level: 'lc', label: 'Least Concern', note: 'stable populations.' },
      facts: [
        'Possibly Africa’s most photographed bird — eight colours in one bird.',
        'Perches prominently on dead branches and wires, scanning for insects.',
        'The national bird of Kenya and Botswana; common across all Tanzanian parks.'
      ],
      parks: ['serengeti', 'ngorongoro', 'tarangire', 'lake-manyara', 'ruaha', 'nyerere']
    },
    {
      id: 'african-fish-eagle', name: 'African Fish Eagle', latin: 'Icthyophaga vocifer', swahili: 'Pungu mwezi', category: 'bird',
      wiki: 'African fish eagle',
      status: { level: 'lc', label: 'Least Concern', note: 'stable populations.' },
      facts: [
        'Its ringing call is considered the definitive “sound of Africa”.',
        'Snatches fish from the water surface with powerful talons.',
        'Often seen perched over the Rufiji River and Lake Manyara.'
      ],
      parks: ['lake-manyara', 'nyerere', 'serengeti', 'ruaha']
    },
    {
      id: 'greater-flamingo', name: 'Greater Flamingo', latin: 'Phoenicopterus roseus', swahili: 'Fodya', category: 'bird',
      wiki: 'Greater flamingo',
      status: { level: 'lc', label: 'Least Concern', note: 'stable populations.' },
      facts: [
        'Lake Manyara’s shallows can hold hundreds of thousands of flamingos.',
        'Its pink colour comes from carotenoid pigments in the algae and brine shrimp it eats.',
        'Feeds upside-down, filtering water through comb-like plates in its bill.'
      ],
      parks: ['lake-manyara', 'ngorongoro', 'serengeti']
    },
    {
      id: 'secretarybird', name: 'Secretarybird', latin: 'Sagittarius serpentarius', category: 'bird',
      wiki: 'Secretarybird',
      status: { level: 'en', label: 'Endangered', note: 'habitat loss and disturbance.' },
      facts: [
        'A long-legged raptor that hunts snakes on foot across open grassland.',
        'Delivers precise, stunning kicks to subdue prey — powerful enough to kill a snake instantly.',
        'Named for the quill-like crest feathers that resemble old-fashioned secretaries’ pens.'
      ],
      parks: ['serengeti', 'ngorongoro', 'tarangire']
    },
    {
      id: 'helmeted-guineafowl', name: 'Helmeted Guineafowl', latin: 'Numida meleagris', swahili: 'Kanga', category: 'bird',
      wiki: 'Helmeted guineafowl',
      status: { level: 'lc', label: 'Least Concern', note: 'stable populations.' },
      facts: [
        'Travels in noisy, chattering flocks across the savanna.',
        'Its call gives rise to the Swahili name “Kanga”.',
        'Roosts in trees at night, safe from ground predators.'
      ],
      parks: ['serengeti', 'ngorongoro', 'tarangire', 'lake-manyara', 'ruaha', 'nyerere']
    },
    {
      id: 'martial-eagle', name: 'Martial Eagle', latin: 'Polemaetus bellicosus', category: 'bird',
      wiki: 'Martial eagle',
      status: { level: 'en', label: 'Endangered', note: 'persecution and habitat loss.' },
      facts: [
        'Africa’s largest eagle — with a wingspan over 2.5 m.',
        'Capable of taking prey as large as small antelopes and monitor lizards.',
        'Soars on thermals over open plains; sightings are always memorable.'
      ],
      parks: ['serengeti', 'ngorongoro', 'ruaha', 'nyerere']
    },
    {
      id: 'southern-ground-hornbill', name: 'Southern Ground Hornbill', latin: 'Bucorvus leadbeateri', category: 'bird',
      wiki: 'Southern ground hornbill',
      status: { level: 'vu', label: 'Vulnerable', note: 'slow breeding and habitat loss.' },
      facts: [
        'A large, turkey-sized bird with vivid red throat skin.',
        'Lives in cooperative groups where only the dominant pair breeds.',
        'Its deep booming call carries up to 3 km at dawn.'
      ],
      parks: ['serengeti', 'tarangire', 'ruaha']
    },
    {
      id: 'fischers-lovebird', name: 'Fischer’s Lovebird', latin: 'Agapornis fischeri', category: 'bird',
      wiki: "Fischer's lovebird",
      status: { level: 'nt', label: 'Near Threatened', note: 'trapping for the pet trade.' },
      facts: [
        'A small, bright green parrot with an orange-red face.',
        'Endemic to north-central Tanzania — Tarangire is a prime spot.',
        'Nests in tree cavities and often seen in chattering flocks near water.'
      ],
      parks: ['tarangire', 'serengeti']
    },
    // ---- Reptiles ----
    {
      id: 'nile-crocodile', name: 'Nile Crocodile', latin: 'Crocodylus niloticus', swahili: 'Mamba', category: 'reptile',
      wiki: 'Nile crocodile',
      status: { level: 'lc', label: 'Least Concern', note: 'stable populations.' },
      facts: [
        'Africa’s largest crocodilian — males can exceed 5 m.',
        'An ambush predator that can wait motionless for hours at the water’s edge.',
        'Boat safaris on the Rufiji River (Nyerere) offer classic sightings.',
        'Cannot swallow underwater — surfaces to feed.'
      ],
      parks: ['nyerere', 'serengeti', 'ruaha', 'lake-manyara']
    },
    {
      id: 'nile-monitor', name: 'Nile Monitor', latin: 'Varanus niloticus', swahili: 'Kinyamvua', category: 'reptile',
      wiki: 'Nile monitor',
      status: { level: 'lc', label: 'Least Concern', note: 'stable populations.' },
      facts: [
        'One of Africa’s largest lizards — over 2 m long including the tail.',
        'An excellent swimmer and climber, often seen near rivers and dams.',
        'Raids crocodile nests and is a major predator of eggs.'
      ],
      parks: ['lake-manyara', 'serengeti', 'ruaha', 'nyerere']
    },
    {
      id: 'leopard-tortoise', name: 'Leopard Tortoise', latin: 'Stigmochelys pardalis', swahili: 'Kobe', category: 'reptile',
      wiki: 'Leopard tortoise',
      status: { level: 'lc', label: 'Least Concern', note: 'stable populations.' },
      facts: [
        'Named for the beautiful yellow-and-black pattern on its shell.',
        'Can live over 100 years and weigh up to 40 kg.',
        'Often seen grazing on grasses along roadsides in Tarangire and Ruaha.'
      ],
      parks: ['tarangire', 'ruaha', 'serengeti']
    },
    {
      id: 'african-rock-python', name: 'African Rock Python', latin: 'Python sebae', swahili: 'Chatu', category: 'reptile',
      wiki: 'African rock python',
      status: { level: 'ne', label: 'Not Evaluated', note: 'widespread; protected under CITES Appendix II.' },
      facts: [
        'Africa’s largest snake — can exceed 6 m in length.',
        'A constrictor that ambushes prey near water and in rocky outcrops.',
        'Tarangire is famous for pythons resting in baobab branches.'
      ],
      parks: ['tarangire', 'serengeti', 'ruaha', 'nyerere']
    },
    {
      id: 'flap-necked-chameleon', name: 'Flap-necked Chameleon', latin: 'Chamaeleo dilepis', swahili: 'Kinyonga', category: 'reptile',
      wiki: 'Flap-necked chameleon',
      status: { level: 'lc', label: 'Least Concern', note: 'stable populations.' },
      facts: [
        'A common chameleon of savanna and woodland edges.',
        'Its independently rotating eyes give 360° vision for spotting insects.',
        'Displays with a flattened body and inflated throat when threatened.'
      ],
      parks: ['lake-manyara', 'tarangire', 'serengeti']
    }
  ];

  var CATEGORY_LABELS = { mammal: 'Mammal', bird: 'Bird', reptile: 'Reptile' };
  var STATUS_COLORS = { lc: '#7fd69b', nt: '#e8d44d', vu: '#f0a035', en: '#f07a3c', cr: '#f05a4d', ne: '#9aa0a6' };

  function getSpecies(id) {
    for (var i = 0; i < SPECIES.length; i++) if (SPECIES[i].id === id) return SPECIES[i];
    return null;
  }
  function getPark(id) {
    for (var i = 0; i < PARKS.length; i++) if (PARKS[i].id === id) return PARKS[i];
    return null;
  }
  function bigFive() {
    return SPECIES.filter(function (s) { return s.bigFive; });
  }
  function speciesByPark(parkId) {
    return SPECIES.filter(function (s) { return s.parks.indexOf(parkId) !== -1; });
  }
  function lodgingsByPark(parkId) {
    return LODGINGS.filter(function (l) { return l.parkId === parkId; });
  }

  function filterSpecies(list, opts) {
    opts = opts || {};
    var q = (opts.query || '').trim().toLowerCase();
    var cat = opts.category || 'all';
    return list.filter(function (s) {
      if (cat !== 'all' && s.category !== cat) return false;
      if (!q) return true;
      return (s.name + ' ' + s.latin + ' ' + (s.swahili || '')).toLowerCase().indexOf(q) !== -1;
    });
  }

  function filterLodgings(list, filter) {
    if (filter === 'favourites') return list.filter(function (l) { return l.favourite; });
    if (filter === 'lodges') return list.filter(function (l) { return l.type === 'Lodge'; });
    if (filter === 'camps') return list.filter(function (l) { return l.type === 'Camp'; });
    return list;
  }

  function haversineKm(lat1, lng1, lat2, lng2) {
    var R = 6371;
    var dLat = (lat2 - lat1) * Math.PI / 180;
    var dLng = (lng2 - lng1) * Math.PI / 180;
    var a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return 2 * R * Math.asin(Math.sqrt(a));
  }

  function nearestPark(lat, lng) {
    var best = null, bestD = Infinity;
    PARKS.forEach(function (p) {
      var d = haversineKm(lat, lng, p.lat, p.lng);
      if (d < bestD) { bestD = d; best = p; }
    });
    return { park: best, distanceKm: bestD };
  }

  function speciesSeenCount(state) {
    return Object.keys(state.spotted || {}).length;
  }
  function bigFiveSeenCount(state) {
    var spotted = state.spotted || {};
    return bigFive().filter(function (s) { return !!spotted[s.id]; }).length;
  }
  function groupSightings(state) {
    var sightings = (state.sightings || []).slice().sort(function (a, b) { return b.ts - a.ts; });
    var groups = { bigFive: [], other: [] };
    sightings.forEach(function (s) {
      var sp = getSpecies(s.speciesId);
      if (sp && sp.bigFive) groups.bigFive.push(s); else groups.other.push(s);
    });
    return groups;
  }

  function formatCoord(lat, lng) {
    return Number(lat).toFixed(5) + ', ' + Number(lng).toFixed(5);
  }
  function formatTime(ts) {
    var d = new Date(ts);
    var h = d.getHours();
    var ampm = h >= 12 ? 'PM' : 'AM';
    h = h % 12; if (h === 0) h = 12;
    var m = d.getMinutes();
    return h + ':' + (m < 10 ? '0' + m : m) + ' ' + ampm;
  }
  function formatDate(ts) {
    var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    var d = new Date(ts);
    return months[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear();
  }

  function validateData() {
    var errors = [];
    var ids = {};
    SPECIES.forEach(function (s) {
      if (ids[s.id]) errors.push('duplicate species id: ' + s.id);
      ids[s.id] = true;
      if (!s.name || !s.latin || !s.category) errors.push('species missing fields: ' + s.id);
      if (['mammal', 'bird', 'reptile'].indexOf(s.category) === -1) errors.push('bad category: ' + s.id);
      if (!s.wiki) errors.push('species missing wiki title: ' + s.id);
      if (!s.facts || !s.facts.length) errors.push('species missing facts: ' + s.id);
      (s.parks || []).forEach(function (p) { if (!getPark(p)) errors.push('species ' + s.id + ' references unknown park ' + p); });
    });
    var bf = bigFive();
    if (bf.length !== 5) errors.push('expected exactly 5 big five species, got ' + bf.length);
    var parkIds = {};
    PARKS.forEach(function (p) {
      if (parkIds[p.id]) errors.push('duplicate park id: ' + p.id);
      parkIds[p.id] = true;
      if (!p.wiki) errors.push('park missing wiki title: ' + p.id);
      (p.bestFor || []).forEach(function (s) { if (!getSpecies(s)) errors.push('park ' + p.id + ' references unknown species ' + s); });
    });
    LODGINGS.forEach(function (l) {
      if (!parkIds[l.parkId]) errors.push('lodging ' + l.id + ' references unknown park ' + l.parkId);
      if (['Lodge', 'Camp'].indexOf(l.type) === -1) errors.push('bad lodging type: ' + l.id);
    });
    return errors;
  }

  return {
    PARKS: PARKS,
    LODGINGS: LODGINGS,
    SPECIES: SPECIES,
    CATEGORY_LABELS: CATEGORY_LABELS,
    STATUS_COLORS: STATUS_COLORS,
    getSpecies: getSpecies,
    getPark: getPark,
    bigFive: bigFive,
    speciesByPark: speciesByPark,
    lodgingsByPark: lodgingsByPark,
    filterSpecies: filterSpecies,
    filterLodgings: filterLodgings,
    haversineKm: haversineKm,
    nearestPark: nearestPark,
    speciesSeenCount: speciesSeenCount,
    bigFiveSeenCount: bigFiveSeenCount,
    groupSightings: groupSightings,
    formatCoord: formatCoord,
    formatTime: formatTime,
    formatDate: formatDate,
    validateData: validateData
  };
});
