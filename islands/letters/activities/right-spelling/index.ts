import { pickGame } from "../../../../shared/games.js";

import manifest from "./activity.json";
import en from "./strings.en.json";
import fr from "./strings.fr.json";

export default pickGame({
  manifest,
  strings: { en, fr },
  bank: {
    1: [
      "🚲>vélo>vélau>vèlo",
      "🍅>tomate>tomat>tomatte",
      "🌙>lune>lunne>lunu",
      "🐱>chat>cha>shat",
      "🏠>maison>mézon>maisson",
      "🍞>pain>pin>pein",
      "🐑>mouton>mouttoun>moutton",
    ],
    2: [
      "☀️>soleil>solail>soleille",
      "🦵>jambe>janbe>jamb",
      "📅>été>ete>étée",
      "⛄>toujours>toujour>tout jours",
      "🌧️>parapluie>parapluit>parrapluie",
      "🥁>tambour>tanbour>tambourt",
      "🚪>fenêtre>fenètre>fenetre",
      "👩‍🏫>beaucoup>beaucou>bocoup",
    ],
  },
});
