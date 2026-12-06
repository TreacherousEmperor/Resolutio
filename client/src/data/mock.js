// Ukázková data podle návrhu ve Figmě. Nahradí je skutečná data z Riot API
// v dalších fázích projektu (match-v5, league-v4, champion-mastery-v4).

export const REGIONS = ['EUW', 'EUNE', 'NA', 'KR', 'BR', 'JP', 'LAN', 'LAS', 'OCE', 'TR', 'RU', 'ME', 'SG', 'TW', 'VN']

export const COLORS = {
  red: '#E0745A',
  sage: '#7FB89A',
  sand: '#F1C27D',
  blue: '#6C8CF5',
  violet: '#C77DFF',
  teal: '#4FD1B5',
  gold: '#F2B824',
  pink: '#E86FAE',
  azure: '#79A8FF',
  green: '#3FCF8E',
  rust: '#E0745A',
  crimson: '#D9534F',
}

const players = [
  ['Kaori', 'EUW1', 'red', 1612, 412, 318],
  ['Spear Shot', '0001', 'sage', 1575, 391, 305],
  ['Annie IRL', 'EUW', 'sand', 1538, 370, 292],
  ['Mrozku', 'EUW', 'blue', 1501, 349, 279],
  ['Abbedagge', 'EUW', 'violet', 1464, 328, 266],
  ['Nisqy', 'EUW', 'teal', 1427, 307, 253],
  ['Rekkles', 'EUW', 'gold', 1390, 286, 240],
  ['Upset', 'EUW', 'pink', 1353, 265, 227],
  ['Hans Sama', 'EUW', 'azure', 1316, 244, 214],
  ['Caps Fan', 'EUW', 'sage', 1279, 223, 201],
]

const extraNames = ['Inspired', 'Jankos', 'Razork', 'Humanoid', 'Hylissang', 'Elyoya', 'Larssen', 'Comp', 'Trymbi', 'Myrwn',
  'Odoamne', 'Zwyroo', 'Bwipo', 'Wunder', 'Perkz', 'Mikyx', 'Selfmade', 'Carzzy', 'Vetheo', 'Targamas']
const colorKeys = Object.keys(COLORS)

export const LEADERBOARD = [
  ...players,
  ...extraNames.map((name, i) => [name, 'EUW', colorKeys[i % colorKeys.length], 1242 - i * 31, 210 - i * 4, 192 - i * 3]),
].map(([name, tag, color, lp, wins, losses], i) => ({
  rank: i + 1,
  name,
  tag,
  color: COLORS[color],
  tier: 'Challenger',
  lp,
  wins,
  losses,
  winRate: Math.round((wins / (wins + losses)) * 100),
  mostPlayed: [['A', COLORS.violet], ['C', COLORS.blue], ['J', COLORS.green]].map(([l, c], j) => [l, j === i % 3 ? COLORS.sand : c]),
}))

export const ROTATION = [
  ['Ahri', 'violet'], ['Jinx', 'blue'], ['Thresh', 'green'], ['Garen', 'sand'], ['Lux', 'gold'],
  ['Yasuo', 'azure'], ['Ezreal', 'gold'], ['Leona', 'rust'], ['Darius', 'crimson'], ['Vi', 'pink'],
].map(([name, color]) => ({ name, color: COLORS[color] }))

export const PATCH_NOTES = {
  version: '26.23',
  source: 'RIOT',
  ago: '2 days ago',
  title: 'League of Legends Patch 26.23 Notes',
  summary: 'Balance changes, item updates and new skins for the season finale.',
  url: 'https://www.leagueoflegends.com/en-us/news/tags/patch-notes/',
}

export const DEMO_PROFILE = {
  gameName: 'Kaori',
  tagLine: 'EUW1',
  region: 'EUW',
  level: 412,
  updated: '2 minutes ago',
  ranked: [
    { queue: 'Ranked Solo/Duo', tier: 'Challenger', lp: 1612, wins: 412, losses: 318, emblem: 'linear-gradient(135deg,#F2B824,#1c1c24)' },
    { queue: 'Ranked Flex', tier: 'Diamond II', lp: 64, wins: 48, losses: 39, emblem: 'linear-gradient(135deg,#4FD1B5,#2a3d5a)' },
  ],
  champions: [
    { name: 'Ahri', color: COLORS.violet, level: 42, points: 512880 },
    { name: 'Syndra', color: '#8B5CF6', level: 31, points: 384120 },
    { name: 'Orianna', color: COLORS.azure, level: 27, points: 301455 },
    { name: 'Viktor', color: COLORS.gold, level: 19, points: 198002 },
  ],
  matches: [
    { win: true, queue: 'Ranked Solo', ago: '2h ago', duration: '31:12', champion: 'Ahri', color: COLORS.violet, k: 8, d: 2, a: 11, cs: 247 },
    { win: true, queue: 'Ranked Solo', ago: '3h ago', duration: '27:40', champion: 'Syndra', color: '#8B5CF6', k: 11, d: 4, a: 6, cs: 231 },
    { win: false, queue: 'Ranked Solo', ago: '5h ago', duration: '34:05', champion: 'Orianna', color: COLORS.azure, k: 3, d: 5, a: 9, cs: 289 },
    { win: true, queue: 'Ranked Flex', ago: '1d ago', duration: '24:51', champion: 'Ahri', color: COLORS.violet, k: 12, d: 1, a: 7, cs: 198 },
    { win: false, queue: 'Ranked Solo', ago: '1d ago', duration: '29:33', champion: 'Viktor', color: COLORS.gold, k: 5, d: 6, a: 4, cs: 254 },
    { win: false, queue: 'ARAM', ago: '2d ago', duration: '18:20', champion: 'Lux', color: COLORS.gold, k: 9, d: 8, a: 21, cs: 41 },
  ],
}

export const ITEM_COLORS = ['#3B2F6B', '#2F4A8F', '#8A5A2B', '#2F6B55', '#6B3646']
