import { pickGame } from "../../../../shared/games.js";

import manifest from "./activity.json";
import en from "./strings.en.json";
import fr from "./strings.fr.json";

export default pickGame({
  manifest,
  strings: { en, fr },
  bank: {
    0: [
      "A>a>e>o",
      "B>b>d>p",
      "D>d>b>q",
      "E>e>a>c",
      "G>g>q>j",
      "M>m>n>w",
      "R>r>n>v",
      "T>t>f>l",
    ],
    1: [
      "a>𝒶>ℯ>ℴ",
      "b>𝒷>𝒹>𝓅",
      "f>𝒻>𝓉>𝓁",
      "m>𝓂>𝓃>𝓌",
      "p>𝓅>𝓆>𝒷",
      "h>𝒽>𝓀>𝒷",
      "r>𝓇>𝓋>𝓃",
      "v>𝓋>𝓊>𝓇",
    ],
    2: [
      "𝒜>a>o>d",
      "ℬ>b>r>p",
      "𝒟>d>o>b",
      "ℰ>e>c>l",
      "ℱ>f>t>j",
      "𝒢>g>s>q",
      "ℋ>h>k>n",
      "ℳ>m>n>w",
    ],
  },
});
