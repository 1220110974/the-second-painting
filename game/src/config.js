// The Second Painting — the six paintings, their clocks and the scoring.
//
// Every painting is drawn twice from the same painter: once true, once with
// a handful of quiet lies. A level names how many lies, how long the gallery
// clock allows, and how tight a click must be to count as a find.

export const VIEW = { w: 1280, h: 720 };
export const PANEL = { w: 560, h: 500, y: 118, leftX: 36, rightX: 684 };

export const LEVELS = [
  {
    id: 'harbor',
    title: 'Harbor at First Light',
    room: 'Room I · Seascapes',
    painter: 'E. Marlow, 1911',
    differences: 6,
    seconds: 150,
    hitRadius: 34,
    blurb: 'Gulls, bunting and a lighthouse that cannot keep its story straight.',
  },
  {
    id: 'bakery',
    title: "Mabel's Bakery, Tuesday",
    room: 'Room II · Interiors',
    painter: 'R. Okafor, 1934',
    differences: 7,
    seconds: 150,
    hitRadius: 32,
    blurb: 'The clock, the cat and the cherry all disagree with yesterday.',
  },
  {
    id: 'garden',
    title: 'The Observatory Garden',
    room: 'Room III · Night Pieces',
    painter: 'I. Voss, 1927',
    differences: 7,
    seconds: 140,
    hitRadius: 30,
    blurb: 'Fireflies move. So, apparently, does the owl.',
  },
  {
    id: 'market',
    title: 'Festival Market, Noon',
    room: 'Room IV · Crowds',
    painter: 'T. Alvarez, 1948',
    differences: 8,
    seconds: 140,
    hitRadius: 29,
    blurb: 'Balloons, awnings and one sign that spells trouble.',
  },
  {
    id: 'reef',
    title: 'The Glass Reef',
    room: 'Room V · Under Water',
    painter: 'N. Chen, 1956',
    differences: 8,
    seconds: 130,
    hitRadius: 27,
    blurb: 'A turtle, a treasure chest and a school that lost a member.',
  },
  {
    id: 'cabin',
    title: 'Cabin Under the Aurora',
    room: 'Room VI · Winter',
    painter: 'S. Lindqvist, 1962',
    differences: 9,
    seconds: 130,
    hitRadius: 26,
    blurb: 'Snow, smoke and a snowman with a secret.',
  },
];

export const SCORING = {
  findBase: 100,
  comboStep: 25,        // each chained find inside the combo window adds this
  comboWindowMs: 6000,  // find again this fast to keep the chain alive
  wrongPenaltySeconds: 5,
  wrongPenaltyScore: 40,
  hintCostScore: 60,
  hintsPerLevel: 3,
  timeBonusPerSecond: 4,
  noMistakeBonus: 250,
  noHintBonus: 150,
};

// Stars for a finished painting: time left and care taken both count.
export function starsFor({ secondsLeft, mistakes, hintsUsed }) {
  let stars = 1;
  if (secondsLeft >= 25) stars += 1;
  if (mistakes === 0 && hintsUsed === 0) stars += 1;
  else if (mistakes <= 1 && secondsLeft >= 55) stars += 1;
  return Math.min(3, stars);
}

export function formatClock(totalSeconds) {
  const s = Math.max(0, Math.ceil(totalSeconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}
