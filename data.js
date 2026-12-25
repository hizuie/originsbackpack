'use strict';

const EC_TEXT =
  'A number of tokens collected through an EC Season. I can use these on cosmetics within the EC Shop!';

const ITEMS = {
  consumables: [
    {
      id: 'npbag',
      n: 25,
      name: 'Neopoints Bag',
      line: 'Kacheek may want these..',
      italic: true,
      desc: 'Found scattered around public rooms, I could probably carry 150 of these.',
      use: true,
    },
    {
      id: 'ec1',
      n: 2,
      name: 'EC Token',
      line: 'Rewarded for winning',
      italic: true,
      desc: EC_TEXT,
      use: true,
    },
    {
      id: 'ec2',
      n: 2,
      name: 'EC Token - Season 2',
      line: 'Rewarded for winning',
      italic: true,
      desc: EC_TEXT,
      use: true,
    },
    {
      id: 'purple',
      n: 5,
      name: 'Whisker Wink',
      line: 'Transform into a Cat for 5',
      color: '#e085bb',
      desc: 'Side effects may include napping, knocking things over, and ignoring everybody.',
      use: true,
    },
    {
      id: 'brown',
      n: 12,
      name: 'Bark in a Bottle',
      line: 'Transform into a Dog for 5',
      color: '#ee9c50',
      desc: 'May cause sudden zoomies and an irresistible urge to chase sticks.',
      use: true,
    },
    {
      id: 'blue',
      n: 21,
      name: 'Tidecall Tonic',
      line: '+10% Fishing XP for 5 minutes',
      color: '#5c8eea',
      desc: "Smells vaguely of sea salt, adventure, and yesterday's catch.",
      use: true,
    },
    {
      id: 'green',
      n: 44,
      name: 'Bloombrew Tonic',
      line: '+10% Gardening XP for 10 minutes',
      color: '#62bb8e',
      desc: 'Guaranteed to make your plants feel appreciated.',
      use: true,
    },
    {
      id: 'flake',
      n: 31,
      name: 'Pristine Snowflake',
      line: 'Save them for Frostmere',
      color: '#5fb5d2',
      desc: 'A perfect flake that never quite melts. Only the heaviest snow lets one go.',
    },
    {
      id: 'shards',
      n: 938,
      name: 'Snowflake',
      line: 'Save them for Frostmere',
      color: '#5fb5d2',
      desc: 'Caught in a Blizzard Flurry. No two are alike, and every one is cold.',
    },
    {
      id: 'scale',
      n: 1912,
      name: 'Oily Scale',
      line: 'Shed in the Kraken fight',
      desc: 'A slick scale from the Kraken. Trade scales with Captain Brine on the boat at Snouthill Pier.',
    },
    {
      id: 'snowball',
      n: 3,
      name: 'Snowball',
      line: 'Throw at a Habbo',
      color: '#5fb5d2',
      desc: 'Packed tight and ready to fly. Use it, then pick a Habbo in the room.',
      use: true,
    },
  ],
  items: [
    {
      id: 'map',
      n: 21,
      name: 'Three Isles Map Fragment',
      desc: 'One of several fragments scattered throughout the Jubilee of Colour celebrations.',
      use: true,
    },
  ],
};

const KEY_ITEMS = [
  { id: 'journal', name: 'Quest Journal' },
  { id: 'clipboard', name: 'Challenges' },
  { id: 'pedia', name: 'Fishopedia' },
];

const PRICE = 500,
  SLOTS = 24,
  MORE = 6;

const STAMPS = 1000000;

const TOKENS = { fish: 1000000, fruit: 1000000 };

const THEMES = [
  { id: 'leather', name: 'Leather', price: 0 },
  { id: 'canvas', name: 'Canvas', price: 3000 },
  { id: 'fishing', name: 'Fishing', price: 10000, cur: 'fishTokens' },
  { id: 'gardening', name: 'Gardening', price: 10000, cur: 'fruitTokens' },
  { id: 'purple', name: 'Purple', price: 3000 },
  { id: 'origins', name: 'Origins', price: 3000 },
];

const QUEST_CATS = [
  ['progress', 'In progress'],
  ['available', 'Available'],
  ['pinned', 'Pinned'],
  ['completed', 'Completed'],
  ['locked', 'Locked'],
];

const QUESTS = [
  {
    id: 'frostmere',
    name: 'The Rise of Frostmere',
    state: 'completed',
    done: 12,
    go: 'Mayor Hollyberry',
    desc: "Old Frostwick, Frostmere's master ice sculptor, has vanished into the mountain blizzards. Help Mayor Hollyberry find him, gather snow for the castle and bring him home in time to finish it.",
    steps: [
      "Search Frostwick's workshop for a clue.",
      'Catch 150 Snowflakes during blizzards. (150/150)',
      'Bring 25 Snowflakes to Gaffer Barnaby in the Bare Town Square.',
      'Ask Foreman Logsworth at the Lumber Camp about Frostwick.',
      'Ask Ingemar in the SnowStorm Lobby about Frostwick.',
      'Bring 200 Snowflakes to Sculptor Hilda in the Town Square.',
      'Speak to Mayor Hollyberry beside the nearly finished castle.',
      'Placeholder: step 8',
      'Placeholder: step 9',
      'Placeholder: step 10',
      'Placeholder: step 11',
      'Placeholder: step 12',
    ],
  },
];

const TASK = 'task',
  MINI = 'mini';

const D = {};

D.desc = {
  luckyRoll: "Roll Reginald's three dice. A double, triple or straight wins stamps.",
  ziggy: "Spin Ziggy's colorful wheel for stamps. Careful, some slices can cost you!",
  dishes: 'Help the chef: clean three of the nine dishes. Some hide stamps behind them.',
  luggage: "Pick one of Piccolo's three suitcases. With luck, it hides forgotten stamps.",
  barrel: "Watch Glowrissa's shuffle and pick the right barrel to win the stamps.",
  croc: 'Help Petal! Whack the carrot thieves, dodge the cats and earn stamps.',
};

D.hc = [
  {
    id: 'checkin',
    kind: TASK,
    title: 'Check-in!',
    pic: 'pic_checkin',
    state: 'done',
    got: 10,
    desc: "Check in every day! The pool's cool, the lounge is lively - go explore!",
  },
  {
    id: 'swim',
    kind: TASK,
    title: 'Swim at the Pool',
    where: 'Habbo Lido',
    pic: 'pic_swim',
    state: 'claim',
    desc: 'Time for a refreshing dip - jump in and chill out!',
  },
  {
    id: 'fishing',
    kind: TASK,
    title: 'Gone Fishing',
    where: 'Any fishing spot',
    pic: 'pic_fishing',
    state: 'claim',
    desc: "Cast your line and reel 'em in, every fish counts!",
  },
  {
    id: 'ship',
    kind: TASK,
    title: 'Hit a Ship in Battleships',
    where: 'Battleships',
    pic: 'pic_ship',
    state: 'open',
    prog: [2, 5],
    desc: 'Fire away - land your shots and watch those ships burn!',
  },
  {
    id: 'dive',
    kind: TASK,
    title: 'Take a Dive',
    where: 'Habbo Lido',
    pic: 'pic_dive',
    state: 'open',
    prog: [0, 5],
    desc: 'Leap off the Lido Diving board - make waves and impress the crowd!',
  },
  {
    id: 'luckyroll',
    kind: MINI,
    title: 'Lucky Roll',
    where: 'The Dirty Duck Pub',
    host: 'Reginald',
    pic: 'npc_reginald',
    state: 'done',
    got: 12,
    desc: D.desc.luckyRoll,
  },
  {
    id: 'ziggy',
    kind: MINI,
    title: 'Wheel of Ziggy',
    where: 'Main Lobby',
    host: 'Ziggy',
    pic: 'npc_ziggy',
    state: 'open',
    desc: D.desc.ziggy,
  },
  {
    id: 'dishes',
    kind: MINI,
    title: 'Dirty Dishes',
    where: 'Kitchen',
    host: 'Chef',
    pic: 'npc_chef',
    state: 'open',
    desc: D.desc.dishes,
  },
  {
    id: 'luggage',
    kind: MINI,
    title: 'Lost Luggage',
    where: 'Welcome Lounge',
    host: 'Piccolo',
    pic: 'npc_piccolo',
    state: 'open',
    desc: D.desc.luggage,
  },
  {
    id: 'barrel',
    kind: MINI,
    title: 'Barrel Shuffle',
    where: 'The Chromide Club',
    host: 'Glowrissa',
    pic: 'npc_glowrissa',
    state: 'done',
    got: 15,
    desc: D.desc.barrel,
  },
  {
    id: 'croc',
    kind: MINI,
    title: 'Whack the Croc',
    where: 'Picnic Area',
    host: 'Petal',
    pic: 'pic_croc',
    state: 'open',
    desc: D.desc.croc,
  },
];

D.community = {
  intro:
    'Community Challenges are large events that challenge the entire hotel! Participate and reach the targets ' +
    'to earn a huge number of stamps!',
  score: 434,
  rank: 643,
  hotel: 7240,
  goals: [
    {
      title: 'The Patch Planters',
      at: 2500,
      reward: 25,
      when: 'Tuesday',
      desc: 'Seeds down, cans up. Sprouts on the way and compost bins starting to purr.',
    },
    {
      title: 'The Compost Crew',
      at: 5000,
      reward: 50,
      when: 'Thursday',
      desc: "Vines spreading, pumpkins swelling. You're feeding the soil and the patch is feeding you back.",
    },
    {
      title: 'Keepers of the Great Gourd',
      at: 10000,
      reward: 100,
      desc: 'Harvest baskets full, compost humming at dusk. The patch glows and even Thorn gives a nod.',
    },
  ],
};

D.achievements = [
  {
    name: 'Kultakala Chronicles',
    items: [
      {
        pic: 'ach_bronze',
        got: true,
        text: 'Caught a Bronze Kultakala at Infobus Park! Small, shiny, and a little smug.',
      },
      {
        pic: 'ach_silver',
        got: true,
        text: 'Hauled in a Silver Kultakala from Port Hana. Shiny luck never smelled so fishy.',
      },
      {
        pic: 'ach_idol',
        got: false,
        text: "Found the Lost Kultakala Idol in Snouthill Pier! It hums... or maybe that's just you.",
      },
    ],
  },
  {
    name: 'Just One More Game...',
    items: [
      { pic: 'ach_croc', got: true, text: '25 out of 25! Those crocs never stood a chance.' },
      {
        pic: 'ach_plates',
        got: true,
        text: "Found all 3 stamp plates! Dish duty's never been this rewarding.",
      },
      { pic: 'ach_sixes', got: false, text: "Triple sixes! That's either pure luck... or black magic." },
      { pic: 'ach_barrel', got: true, text: 'You picked the right Barrel! Guesswork is a skill after all.' },
    ],
  },
  {
    name: 'Learning the Ropes',
    items: [
      {
        pic: 'ach_fish',
        got: true,
        text:
          "Your first catch! Head down to Infobus Park and see what's biting, rumor says " +
          "there's golden fish out there.",
      },
      {
        pic: 'ach_sprout',
        got: true,
        text:
          "Your first sprout! Visit Ophelia in the Picnic Area, she'll show you how " +
          'green your thumb really is.',
      },
    ],
  },
];

const FISH = [
  ['Guppy', 0, 27, 12],
  ['White Sucker', 27, 42, 21],
  ['Mud Carp', 69, 45, 29],
  ['Golden Orfe', 114, 41, 27],
  ['Rosy Red Minnow', 155, 27, 12],
  ['Pumpkinseed', 182, 29, 19],
  ['Bullhead', 211, 44, 23],
  ['Carp', 255, 51, 26],
  ['Bream', 306, 35, 23],
  ['Yellow Perch', 341, 34, 19],
  ['Sunfish', 375, 29, 19],
  ['Bluegill', 404, 28, 20],
  ['Roach', 432, 33, 21],
  ['Tench', 465, 38, 26],
  ['Golden Shiner', 503, 28, 16],
  ['Chub', 531, 32, 17],
  ['Dace', 563, 28, 16],
  ['Shiner', 591, 28, 16],
  ['Rudd', 619, 34, 22],
  ['Crucian Carp', 653, 38, 31],
  ['Pale Chub', 691, 27, 15],
  ['Loach', 718, 37, 14],
  ['Minnow', 755, 29, 18],
  ['Frog', 784, 31, 29],
  ['Tadpole', 815, 20, 9],
  ['Spotted Eagle Ray', 835, 59, 45],
  ['Blacktip Shark', 894, 59, 31],
  ['King Mackerel', 953, 58, 25],
  ['Barracuda', 1011, 52, 21],
  ['Sockeye Salmon', 1063, 55, 23],
  ['Tilefish', 1118, 51, 24],
  ['Eel', 1169, 48, 15],
  ['Shark', 1217, 59, 32],
  ['Halibut', 1276, 49, 28],
  ['Flounder', 1325, 45, 32],
  ['Amberjack', 1370, 56, 31],
  ['Snapper', 1426, 44, 29],
  ['Marlin', 1470, 59, 30],
  ['Mahi Mahi', 1529, 57, 29],
  ['Swordfish', 1586, 59, 30],
  ['Tuna', 1645, 58, 34],
  ['Salmon', 1703, 54, 18],
  ['Sturgeon', 1757, 57, 23],
  ['Largemouth Bass', 1814, 40, 23],
  ['Silver Bream', 1854, 38, 32],
  ['Rohu', 1892, 39, 22],
  ['Catla', 1931, 38, 21],
  ['Murray Cod', 1969, 56, 30],
  ['Australian Bass', 2025, 37, 22],
  ['Climbing Perch', 2062, 27, 17],
  ['Marbled Goby', 2089, 45, 20],
  ['Redtail Catfish', 2134, 55, 32],
  ['Barbel', 2189, 49, 22],
  ['Common Carp', 2238, 45, 25],
  ['Grass Carp', 2283, 43, 23],
  ['Asian Arowana', 2326, 55, 24],
  ['Pike', 2381, 45, 16],
  ['Mudfish', 2426, 54, 22],
  ['Wels Catfish', 2480, 58, 35],
  ['Zander', 2538, 45, 20],
  ['Snakehead', 2583, 46, 19],
  ['Tilapia', 2629, 33, 24],
  ['Mangrove Snapper', 2662, 43, 29],
  ['Whitefish', 2705, 40, 23],
  ['Chain Pickerel', 2745, 45, 16],
  ['Brook Trout', 2790, 42, 23],
  ['Striped Bass', 2832, 45, 23],
  ['Crappie', 2877, 35, 27],
  ['Warmouth', 2912, 32, 21],
  ['Grouper', 2944, 53, 31],
  ['Ice Zander', 2997, 45, 20],
  ['Ice Tench', 3042, 38, 26],
  ['Ice Sunfish', 3080, 29, 19],
  ['Ice Salmon', 3109, 54, 18],
  ['Ice Redtailed', 3163, 55, 32],
  ['Ice Pale Chub', 3218, 27, 15],
  ['Ice Mahi Mahi', 3245, 57, 29],
  ['Ice Mackerel', 3302, 58, 25],
  ['Ice Blacktip Shark', 3360, 59, 31],
  ['Ice Arowana', 3419, 55, 24],
];
