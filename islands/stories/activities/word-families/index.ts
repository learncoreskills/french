import { pickGame } from "../../../../shared/games.js";

import manifest from "./activity.json";
import en from "./strings.en.json";
import fr from "./strings.fr.json";

export default pickGame({
  manifest,
  strings: { en, fr },
  bank: {
    0: [
      "🍎 🍌 (fruits)>🍐>🥕>👟",
      "👕 👖 (vêtements)>🧦>🍞>🪑",
      "🐶 🐱 (animaux)>🐰>🚗>🌳",
      "🚗 🚲 (transports)>🚂>🏠>🐟",
      "🥕 🥦 (légumes)>🧅>🍓>🧢",
      "🪑 🛏️ (meubles)>🛋️>🍴>🐭",
      "⚽ 🪁 (jouets)>🧸>🥄>🍋",
    ],
    1: [
      "pomme, poire, …>banane>chaise>chien",
      "chat, chien, …>lapin>table>bus",
      "rouge, bleu, …>vert>rond>grand",
      "lundi, mardi, …>jeudi>juin>hiver",
      "main, pied, …>nez>pull>lit",
      "table, chaise, …>lit>lait>loup",
      "train, bus, …>avion>maison>lion",
    ],
    2: [
      "dent, …>dentiste>danse>dedans",
      "lait, …>laitier>laitue>laine",
      "fleur, …>fleuriste>fleuve>flèche",
      "jardin, …>jardinier>jambon>jaune",
      "boulanger, …>boulangerie>boule>bouleau",
      "chant, …>chanteur>chance>champ",
      "glace, …>glaçon>glissade>gland",
    ],
  },
});
