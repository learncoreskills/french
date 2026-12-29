import { pickGame } from "../../../../shared/games.js";

import manifest from "./activity.json";
import en from "./strings.en.json";
import fr from "./strings.fr.json";

export default pickGame({
  manifest,
  strings: { en, fr },
  bank: {
    1: [
      "Le bébé dort.>👶💤>👶🍼>👴💤",
      "Le chat boit.>🐱🥛>🐱💤>🐶🥛",
      "La fille saute.>👧🤸>👧📖>👦🤸",
      "Il neige.>🌨️>🌧️>☀️",
      "Papa cuisine.>👨🍳>👨📰>👩🍳",
      "Le chien a un os.>🐶🦴>🐱🦴>🐶⚽",
      "La lune brille.>🌙✨>☀️✨>⭐🌧️",
    ],
    2: [
      "Le garçon lit dans son lit.>👦📖🛏️>👦📖🌳>👧📖🛏️",
      "La souris grignote un gros fromage.>🐭🧀>🐱🧀>🐭🍎",
      "Maman arrose les fleurs du jardin.>👩🚿🌷>👩🚿🚗>👨🚿🌷",
      "Le petit ours cherche du miel.>🐻🍯>🐻🐟>🐝🍯",
      "Les enfants jouent sous la pluie.>🧒🧒🌧️>🧒🧒☀️>🧒🧒❄️",
      "La grenouille saute dans la mare.>🐸💦>🐸🌵>🐢💦",
      "Le pompier monte à l'échelle.>👨‍🚒🪜>👮🪜>👨‍🚒🚲",
    ],
  },
});
