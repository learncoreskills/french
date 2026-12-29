import { orderGame } from "../../../../shared/games.js";

import manifest from "./activity.json";
import en from "./strings.en.json";
import fr from "./strings.fr.json";

export default orderGame({
  manifest,
  strings: { en, fr },
  bank: {
    1: [
      "🚲>v|é|l|o",
      "🏍️>m|o|t|o",
      "🌙>l|u|n|e",
      "🛏️>l|i|t",
      "🐀>r|a|t",
      "🎒>s|a|c",
      "👗>r|o|b|e",
      "🏝️>î|l|e",
    ],
    2: [
      "🏠>m|a|i|s|o|n",
      "🐰>l|a|p|i|n",
      "🐟>p|o|i|s|s|o|n",
      "🌸>f|l|e|u|r",
      "🍞>p|a|i|n",
      "🐔>p|o|u|l|e",
      "🐦>o|i|s|e|a|u",
      "☀️>s|o|l|e|i|l",
    ],
  },
});
