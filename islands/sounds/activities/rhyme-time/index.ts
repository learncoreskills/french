import { listenGame } from "../../../../shared/games.js";

import manifest from "./activity.json";
import en from "./strings.en.json";
import fr from "./strings.fr.json";

export default listenGame({
  manifest,
  strings: { en, fr },
  lang: "fr",
  bank: {
    0: [
      "bateau>gâteau>lapin>fleur",
      "lapin>sapin>bateau>nez",
      "souris>tapis>ballon>lune",
      "ballon>mouton>souris>robe",
      "fleur>sœur>chat>pain",
      "chat>rat>chien>main",
      "pain>main>pied>sac",
      "lune>prune>sol>lit",
    ],
    1: [
      "maison>saison>jardin>porte",
      "château>manteau>chaise>canard",
      "poisson>chanson>poireau>table",
      "chemise>cerise>chemin>carotte",
      "renard>canard>renne>poule",
      "cartable>table>carton>livre",
      "bouteille>abeille>bouton>verre",
      "oiseau>roseau>oignon>nid",
    ],
  },
});
