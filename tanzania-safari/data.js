/* Tanzania Safari Atlas — datamodel og rene hjælpefunktioner (dansk).
 * Virker i browseren (window.SafariData) og i Node (module.exports) til tests.
 * wiki-titler forbliver engelske (bruges til billedhentning fra Wikipedia).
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
      name: 'Serengeti Nationalpark',
      size: '14.763 km²',
      tag: 'Den store migration',
      wiki: 'Serengeti National Park',
      lat: -2.3333, lng: 34.8333,
      desc: 'Endeløse kortgrassletter, der danner ramme om den store migration. Et af Afrikas bedste allround-områder for store kattedyr med løver, geparder og leoparder spredt ud over Seronera-dalen.',
      bestFor: ['lion', 'cheetah', 'leopard', 'blue-wildebeest', 'thomsons-gazelle', 'african-elephant']
    },
    {
      id: 'ngorongoro',
      name: 'Ngorongoro-bevaringsområdet',
      size: '8.292 km²',
      tag: 'Kraterbunden',
      wiki: 'Ngorongoro Conservation Area',
      lat: -3.2333, lng: 35.5500,
      desc: 'Verdens største inaktive vulkankaldera. Kraterbunden har en af jordens tætteste rovdyrbestande og er Tanzanias mest pålidelige sted at se sort næsehorn.',
      bestFor: ['black-rhino', 'lion', 'african-buffalo', 'spotted-hyena', 'cheetah']
    },
    {
      id: 'tarangire',
      name: 'Tarangire Nationalpark',
      size: '2.850 km²',
      tag: 'Elefantflokke',
      wiki: 'Tarangire National Park',
      lat: -3.7333, lng: 35.8167,
      desc: 'Baobab-præget savanne, berømt for sine store elefantflokke i tørsæsonen. Roligere og mindre besøgt og fremragende til almindeligt vildt.',
      bestFor: ['african-elephant', 'masai-giraffe', 'greater-kudu', 'aardvark', 'fischers-lovebird']
    },
    {
      id: 'lake-manyara',
      name: 'Lake Manyara Nationalpark',
      size: '330 km²',
      tag: 'Træklatrende løver',
      wiki: 'Lake Manyara National Park',
      lat: -3.3833, lng: 35.8167,
      desc: 'En kompakt Rift Valley-søpark med grundvandsskov, varme kilder og tusindvis af flamingoer. Berømt for sine træklatrende løver og store bavianflokke.',
      bestFor: ['lion', 'greater-flamingo', 'olive-baboon', 'african-elephant', 'hippopotamus']
    },
    {
      id: 'ruaha',
      name: 'Ruaha Nationalpark',
      size: '20.226 km²',
      tag: 'Store løveflokke',
      wiki: 'Ruaha National Park',
      lat: -7.7167, lng: 34.9500,
      desc: 'Afsides, kuperet og vild — Tanzanias største nationalpark. Kendt for usædvanligt store løveflokke, gode observationer af vildhunde og landets største bestande af elefanter og kudu.',
      bestFor: ['lion', 'african-wild-dog', 'greater-kudu', 'african-elephant', 'cheetah']
    },
    {
      id: 'nyerere',
      name: 'Nyerere Nationalpark (Selous)',
      size: '30.893 km²',
      tag: 'Vildhunde og bådsafarier',
      wiki: 'Nyerere National Park',
      lat: -7.7333, lng: 37.9500,
      desc: 'Vidstrakt miombo-skovland i syd, gennemskåret af Rufiji-floden. Afrikas kerneområde for vildhunde plus bådsafarier forbi flodheste og krokodiller.',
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

  // status.level: 'lc' | 'nt' | 'vu' | 'en' | 'cr' | 'ne' (IUCN-kategorier)
  // name = dansk navn, nameEn = engelsk navn (bruges i søgning)
  var SPECIES = [
    // ---- Big Five ----
    {
      id: 'lion', name: 'Løve', nameEn: 'Lion', latin: 'Panthera leo', swahili: 'Simba', category: 'mammal',
      bigFive: true, wiki: 'Lion',
      status: { level: 'vu', label: 'Sårbar', note: 'aftagende bestande uden for beskyttede områder.' },
      facts: [
        'Den eneste kat, der lever i flok — stoltheder af beslægtede hunner, deres unger og en koalition af hanner.',
        'Tanzania har en af Afrikas største løvebestande, med Serengeti og Ruaha som særligt stærke områder.',
        'Hanners brøl forsvarer territoriet og kan bære 8 km over åbne sletter.',
        'Lake Manyara er berømt for sine træklatrende løver — en adfærd, der ses hos få bestande i verden.'
      ],
      parks: ['serengeti', 'ngorongoro', 'ruaha', 'nyerere', 'lake-manyara']
    },
    {
      id: 'leopard', name: 'Leopard', nameEn: 'African Leopard', latin: 'Panthera pardus', swahili: 'Chui', category: 'mammal',
      bigFive: true, wiki: 'African leopard',
      status: { level: 'vu', label: 'Sårbar', note: 'sky og truet af habitattab.' },
      facts: [
        'Enlig, nataktiv og utrolig stærk — den slæber bytte, der vejer dobbelt så meget som den selv, op i træerne.',
        'Rosetmønsteret i pelsen er unikt for hvert individ, som fingeraftryk.',
        'Seronera-dalen i Serengeti og Ngorongoro-højlandet er klassisk leopardterræn.',
        'Ses ofte liggende ud over grenene på pølsetræer i skumringen.'
      ],
      parks: ['serengeti', 'ngorongoro', 'lake-manyara', 'ruaha', 'nyerere']
    },
    {
      id: 'african-elephant', name: 'Afrikansk elefant', nameEn: 'African Bush Elephant', latin: 'Loxodonta africana', swahili: 'Tembo', category: 'mammal',
      bigFive: true, wiki: 'African bush elephant',
      status: { level: 'en', label: 'Truet', note: 'krybskytteri og opsplitning af levesteder.' },
      facts: [
        'Verdens største landlevende dyr — tyre kan veje over 6 ton.',
        'Tarangires elefantflokke samles i tørsæsonen i antal, man ser næsten ingen andre steder.',
        'Elefanter kommunikerer med infralyds-brummen, der rejser gennem jorden.',
        'En matriark kan huske vandhuller gennem år med tørke.'
      ],
      parks: ['tarangire', 'serengeti', 'ngorongoro', 'ruaha', 'nyerere', 'lake-manyara']
    },
    {
      id: 'african-buffalo', name: 'Kafferbøffel', nameEn: 'African Buffalo', latin: 'Syncerus caffer', swahili: 'Nyati', category: 'mammal',
      bigFive: true, wiki: 'African buffalo',
      status: { level: 'nt', label: 'Næsten truet', note: 'modtagelig for kvægbårne sygdomme.' },
      facts: [
        'En af "Big Five" og regnet for den farligste at møde til fods — bøfler bagholder både rovdyr og mennesker.',
        'Flokke smelter sammen til enorme samlinger på over 1.000 dyr på Serengetis sletter.',
        'Gamle tyre, kaldet dagga boys, går ofte alene og er yderst uforudsigelige.',
        'Ngorongoro-krateret har en tæt, tilvænnet bestand.'
      ],
      parks: ['serengeti', 'ngorongoro', 'lake-manyara', 'ruaha', 'nyerere']
    },
    {
      id: 'black-rhino', name: 'Sort næsehorn', nameEn: 'Black Rhinoceros', latin: 'Diceros bicornis', swahili: 'Kifaru', category: 'mammal',
      bigFive: true, wiki: 'Black rhinoceros',
      status: { level: 'cr', label: 'Kritisk truet', note: 'krybskytteri efter horn.' },
      facts: [
        'Trods navnet stammer farven fra den lokale jord — navnet henviser til den spidse (krogede) overlæbe.',
        'Ngorongoro-krateret er et af verdens mest pålidelige steder at se vilde sorte næsehorn.',
        'Færre end 1.000 voksne individer findes i Tanzania, hvor de er stærkt beskyttede.',
        'Den æder vedplanter med sin gribende læbe.'
      ],
      parks: ['ngorongoro', 'serengeti']
    },
    // ---- Øvrige pattedyr ----
    {
      id: 'cheetah', name: 'Gepard', nameEn: 'Cheetah', latin: 'Acinonyx jubatus', swahili: 'Duma', category: 'mammal',
      wiki: 'Cheetah',
      status: { level: 'vu', label: 'Sårbar', note: 'lav genetisk diversitet og habitattab.' },
      facts: [
        'Verdens hurtigste landdyr — 0 til 100 km/t på cirka tre sekunder.',
        'Jager om dagen og bruger ofte termitboer som udkigsposter.',
        'Serengetis åbne sletter har en af Afrikas sundeste gepardbestande.',
        'I modsætning til andre store kattedyr kan den ikke brøle — den kvidrer og spinder.'
      ],
      parks: ['serengeti', 'ngorongoro', 'tarangire', 'ruaha']
    },
    {
      id: 'masai-giraffe', name: 'Masajiraf', nameEn: 'Masai Giraffe', latin: 'Giraffa tippelskirchi', swahili: 'Twiga', category: 'mammal',
      wiki: 'Masai giraffe',
      status: { level: 'en', label: 'Truet', note: 'krybskytteri og habitattab.' },
      facts: [
        'Tanzanias nationaldyr med takkede, stjerneagtige pletter, der er unikke for underarten.',
        'Verdens højeste landdyr — hanner når op til 5,5 m.',
        'En 45 cm lang tunge stripper blade fra akaciekroner, som andre browsere ikke kan nå.',
        'Kun omkring 35.000 findes vildt, mest i Tanzania og Kenya.'
      ],
      parks: ['serengeti', 'tarangire', 'lake-manyara', 'ruaha', 'ngorongoro', 'nyerere']
    },
    {
      id: 'plains-zebra', name: 'Slettezebra', nameEn: 'Plains Zebra', latin: 'Equus quagga', swahili: 'Pundamilia', category: 'mammal',
      wiki: 'Plains zebra',
      status: { level: 'nt', label: 'Næsten truet', note: 'aftagende i dele af udbredelsesområdet.' },
      facts: [
        'Hver zebras stribemønster er unikt; striberne menes at hjælpe mod stikkende fluer.',
        'Deltager i den store migration i flokke på hundredtusinder sammen med gnuer.',
        'Hingste forsvarer deres harem med høje gøende kald.'
      ],
      parks: ['serengeti', 'ngorongoro', 'tarangire', 'lake-manyara', 'ruaha', 'nyerere']
    },
    {
      id: 'blue-wildebeest', name: 'Blå gnu', nameEn: 'Blue Wildebeest', latin: 'Connochaetes taurinus', swahili: 'Nyumbu', category: 'mammal',
      wiki: 'Blue wildebeest',
      status: { level: 'lc', label: 'Livskraftig', note: 'stabile bestande.' },
      facts: [
        'Op til 1,5 millioner deltager i Serengetis store migration — verdens største landbaserede pattedyrsmigration.',
        'I kælvningssæsonen (feb.–mar.) fødes omkring 8.000 kalve om dagen på kortgrassletter.',
        'Deres græsning åbner vejen for zebraer og gaseller, der følger efter.'
      ],
      parks: ['serengeti', 'ngorongoro']
    },
    {
      id: 'hippopotamus', name: 'Flodhest', nameEn: 'Hippopotamus', latin: 'Hippopotamus amphibius', swahili: 'Kiboko', category: 'mammal',
      wiki: 'Hippopotamus',
      status: { level: 'vu', label: 'Sårbar', note: 'habitattab og tørke.' },
      facts: [
        'Tilbringer op til 16 timer om dagen neddykket for at holde sig kølig under den afrikanske sol.',
        'Trods sin vægt kan den løbe 30 km/t og er blandt Afrikas farligste dyr.',
        'Rufiji-floden i Nyerere og Grumeti i Serengeti har store flokke.'
      ],
      parks: ['nyerere', 'serengeti', 'lake-manyara', 'ruaha']
    },
    {
      id: 'impala', name: 'Impala', nameEn: 'Impala', latin: 'Aepyceros melampus', swahili: 'Swala pala', category: 'mammal',
      wiki: 'Impala',
      status: { level: 'lc', label: 'Livskraftig', note: 'stabile bestande.' },
      facts: [
        'Den mest udbredte antilope på safari — genkendelig på de sorte "M"-striber på bagdelen.',
        'Kan springe 3 m højt og 10 m langt for at undslippe rovdyr.',
        'Hanner er territoriale under brunst og kæmper med dramatiske hornstød.'
      ],
      parks: ['serengeti', 'tarangire', 'lake-manyara', 'ruaha', 'nyerere', 'ngorongoro']
    },
    {
      id: 'thomsons-gazelle', name: 'Thomsons gaselle', nameEn: 'Thomson’s Gazelle', latin: 'Eudorcas thomsonii', swahili: 'Swala Toma', category: 'mammal',
      wiki: "Thomson's gazelle",
      status: { level: 'lc', label: 'Livskraftig', note: 'stabile bestande.' },
      facts: [
        'Kærligt kaldet en "Tommie" — den lille, hurtige gaselle på kortgrassletter.',
        'Flokke tæller hundredtusinder under migrationen.',
        'Udfører stivbenede "pronking"-spring for at signalere kondition over for rovdyr.'
      ],
      parks: ['serengeti', 'ngorongoro', 'tarangire']
    },
    {
      id: 'grants-gazelle', name: 'Grants gaselle', nameEn: 'Grant’s Gazelle', latin: 'Nanger granti', swahili: 'Swala Granti', category: 'mammal',
      wiki: "Grant's gazelle",
      status: { level: 'lc', label: 'Livskraftig', note: 'stabile bestande.' },
      facts: [
        'Større end Thomsons gaselle med ensfarvet bagdel og lange, lyreformede horn.',
        'Kan klare sig længe uden at drikke og får væske fra føden.',
        'Ses ofte stående over Thomsons gaselle-kalve — en misvisende "barnepige"-adfærd.'
      ],
      parks: ['serengeti', 'ngorongoro', 'tarangire', 'ruaha']
    },
    {
      id: 'steenbok', name: 'Steenbok', nameEn: 'Steenbok', latin: 'Raphicerus campestris', category: 'mammal',
      wiki: 'Steenbok',
      status: { level: 'lc', label: 'Livskraftig', note: 'stabile bestande.' },
      facts: [
        'En lille, rødbrun antilope på åbne sletter — ses som regel alene eller parvis.',
        'Fryser fladt mod jorden ved fare og flygter derefter i zigzag-spring.',
        'Navnet stammer fra afrikaans og betyder "stenbuk".'
      ],
      parks: ['serengeti', 'ngorongoro', 'tarangire']
    },
    {
      id: 'spotted-hyena', name: 'Plettet hyæne', nameEn: 'Spotted Hyena', latin: 'Crocuta crocuta', swahili: 'Fisi', category: 'mammal',
      wiki: 'Spotted hyena',
      status: { level: 'lc', label: 'Livskraftig', note: 'stabile bestande.' },
      facts: [
        'En dygtig jæger i egen ret — det meste af føden nedlægges af klanen, ikke stjålet.',
        'Klaner ledes af dominerende hunner og kan tælle over 80 individer.',
        'Dens hylende kald bærer flere kilometer over sletterne om natten.',
        'Ngorongoro-krateret har en af de tætteste klanbestande, der er studeret noget sted.'
      ],
      parks: ['serengeti', 'ngorongoro', 'tarangire', 'ruaha', 'nyerere', 'lake-manyara']
    },
    {
      id: 'african-wild-dog', name: 'Afrikansk vildhund', nameEn: 'African Wild Dog', latin: 'Lycaon pictus', swahili: 'Mbwa mwitu', category: 'mammal',
      wiki: 'African wild dog',
      status: { level: 'en', label: 'Truet', note: 'opsplitning af levesteder og sygdomme.' },
      facts: [
        'Også kaldet den malede hund — hvert individ har et unikt pelsmønster.',
        'Jager samarbejdende med forbløffende succesrate, ofte over 60 %.',
        'Nyerere (Selous) og Ruaha er Tanzanias kerneområder for arten.',
        'Færre end 6.000 findes i hele Afrika.'
      ],
      parks: ['nyerere', 'ruaha', 'serengeti']
    },
    {
      id: 'black-backed-jackal', name: 'Sortrygget sjakal', nameEn: 'Black-backed Jackal', latin: 'Lupulella mesomelas', swahili: 'Mbweha', category: 'mammal',
      wiki: 'Black-backed jackal',
      status: { level: 'lc', label: 'Livskraftig', note: 'stabile bestande.' },
      facts: [
        'En lille, rævelignende hundeart med sølvsadel på ryggen, almindelig på Serengetis kortgrassletter.',
        'Par holder sammen hele livet og forsvarer små territorier i fællesskab.',
        'Følger ofte større rovdyr for at æde rester.'
      ],
      parks: ['serengeti', 'ngorongoro', 'tarangire']
    },
    {
      id: 'warthog', name: 'Vortesvin', nameEn: 'Common Warthog', latin: 'Phacochoerus africanus', swahili: 'Ngiri', category: 'mammal',
      wiki: 'Common warthog',
      status: { level: 'lc', label: 'Livskraftig', note: 'stabile bestande.' },
      facts: [
        'Løber med halen højt hævet — et klassisk safari-syn.',
        'Knæler på fortykkede håndled for at græsse kort græs.',
        'Elsker at vade i mudder for at køle af og undgå parasitter.'
      ],
      parks: ['serengeti', 'ngorongoro', 'tarangire', 'lake-manyara', 'ruaha', 'nyerere']
    },
    {
      id: 'olive-baboon', name: 'Olivenbavian', nameEn: 'Olive Baboon', latin: 'Papio anubis', swahili: 'Nyani', category: 'mammal',
      wiki: 'Olive baboon',
      status: { level: 'lc', label: 'Livskraftig', note: 'stabile bestande.' },
      facts: [
        'Lake Manyaras grundvandsskov har berømte store, tilvænnede flokke.',
        'Meget intelligent og opportunistisk — hold godt fast i dine snacks!',
        'Flokke sover i træer eller på klipper for at være i sikkerhed for leoparder.'
      ],
      parks: ['lake-manyara', 'serengeti', 'ngorongoro', 'tarangire', 'ruaha']
    },
    {
      id: 'vervet-monkey', name: 'Vervetabe', nameEn: 'Vervet Monkey', latin: 'Chlorocebus pygerythrus', swahili: 'Tumbili', category: 'mammal',
      wiki: 'Vervet monkey',
      status: { level: 'lc', label: 'Livskraftig', note: 'stabile bestande.' },
      facts: [
        'Kendes på sit sorte ansigt og hvide pandebånd.',
        'Bruger forskellige alarmkald for forskellige rovdyr — ørne, leoparder og slanger.',
        'Almindelig omkring lodges og picnicsteder, hvor den bliver dristigt tilvænnet.'
      ],
      parks: ['lake-manyara', 'serengeti', 'tarangire', 'ngorongoro']
    },
    {
      id: 'aardvark', name: 'Jordsvin', nameEn: 'Aardvark', latin: 'Orycteropus afer', swahili: 'Mhanga', category: 'mammal',
      wiki: 'Aardvark',
      status: { level: 'lc', label: 'Livskraftig', note: 'men aftagende.' },
      facts: [
        'Et nataktivt, griselignende pattedyr, der næsten udelukkende lever af myrer og termitter.',
        'Navnet betyder "jordgris" på afrikaans.',
        'Kan lukke næsebor og ører under gravning for at holde insekter ude.',
        'Ses sjældent på daglige game drives — kig efter den på natsafarier i Tarangire og Ruaha.'
      ],
      parks: ['tarangire', 'ruaha', 'nyerere', 'serengeti']
    },
    {
      id: 'aardwolf', name: 'Jordulv', nameEn: 'Aardwolf', latin: 'Proteles cristata', swahili: 'Fisi ya Nkole', category: 'mammal',
      wiki: 'Aardwolf',
      status: { level: 'lc', label: 'Livskraftig', note: 'stabile bestande.' },
      facts: [
        'Et medlem af hyænefamilien, der næsten udelukkende æder termitter — op til 300.000 på én nat.',
        'Sky og nataktiv; den rejser manen for at se større ud, når den trues.',
        'I modsætning til andre hyæner har den svage kæber og æder ikke store ådsler.'
      ],
      parks: ['serengeti', 'ngorongoro', 'tarangire']
    },
    {
      id: 'bat-eared-fox', name: 'Storøret ræv', nameEn: 'Bat-eared Fox', latin: 'Otocyon megalotis', swahili: 'Soka', category: 'mammal',
      wiki: 'Bat-eared fox',
      status: { level: 'lc', label: 'Livskraftig', note: 'stabile bestande.' },
      facts: [
        'Enorme ører — op til 13 cm — lokaliserer termitter og biller under jorden.',
        'Næsten udelukkende insektædende, usædvanligt blandt hunde.',
        'Ses ofte parvis på Serengetis sletter i skumringen.'
      ],
      parks: ['serengeti', 'ngorongoro']
    },
    {
      id: 'serval', name: 'Serval', nameEn: 'Serval', latin: 'Leptailurus serval', swahili: 'Mundo', category: 'mammal',
      wiki: 'Serval',
      status: { level: 'lc', label: 'Livskraftig', note: 'stabile bestande.' },
      facts: [
        'En mellemstor kat med store ører og lange ben, bygget til jagt i højt græs.',
        'Kan springe over 2 m lodret for at fange fugle i flugten.',
        'Mest aktiv ved daggry og skumring langs vådområder.'
      ],
      parks: ['serengeti', 'ngorongoro', 'lake-manyara', 'ruaha']
    },
    {
      id: 'common-eland', name: 'Eland', nameEn: 'Common Eland', latin: 'Taurotragus oryx', swahili: 'Pofu', category: 'mammal',
      wiki: 'Common eland',
      status: { level: 'lc', label: 'Livskraftig', note: 'stabile bestande.' },
      facts: [
        'Verdens største antilope — tyre kan veje over 900 kg.',
        'Trods størrelsen kan den springe 2,5 m fra stilstand.',
        'Hanner laver en høj klikkende lyd med benleddene, når de går.'
      ],
      parks: ['serengeti', 'ngorongoro', 'ruaha', 'tarangire']
    },
    {
      id: 'greater-kudu', name: 'Stor kudu', nameEn: 'Greater Kudu', latin: 'Tragelaphus strepsiceros', swahili: 'Tandala', category: 'mammal',
      wiki: 'Greater kudu',
      status: { level: 'lc', label: 'Livskraftig', note: 'stabile bestande.' },
      facts: [
        'En majestætisk skovantilope; tyre bærer enorme spiralhorn op til 1,8 m lange.',
        'Ruaha er berømt for sin enestående kudubestand.',
        'Lodrette hvide striber hjælper med at bryde dens omrids i skovens plettede lys.'
      ],
      parks: ['ruaha', 'nyerere', 'tarangire']
    },
    {
      id: 'waterbuck', name: 'Vandbuk', nameEn: 'Waterbuck', latin: 'Kobus ellipsiprymnus', swahili: 'Kuro', category: 'mammal',
      wiki: 'Waterbuck',
      status: { level: 'lc', label: 'Livskraftig', note: 'stabile bestande.' },
      facts: [
        'Findes altid nær vand — den søger mod vand for at undslippe rovdyr.',
        'Den buskede pels udskiller et olieagtigt, moskusagtigt stof med stærk lugt.',
        'Den hvide ring på bagdelen har givet den tilnavnet "toiletsæde-antilopen".'
      ],
      parks: ['tarangire', 'lake-manyara', 'ruaha', 'nyerere']
    },
    {
      id: 'cokes-hartebeest', name: 'Kongoni', nameEn: 'Coke’s Hartebeest', latin: 'Alcelaphus buselaphus cokii', swahili: 'Kongoni', category: 'mammal',
      wiki: "Coke's hartebeest",
      status: { level: 'lc', label: 'Livskraftig', note: 'stabile bestande.' },
      facts: [
        'En langhovedet antilope på åbne sletter, bygget til udholdenhedsløb.',
        'Vagtdyr skiftes til at holde udkig efter rovdyr, mens andre græsser.',
        'Almindelig på Serengetis sletter og i Nyerere.'
      ],
      parks: ['serengeti', 'tarangire', 'nyerere']
    },
    {
      id: 'topi', name: 'Topi', nameEn: 'Topi', latin: 'Damaliscus lunatus jimsoni', swahili: 'Nyamera', category: 'mammal',
      wiki: 'Topi',
      status: { level: 'lc', label: 'Livskraftig', note: 'stabile bestande.' },
      facts: [
        'En blank, mørk antilope med langt hoved — blandt de hurtigste antiloper over distance.',
        'Hanner spiller på traditionelle samlingspladser og forsvarer små territorier.',
        'Serengetis skovkanter er klassisk topi-terræn.'
      ],
      parks: ['serengeti', 'nyerere']
    },
    {
      id: 'fringe-eared-oryx', name: 'Østafrikansk oryx', nameEn: 'Fringe-eared Oryx', latin: 'Oryx beisa', swahili: 'Choro', category: 'mammal',
      wiki: 'East African oryx',
      status: { level: 'nt', label: 'Næsten truet', note: 'aftagende uden for beskyttede områder.' },
      facts: [
        'En bleg, ligehornet antilope fra det tørre nordlige og centrale Tanzania.',
        'Kan overleve længere tørke ved at hæve kropstemperaturen for at undgå sved.',
        'Ses som regel i små flokke på tørre sletter.'
      ],
      parks: ['serengeti', 'ngorongoro', 'tarangire', 'ruaha']
    },
    {
      id: 'kirks-dikdik', name: 'Kirks dik-dik', nameEn: 'Kirk’s Dik-dik', latin: 'Madoqua kirkii', swahili: 'Digidigi', category: 'mammal',
      wiki: "Kirk's dik-dik",
      status: { level: 'lc', label: 'Livskraftig', note: 'stabile bestande.' },
      facts: [
        'En af de mindste antiloper — voksne vejer kun 4–6 kg.',
        'Opkaldt efter sit alarmkald: en gentagen "dik-dik"-fløjten.',
        'Par holder sammen hele livet og forsvarer små territorier i tør busk.'
      ],
      parks: ['tarangire', 'lake-manyara', 'ruaha', 'nyerere']
    },
    {
      id: 'ground-pangolin', name: 'Skældyr', nameEn: 'Ground Pangolin', latin: 'Smutsia temminckii', swahili: 'Kakenge', category: 'mammal',
      wiki: 'Ground pangolin',
      status: { level: 'en', label: 'Truet', note: 'jaget for sine skæl og sit kød.' },
      facts: [
        'Det eneste pattedyr dækket af store hornskæl — den ruller sig sammen til en kugle ved fare.',
        'Æder myrer og termitter med en tunge, der er længere end kroppen.',
        'Ekstremt sjælden at se; de fleste observationer sker på natsafarier.'
      ],
      parks: ['tarangire', 'ruaha', 'nyerere', 'serengeti']
    },
    {
      id: 'cape-porcupine', name: 'Sydafrikansk pigsvin', nameEn: 'Cape Porcupine', latin: 'Hystrix africaeaustralis', swahili: 'Nungu', category: 'mammal',
      wiki: 'Cape porcupine',
      status: { level: 'lc', label: 'Livskraftig', note: 'stabile bestande.' },
      facts: [
        'Afrikas største gnaver — dens pigge kan overstige 30 cm.',
        'Rasler med halepiggene som advarsel, før den angriber baglæns.',
        'Strengt nataktiv; kig efter opgravinger og pigge på morgenturene.'
      ],
      parks: ['serengeti', 'ngorongoro', 'tarangire', 'lake-manyara', 'ruaha', 'nyerere']
    },
    {
      id: 'brown-greater-galago', name: 'Stor galago', nameEn: 'Brown Greater Galago', latin: 'Otolemur crassicaudatus', swahili: 'Komba', category: 'mammal',
      wiki: 'Brown greater galago',
      status: { level: 'lc', label: 'Livskraftig', note: 'stabile bestande.' },
      facts: [
        'En storøjet, nataktiv primat, også kaldet tykstjertet bushbaby.',
        'Kommunikerer med høje, bærende kald om natten — lyt på aftenturene.',
        'Har specialiserede tandkamme til pelspleje og til at tappe trægummi.'
      ],
      parks: ['lake-manyara', 'tarangire', 'serengeti']
    },
    // ---- Fugle ----
    {
      id: 'common-ostrich', name: 'Struds', nameEn: 'Common Ostrich', latin: 'Struthio camelus', swahili: 'Mbuni', category: 'bird',
      wiki: 'Common ostrich',
      status: { level: 'lc', label: 'Livskraftig', note: 'stabile bestande.' },
      facts: [
        'Verdens største fugl — og den hurtigste på to ben med op til 70 km/t.',
        'Hanner viser sort-hvide fjer under parringsdisplayet.',
        'Dens æg er det største af alle nulevende fugle — ca. 15 cm i diameter.'
      ],
      parks: ['serengeti', 'ngorongoro', 'tarangire', 'ruaha', 'nyerere']
    },
    {
      id: 'grey-crowned-crane', name: 'Kronetrane', nameEn: 'Grey Crowned Crane', latin: 'Balearica regulorum', category: 'bird',
      wiki: 'Grey crowned crane',
      status: { level: 'en', label: 'Truet', note: 'tab af vådområder og fangst til handel.' },
      facts: [
        'En imponerende trane med en gylden krone af stive fjer.',
        'Udfører spektakulære danse — bukken, spring og basken med vingerne.',
        'Ugandas nationalfugl; i Tanzania kig efter den nær vådområder og dæmninger.'
      ],
      parks: ['lake-manyara', 'serengeti', 'tarangire']
    },
    {
      id: 'lilac-breasted-roller', name: 'Lillaroller', nameEn: 'Lilac-breasted Roller', latin: 'Coracias caudatus', swahili: 'Rakia', category: 'bird',
      wiki: 'Lilac-breasted roller',
      status: { level: 'lc', label: 'Livskraftig', note: 'stabile bestande.' },
      facts: [
        'Måske Afrikas mest fotograferede fugl — otte farver i én fugl.',
        'Sidder prominente på døde grene og ledninger og spejder efter insekter.',
        'Kenya og Botswanas nationalfugl; almindelig i alle Tanzanias parker.'
      ],
      parks: ['serengeti', 'ngorongoro', 'tarangire', 'lake-manyara', 'ruaha', 'nyerere']
    },
    {
      id: 'african-fish-eagle', name: 'Afrikansk fiskeørn', nameEn: 'African Fish Eagle', latin: 'Icthyophaga vocifer', swahili: 'Pungu mwezi', category: 'bird',
      wiki: 'African fish eagle',
      status: { level: 'lc', label: 'Livskraftig', note: 'stabile bestande.' },
      facts: [
        'Dens rungende kald regnes for det definitive "Afrikas lyd".',
        'Napper fisk fra vandoverfladen med kraftige kløer.',
        'Ses ofte siddende over Rufiji-floden og Lake Manyara.'
      ],
      parks: ['lake-manyara', 'nyerere', 'serengeti', 'ruaha']
    },
    {
      id: 'greater-flamingo', name: 'Stor flamingo', nameEn: 'Greater Flamingo', latin: 'Phoenicopterus roseus', swahili: 'Fodya', category: 'bird',
      wiki: 'Greater flamingo',
      status: { level: 'lc', label: 'Livskraftig', note: 'stabile bestande.' },
      facts: [
        'Lake Manyaras lave vande kan rumme hundredtusinder af flamingoer.',
        'Den lyserøde farve stammer fra carotenoider i de alger og saltvandsrejer, den æder.',
        'Æder med hovedet nedad og filtrerer vand gennem kamagtige plader i næbbet.'
      ],
      parks: ['lake-manyara', 'ngorongoro', 'serengeti']
    },
    {
      id: 'secretarybird', name: 'Sekretærfugl', nameEn: 'Secretarybird', latin: 'Sagittarius serpentarius', category: 'bird',
      wiki: 'Secretarybird',
      status: { level: 'en', label: 'Truet', note: 'habitattab og forstyrrelse.' },
      facts: [
        'En langbenet rovfugl, der jager slanger til fods over åbent græsland.',
        'Leverer præcise, lammende spark — kraftige nok til at dræbe en slange øjeblikkeligt.',
        'Opkaldt efter de penne-lignende nakkefjer, der minder om gammeldags sekretærers penne.'
      ],
      parks: ['serengeti', 'ngorongoro', 'tarangire']
    },
    {
      id: 'helmeted-guineafowl', name: 'Hjelmet perlehøne', nameEn: 'Helmeted Guineafowl', latin: 'Numida meleagris', swahili: 'Kanga', category: 'bird',
      wiki: 'Helmeted guineafowl',
      status: { level: 'lc', label: 'Livskraftig', note: 'stabile bestande.' },
      facts: [
        'Færdes i larmende, snadrende flokke over savannen.',
        'Dens kald har givet det swahiliske navn "Kanga".',
        'Overnatter i træer om natten, i sikkerhed for rovdyr på jorden.'
      ],
      parks: ['serengeti', 'ngorongoro', 'tarangire', 'lake-manyara', 'ruaha', 'nyerere']
    },
    {
      id: 'martial-eagle', name: 'Kampørn', nameEn: 'Martial Eagle', latin: 'Polemaetus bellicosus', category: 'bird',
      wiki: 'Martial eagle',
      status: { level: 'en', label: 'Truet', note: 'forfølgelse og habitattab.' },
      facts: [
        'Afrikas største ørn — med et vingefang på over 2,5 m.',
        'Kan tage bytte så stort som små antiloper og varaner.',
        'Svæver på termik over åbne sletter; observationer er altid mindeværdige.'
      ],
      parks: ['serengeti', 'ngorongoro', 'ruaha', 'nyerere']
    },
    {
      id: 'southern-ground-hornbill', name: 'Sydlig jordhornfugl', nameEn: 'Southern Ground Hornbill', latin: 'Bucorvus leadbeateri', category: 'bird',
      wiki: 'Southern ground hornbill',
      status: { level: 'vu', label: 'Sårbar', note: 'langsom formering og habitattab.' },
      facts: [
        'En stor fugl på størrelse med en kalkun med levende rød halshud.',
        'Lever i samarbejdende grupper, hvor kun det dominerende par yngler.',
        'Dens dybe bomende kald bærer op til 3 km ved daggry.'
      ],
      parks: ['serengeti', 'tarangire', 'ruaha']
    },
    {
      id: 'fischers-lovebird', name: 'Fischers dværgpapegøje', nameEn: 'Fischer’s Lovebird', latin: 'Agapornis fischeri', category: 'bird',
      wiki: "Fischer's lovebird",
      status: { level: 'nt', label: 'Næsten truet', note: 'fangst til kæledyrshandel.' },
      facts: [
        'En lille, klargrøn papegøje med orange-rødt ansigt.',
        'Endemisk for det nordlige-centrale Tanzania — Tarangire er et oplagt sted.',
        'Rede i træhuller og ses ofte i snadrende flokke nær vand.'
      ],
      parks: ['tarangire', 'serengeti']
    },
    // ---- Krybdyr ----
    {
      id: 'nile-crocodile', name: 'Nilkrokodille', nameEn: 'Nile Crocodile', latin: 'Crocodylus niloticus', swahili: 'Mamba', category: 'reptile',
      wiki: 'Nile crocodile',
      status: { level: 'lc', label: 'Livskraftig', note: 'stabile bestande.' },
      facts: [
        'Afrikas største krokodille — hanner kan overstige 5 m.',
        'En bagholdsrovdyr, der kan vente ubevægelig i timevis ved vandkanten.',
        'Bådsafarier på Rufiji-floden (Nyerere) byder på klassiske observationer.',
        'Kan ikke synke under vand — den skal op til overfladen for at æde.'
      ],
      parks: ['nyerere', 'serengeti', 'ruaha', 'lake-manyara']
    },
    {
      id: 'nile-monitor', name: 'Nilvaran', nameEn: 'Nile Monitor', latin: 'Varanus niloticus', swahili: 'Kinyamvua', category: 'reptile',
      wiki: 'Nile monitor',
      status: { level: 'lc', label: 'Livskraftig', note: 'stabile bestande.' },
      facts: [
        'En af Afrikas største øgler — over 2 m inklusive halen.',
        'En fremragende svømmer og klatrer, ofte set nær floder og dæmninger.',
        'Plyndrer krokodillereder og er en betydelig prædator på æg.'
      ],
      parks: ['lake-manyara', 'serengeti', 'ruaha', 'nyerere']
    },
    {
      id: 'leopard-tortoise', name: 'Leopardskildpadde', nameEn: 'Leopard Tortoise', latin: 'Stigmochelys pardalis', swahili: 'Kobe', category: 'reptile',
      wiki: 'Leopard tortoise',
      status: { level: 'lc', label: 'Livskraftig', note: 'stabile bestande.' },
      facts: [
        'Opkaldt efter det smukke gul-sorte mønster på skjoldet.',
        'Kan blive over 100 år og veje op til 40 kg.',
        'Ses ofte græssende langs vejkanter i Tarangire og Ruaha.'
      ],
      parks: ['tarangire', 'ruaha', 'serengeti']
    },
    {
      id: 'african-rock-python', name: 'Afrikansk klippepyton', nameEn: 'African Rock Python', latin: 'Python sebae', swahili: 'Chatu', category: 'reptile',
      wiki: 'African rock python',
      status: { level: 'ne', label: 'Ikke evalueret', note: 'udbredt; beskyttet under CITES bilag II.' },
      facts: [
        'Afrikas største slange — kan overstige 6 m i længden.',
        'En kvælerslange, der bagholder bytte nær vand og i klippefremspring.',
        'Tarangire er berømt for pytoner, der hviler i baobabgrene.'
      ],
      parks: ['tarangire', 'serengeti', 'ruaha', 'nyerere']
    },
    {
      id: 'flap-necked-chameleon', name: 'Flaphalset kamæleon', nameEn: 'Flap-necked Chameleon', latin: 'Chamaeleo dilepis', swahili: 'Kinyonga', category: 'reptile',
      wiki: 'Flap-necked chameleon',
      status: { level: 'lc', label: 'Livskraftig', note: 'stabile bestande.' },
      facts: [
        'En almindelig kamæleon i savanne og skovkanter.',
        'Dens uafhængigt roterende øjne giver 360° syn til at spotte insekter.',
        'Viser sig med udfladet krop og oppustet hals, når den trues.'
      ],
      parks: ['lake-manyara', 'tarangire', 'serengeti']
    }
  ];

  var CATEGORY_LABELS = { mammal: 'Pattedyr', bird: 'Fugl', reptile: 'Krybdyr' };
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
      var hay = (s.name + ' ' + (s.nameEn || '') + ' ' + s.latin + ' ' + (s.swahili || '')).toLowerCase();
      return hay.indexOf(q) !== -1;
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

  // Observationer med gyldige GPS-koordinater (kan vises på kortet)
  function sightingsWithCoords(state) {
    return (state.sightings || []).filter(function (s) {
      return typeof s.lat === 'number' && typeof s.lng === 'number' &&
        isFinite(s.lat) && isFinite(s.lng) && Math.abs(s.lat) <= 90 && Math.abs(s.lng) <= 180;
    });
  }

  // Rutepunkter [lat, lng] i kronologisk rækkefølge (til rute-linjen på kortet)
  function routePoints(state) {
    return sightingsWithCoords(state)
      .slice()
      .sort(function (a, b) { return a.ts - b.ts; })
      .map(function (s) { return [s.lat, s.lng]; });
  }

  function formatCoord(lat, lng) {
    return Number(lat).toFixed(5) + ', ' + Number(lng).toFixed(5);
  }
  // Dansk 24-timers ur: "09:05", "17:06"
  function formatTime(ts) {
    var d = new Date(ts);
    var h = d.getHours();
    var m = d.getMinutes();
    return (h < 10 ? '0' + h : h) + ':' + (m < 10 ? '0' + m : m);
  }
  // Dansk dato: "18. jan. 2026"
  function formatDate(ts) {
    var months = ['jan.', 'feb.', 'mar.', 'apr.', 'maj', 'jun.', 'jul.', 'aug.', 'sep.', 'okt.', 'nov.', 'dec.'];
    var d = new Date(ts);
    return d.getDate() + '. ' + months[d.getMonth()] + ' ' + d.getFullYear();
  }

  function validateData() {
    var errors = [];
    var ids = {};
    SPECIES.forEach(function (s) {
      if (ids[s.id]) errors.push('duplicate species id: ' + s.id);
      ids[s.id] = true;
      if (!s.name || !s.nameEn || !s.latin || !s.category) errors.push('species missing fields: ' + s.id);
      if (['mammal', 'bird', 'reptile'].indexOf(s.category) === -1) errors.push('bad category: ' + s.id);
      if (!s.wiki) errors.push('species missing wiki title: ' + s.id);
      if (!s.facts || !s.facts.length) errors.push('species missing facts: ' + s.id);
      if (!s.status || !s.status.label) errors.push('species missing status: ' + s.id);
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
    sightingsWithCoords: sightingsWithCoords,
    routePoints: routePoints,
    formatCoord: formatCoord,
    formatTime: formatTime,
    formatDate: formatDate,
    validateData: validateData
  };
});
