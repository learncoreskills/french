import { pickGame } from "../../../../shared/games.js";

import manifest from "./activity.json";
import en from "./strings.en.json";
import fr from "./strings.fr.json";

export default pickGame({
  manifest,
  strings: { en, fr },
  bank: {
    1: [
      "___ pomme>une>un>des",
      "___ ballon>un>une>des",
      "___ chats (plusieurs)>des>un>une",
      "___ lune>la>le>les",
      "___ soleil>le>la>les",
      "une fleur, des ___>fleurs>fleur>fleure",
      "un chien, des ___>chiens>chien>chienne",
      "___ école>l'>le>la",
    ],
    2: [
      "Il ___ au ballon.>joue>jouent>joues",
      "Ils ___ au ballon.>jouent>joue>joues",
      "Tu ___ une chanson.>chantes>chante>chantent",
      "Nous ___ à l'école.>allons>allez>vont",
      "Les oiseaux ___.>volent>vole>voles",
      "La fille ___ un dessin.>fait>font>fais",
      "Vous ___ très vite.>courez>courons>courent",
      "Mes amis ___ gentils.>sont>est>es",
    ],
  },
});
