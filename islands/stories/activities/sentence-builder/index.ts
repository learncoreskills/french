import { orderGame } from "../../../../shared/games.js";

import manifest from "./activity.json";
import en from "./strings.en.json";
import fr from "./strings.fr.json";

export default orderGame({
  manifest,
  strings: { en, fr },
  bank: {
    1: [
      "🐶🏃>Le|chien|court.",
      "🐱💤>Le|chat|dort.",
      "👧📖>Lina|lit|un|livre.",
      "👦⚽>Tom|joue|au|ballon.",
      "🐟🌊>Le|poisson|nage.",
      "🌞✨>Le|soleil|brille.",
      "👶🍼>Le|bébé|boit|du|lait.",
    ],
    2: [
      "🐦🌳>Les|oiseaux|chantent|dans|l'arbre.",
      "👵🌷>Mamie|arrose|ses|belles|fleurs.",
      "🐭🧀>La|petite|souris|mange|le|fromage.",
      "🚲🏫>Je|vais|à|l'école|à|vélo.",
      "❄️⛄>Nous|faisons|un|bonhomme|de|neige.",
      "🌧️☂️>Il|pleut|donc|je|prends|mon|parapluie.",
      "🦊🌙>Le|renard|sort|quand|la|nuit|tombe.",
    ],
  },
});
