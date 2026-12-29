import { pickGame } from "../../../../shared/games.js";

import manifest from "./activity.json";
import en from "./strings.en.json";
import fr from "./strings.fr.json";

export default pickGame({
  manifest,
  strings: { en, fr },
  bank: {
    0: [
      "🌙 _une>l>m>p",
      "🏍️ _oto>m>n>b",
      "🐀 _at>r>l>s",
      "👃 _ez>n>m>v",
      "🔥 _eu>f>v>t",
      "🎒 _ac>s>ch>z",
      "🛏️ _it>l>t>d",
      "🎲 _é>d>b>p",
    ],
    1: [
      "🐔 p_le (ou)>ou>on>oi",
      "🐟 p_sson>oi>ou>au",
      "🐑 m_ton>ou>oi>an",
      "🚪 p_rte>o>a>u",
      "🌙 l_ne>u>ou>i",
      "🐱 _at>ch>s>j",
      "🍞 p_>ain>an>on",
      "🎈 ball_>on>an>in",
    ],
    2: [
      "🚉 _are>g>j>gu",
      "🦒 _irafe>g>gu>q",
      "🎸 _itare>gu>g>j",
      "🧢 cas_ette>qu>c>k",
      "🍋 ci_on>tr>t>s",
      "🐝 ab_lle>ei>ai>é",
      "🌻 tourn_ol>es>é>e",
      "🐸 gren_lle>oui>ou>ui",
    ],
  },
});
