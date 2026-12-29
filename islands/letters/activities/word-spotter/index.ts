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
      "papa>papa>pipa>baba",
      "maman>maman>manan>namam",
      "moto>moto>noto>mato",
      "lune>lune>nule>lume",
      "vélo>vélo>véla>bélo",
      "chat>chat>char>chut",
      "ami>ami>ani>mai",
    ],
    1: [
      "dans>dans>bans>sans",
      "avec>avec>avce>evac",
      "est>est>ets>et",
      "pour>pour>puor>jour",
      "elle>elle>ellle>ille",
      "sur>sur>sir>rus",
      "chez>chez>zech>nez",
    ],
    2: [
      "beaucoup>beaucoup>baucoup>beaucou",
      "toujours>toujours>toujour>toujoure",
      "maintenant>maintenant>maintenan>mintenant",
      "aujourd'hui>aujourd'hui>aujourdhui>ojourd'hui",
      "pourquoi>pourquoi>pourqoi>pourcoi",
      "comment>comment>coment>commant",
      "longtemps>longtemps>longtem>lontemps",
    ],
  },
});
