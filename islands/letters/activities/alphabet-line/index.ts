import { orderGame } from "../../../../shared/games.js";

import manifest from "./activity.json";
import en from "./strings.en.json";
import fr from "./strings.fr.json";

export default orderGame({
  manifest,
  strings: { en, fr },
  bank: {
    0: [
      "🔤>A|B|C",
      "🔤>D|E|F",
      "🔤>G|H|I",
      "🔤>J|K|L",
      "🔤>M|N|O",
      "🔤>P|Q|R",
      "🔤>S|T|U",
    ],
    1: [
      "🚂>b|d|f|h",
      "🚂>a|e|i|o",
      "🚂>c|g|k|p",
      "🚂>j|m|q|t",
      "🚂>l|n|r|v",
      "🚂>e|h|m|s",
      "🚂>p|t|w|z",
    ],
    2: [
      "📚>ami|bol|café",
      "📚>arbre|chat|dé",
      "📚>feu|lune|nid",
      "📚>robe|sac|vélo",
      "📚>banc|bébé|bus",
      "📚>pain|pied|porte",
      "📚>cadeau|ciel|col",
    ],
  },
});
