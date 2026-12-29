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
      "soleil>sac>lune>table",
      "maman>moto>papa>sac",
      "tomate>tapis>moto>robe",
      "lune>lit>nez>feu",
      "fée>feu>vélo>chat",
      "robe>rat>lit>bol",
      "banane>ballon>tomate>nid",
      "nid>nez>main>dos",
    ],
    1: [
      "vache>vélo>fête>bouche",
      "chat>cheval>sac>jupe",
      "gâteau>gomme>cadeau>jambe",
      "jupe>jardin>chaise>zéro",
      "zéro>zèbre>soupe>jeton",
      "poule>pomme>boule>coq",
      "dame>dé>tête>gare",
      "koala>café>gâteau>tasse",
    ],
    2: [
      "train>trou>tour>rat",
      "bras>brosse>barbe>sable",
      "fleur>flûte>fil>lait",
      "grenouille>gris>gare>riz",
      "clé>cloche>kilo>lac",
      "prune>pré>pur>rue",
      "plage>plume>page>lame",
      "crabe>croix>car>arc",
    ],
  },
});
