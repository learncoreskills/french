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
      "Le chat est sous la table.>🐱 sous la table>🐱 sur la table>🐶 sous la table",
      "Le chien dort.>🐶💤>🐱💤>🐶🍖",
      "La pomme est rouge.>🍎>🍏>🍌",
      "Il pleut.>🌧️>☀️>❄️",
      "La fille lit un livre.>👧📖>👦📖>👧⚽",
      "Le bébé boit du lait.>👶🍼>👶🧸>👧🍼",
      "Le ballon est bleu.>🔵>🔴>🟢",
      "Le poisson nage.>🐟🌊>🐦☁️>🐟🍽️",
    ],
    1: [
      "Touche le rond puis le carré.>🔵 puis 🟦>🟦 puis 🔵>🔵 puis 🔺",
      "Prends le livre et mets-le sur la chaise.>📖 sur la 🪑>📖 sous la 🪑>✏️ sur la 🪑",
      "Montre la lune et ensuite le soleil.>🌙 puis ☀️>☀️ puis 🌙>⭐ puis ☀️",
      "Lave tes mains avant de manger.>🧼 puis 🍽️>🍽️ puis 🧼>🧼 puis 🛏️",
      "Dessine trois fleurs jaunes.>🌼🌼🌼>🌼🌼>🌹🌹🌹",
      "Range les crayons dans la boîte.>✏️ dans 📦>✏️ sous 📦>📏 dans 📦",
      "Ouvre la porte puis allume la lumière.>🚪 puis 💡>💡 puis 🚪>🚪 puis 📺",
      "Mets ton bonnet et tes gants.>🧢 et 🧤>🧢 et 🧦>👓 et 🧤",
    ],
    2: [
      "Avant de sortir, Léo met ses bottes parce qu'il pleut.>🌧️👢>☀️🩴>❄️🛷",
      "La petite souris se cache derrière le fromage.>🐭 derrière 🧀>🐭 devant 🧀>🐱 derrière 🧀",
      "Mamie arrose les fleurs pendant que papi lit.>👵🚿 et 👴📰>👵📰 et 👴🚿>👵🍳 et 👴📰",
      "Il n'y a plus de pommes dans le panier.>🧺 vide>🧺 plein de 🍎>🧺 plein de 🍐",
      "Le renard attend que la nuit tombe.>🦊🌙>🦊☀️>🐺🌙",
      "Sami a perdu son doudou au parc.>🧸 au 🌳>🧸 à la 🏠>⚽ au 🌳",
      "Nina mange sa soupe après son bain.>🛁 puis 🥣>🥣 puis 🛁>🛁 puis 🛏️",
      "Le plus grand des trois ours porte un chapeau.>🐻 grand 🎩>🐻 petit 🎩>🐻 grand 🧣",
    ],
  },
});
