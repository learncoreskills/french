import { pickGame } from "../../../../shared/games.js";

import manifest from "./activity.json";
import en from "./strings.en.json";
import fr from "./strings.fr.json";

export default pickGame({
  manifest,
  strings: { en, fr },
  bank: {
    0: [
      "papa>👨>👶>👵",
      "maman>👩>👧>👴",
      "bébé>👶>👨>🧒",
      "chat>🐱>🐶>🐭",
      "vélo>🚲>🚗>✈️",
      "lune>🌙>☀️>⭐",
      "moto>🏍️>🚲>🚂",
    ],
    1: [
      "salade>🥗>🍲>🍰",
      "tomate>🍅>🍎>🥕",
      "cerise>🍒>🍓>🍎",
      "robe>👗>👕>👖",
      "canapé>🛋️>🛏️>🪑",
      "ananas>🍍>🍌>🥝",
      "sapin>🎄>🌳>🌵",
      "lapin>🐰>🐭>🐱",
    ],
    2: [
      "loup>🐺>🦊>🐶",
      "temps>⏰>📅>🌡️",
      "souris>🐭>🐹>🐰",
      "doigt>👆>🦶>👂",
      "renard>🦊>🐺>🦝",
      "fraises>🍓>🍒>🍎",
      "poids>⚖️>📏>⏱️",
      "croix>✖️>⭕>🔺",
    ],
  },
});
