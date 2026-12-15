// The gallery catalogue: each painting's painter and its possible lies.
// A level deals a seeded handful of its nine lies; the rest stay true, so
// replaying a painting never deals quite the same hand twice.

import { harborDifferences, paintHarbor } from './harbor.js';
import { bakeryDifferences, paintBakery } from './bakery.js';
import { gardenDifferences, paintGarden } from './garden.js';
import { marketDifferences, paintMarket } from './market.js';
import { reefDifferences, paintReef } from './reef.js';
import { cabinDifferences, paintCabin } from './cabin.js';

export const PAINTINGS = {
  harbor: { paint: paintHarbor, differences: harborDifferences },
  bakery: { paint: paintBakery, differences: bakeryDifferences },
  garden: { paint: paintGarden, differences: gardenDifferences },
  market: { paint: paintMarket, differences: marketDifferences },
  reef: { paint: paintReef, differences: reefDifferences },
  cabin: { paint: paintCabin, differences: cabinDifferences },
};

export function paintingFor(levelId) {
  return PAINTINGS[levelId];
}
