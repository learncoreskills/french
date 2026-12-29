import { pickGame } from "../../../../shared/games.js";

import manifest from "./activity.json";
import en from "./strings.en.json";
import fr from "./strings.fr.json";

export default pickGame({
  manifest,
  strings: { en, fr },
  bank: {
    0: [
      "🐱 chat>1>2>3",
      "🦋 papillon>3>2>4",
      "🚲 vélo>2>1>3",
      "🍌 banane>2>3>1",
      "🐘 éléphant>3>2>4",
      "🏠 maison>2>1>3",
      "🌞 soleil>2>3>1",
      "🍫 chocolat>3>2>4",
    ],
    1: [
      "🚁 hélicoptère>4>3>5",
      "🐊 crocodile>3>4>2",
      "🚜 tracteur>2>3>1",
      "🦏 rhinocéros>4>3>5",
      "🍓 fraise>1>2>3",
      "🎒 cartable>2>3>4",
      "🌈 arc-en-ciel>3>2>4",
      "📺 télévision>4>3>2",
    ],
  },
});
