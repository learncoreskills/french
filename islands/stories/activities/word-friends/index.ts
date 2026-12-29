import { pickGame } from "../../../../shared/games.js";

import manifest from "./activity.json";
import en from "./strings.en.json";
import fr from "./strings.fr.json";

export default pickGame({
  manifest,
  strings: { en, fr },
  bank: {
    0: [
      "☀️ jour>🌙 nuit>🌧️ pluie>🌳 arbre",
      "🐘 grand>🐭 petit>🦒 long>🐻 gros",
      "🔥 chaud>❄️ froid>💧 mouillé>🌬️ vent",
      "😀 content>😢 triste>😴 fatigué>😮 surpris",
      "⬆️ en haut>⬇️ en bas>➡️ à côté>🔄 autour",
      "🔓 ouvert>🔒 fermé>🚪 porte>🔑 clé",
      "🐇 rapide>🐢 lent>🐕 fort>🐈 doux",
    ],
    1: [
      "grand>petit>gros>haut",
      "chaud>froid>tiède>sec",
      "monter>descendre>grimper>courir",
      "plein>vide>lourd>rond",
      "propre>sale>neuf>beau",
      "ouvrir>fermer>pousser>casser",
      "premier>dernier>deuxième>seul",
    ],
    2: [
      "content (même sens)>joyeux>fâché>fatigué",
      "rapide (contraire)>lent>vif>pressé",
      "dent (même famille)>dentiste>docteur>bouche",
      "beau (même sens)>joli>laid>grand",
      "commencer (contraire)>finir>débuter>partir",
      "maison (même sens)>logis>jardin>porte",
      "lait (même famille)>laiterie>vache>laine",
    ],
  },
});
