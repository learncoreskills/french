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
      "Tom a un chien. Le chien mange un os. Qui mange un os ?>le chien>Tom>le chat",
      "Lila va à la plage. Elle fait un château. Où va Lila ?>à la plage>à l'école>au lit",
      "Papa fait un gâteau. Le gâteau est au chocolat. Qui cuisine ?>papa>maman>le bébé",
      "Le lapin a faim. Il trouve une carotte. Que trouve le lapin ?>une carotte>une pomme>un os",
      "Il neige. Zoé met son manteau. Que met Zoé ?>son manteau>son maillot>ses sandales",
      "L'oiseau fait son nid dans l'arbre. Où est le nid ?>dans l'arbre>dans l'eau>sous le lit",
      "Max a un ballon rouge. Le ballon s'envole. Quelle couleur est le ballon ?>rouge>bleu>vert",
    ],
    1: [
      "Emma cherche son chat. Elle regarde sous le lit. Le chat dort dans le panier. Où est le chat ?>dans le panier>sous le lit>dans le jardin",
      "Hugo et Jade jouent au ballon. Jade marque un but. Qui marque ?>Jade>Hugo>le chien",
      "Le matin, Noé boit un chocolat puis il part à l'école. Que fait Noé en premier ?>il boit>il part>il dort",
      "Lucie plante une graine. Elle l'arrose. Une fleur pousse. Que fait Lucie après avoir planté ?>elle arrose>elle cueille>elle mange",
      "Le facteur apporte une lettre à Mamie. Qui reçoit la lettre ?>Mamie>le facteur>Papi",
      "Il fait nuit. Paul allume sa lampe pour lire. Pourquoi allume-t-il la lampe ?>pour lire>pour manger>pour sortir",
      "La tortue et le lièvre font la course. La tortue arrive la première. Qui gagne ?>la tortue>le lièvre>personne",
    ],
    2: [
      "Sara voulait aller au parc, mais il pleuvait. Alors elle a fait un dessin. Pourquoi reste-t-elle à la maison ?>il pleuvait>elle dormait>le parc était fermé",
      "Le chien a enterré son os. Le soir, il l'a oublié. Le lendemain, il creuse partout. Que cherche-t-il ?>son os>sa balle>sa niche",
      "Milo a cassé le vase en jouant. Il a dit la vérité à sa mère. Qu'a fait Milo ensuite ?>il a avoué>il s'est caché>il a accusé le chat",
      "La boulangère se lève très tôt pour que le pain soit prêt. Pourquoi se lève-t-elle tôt ?>pour faire le pain>pour aller nager>pour voir le film",
      "Léa a prêté son crayon à Tim, car le sien était cassé. À qui était le crayon cassé ?>à Tim>à Léa>à la maîtresse",
      "L'écureuil cache des noisettes avant l'hiver. Il les mangera quand il fera froid. Quand les mangera-t-il ?>en hiver>en été>au printemps",
      "Au marché, Papi achète des poires et des prunes, mais pas de pommes. Qu'est-ce que Papi n'achète pas ?>des pommes>des poires>des prunes",
    ],
  },
});
