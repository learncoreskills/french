import { pickGame } from "../../../../shared/games.js";

import manifest from "./activity.json";
import en from "./strings.en.json";
import fr from "./strings.fr.json";

export default pickGame({
  manifest,
  strings: { en, fr },
  bank: {
    1: [
      "Léo a un chat noir. Qui a un chat ?>Léo>Lila>le chien",
      "Mia joue dans le jardin. Où joue Mia ?>dans le jardin>dans la cuisine>à l'école",
      "Le matin, papa boit du café. Quand boit-il ?>le matin>le soir>la nuit",
      "Lina rit. Elle joue. Qui est « elle » ?>Lina>maman>la balle",
      "Le chien de Paul s'appelle Rex. Comment s'appelle le chien ?>Rex>Paul>Max",
      "Nous allons à la mer en été. Quand partons-nous ?>en été>en hiver>lundi",
      "Sam mange une poire. Que mange Sam ?>une poire>une pomme>un pain",
    ],
    2: [
      "Hier, Zoé est allée au zoo avec son oncle. Elle a vu des girafes. Avec qui Zoé est-elle allée au zoo ?>avec son oncle>avec sa maîtresse>toute seule",
      "Tom cherche ses lunettes. Il les avait sur la tête. Où étaient les lunettes ?>sur sa tête>dans son sac>sous la table",
      "La mamie de Nora habite près de la rivière. Chaque dimanche, Nora lui rend visite. Quand Nora va-t-elle chez sa mamie ?>le dimanche>le lundi>tous les soirs",
      "Max et Jules construisent une cabane. Ils la cachent derrière le grand chêne. Qui sont « ils » ?>Max et Jules>les arbres>les parents",
      "Le hibou dort le jour. La nuit, il part chasser. Quand chasse-t-il ?>la nuit>le matin>à midi",
      "Clara a planté une graine au printemps. En été, la tige est plus haute qu'elle. Quand la tige est-elle haute ?>en été>au printemps>en hiver",
      "Le boulanger donne un croissant à Ali parce qu'il l'a aidé. Pourquoi Ali reçoit-il un croissant ?>il a aidé>il a payé>c'est son anniversaire",
    ],
  },
});
