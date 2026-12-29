import { defineActivity, randInt, type Activity, type ActivityDefinition } from "@learncoreskills/activity-kit";

/** Words per step: 0 is maternelle, then grade 1 and grade 2. */
export type Bank = Partial<Record<0 | 1 | 2, string[]>>;
interface Game {
  manifest: unknown;
  strings: ActivityDefinition["strings"];
  bank: Bank;
}

const rows = (bank: Bank, tier: number): string[] => bank[tier as 0 | 1 | 2]!;
const draw = (bank: Bank, tier: number, rng: Parameters<ActivityDefinition["generate"]>[1], manifest: ActivityDefinition["manifest"]) => {
  const item = randInt(rng, 0, rows(bank, tier).length - 1);
  const step = manifest.tiers.indexOf(tier === 0 ? "P" : tier);
  return { item, row: rows(bank, tier)[item]!.split(">"), competencyId: manifest.competencyIds[step]! };
};
const oncePerRound: NonNullable<ActivityDefinition["unique"]> = (q) => String(q["item"]);

/** Rows are `what is shown>right>wrong>wrong`. */
export function pickGame({ manifest, strings, bank }: Game): Activity {
  const m = manifest as ActivityDefinition["manifest"];
  return defineActivity({
    manifest: m,
    strings,
    unique: oncePerRound,
    generate(tier, rng) {
      const { item, row, competencyId } = draw(bank, tier, rng, m);
      const [shown, ...answers] = row;
      return { item, competencyId, shown: shown!, answers, correctId: "0", optionIds: answers.map((_, i) => String(i)) };
    },
    present(q, t) {
      const answers = q["answers"] as string[];
      return { prompt: t("prompt", { x: q["shown"] as string }), options: q.optionIds!.map((id) => ({ id, label: answers[Number(id)]! })) };
    },
  });
}

/** Rows are `what is read aloud>right>wrong>wrong`, in the sea's language. */
export function listenGame({ manifest, strings, bank, lang }: Game & { lang: "en" | "fr" }): Activity {
  const m = manifest as ActivityDefinition["manifest"];
  return defineActivity({
    manifest: m,
    strings,
    unique: oncePerRound,
    generate(tier, rng) {
      const { item, row, competencyId } = draw(bank, tier, rng, m);
      const [say, ...answers] = row;
      return { item, competencyId, say: say!, answers, correctId: "0", optionIds: answers.map((_, i) => String(i)) };
    },
    present(q, t) {
      const answers = q["answers"] as string[];
      const options = q.optionIds!.map((id) => ({ id, label: answers[Number(id)]! }));
      return { prompt: t("prompt"), options, scene: { type: "listen", say: q["say"] as string, lang, options } as never };
    },
  });
}

/** Rows are `what is shown>first|second|third`: the child puts the pieces in order. */
export function orderGame({ manifest, strings, bank }: Game): Activity {
  const m = manifest as ActivityDefinition["manifest"];
  return defineActivity({
    manifest: m,
    strings,
    unique: oncePerRound,
    generate(tier, rng) {
      const { item, row, competencyId } = draw(bank, tier, rng, m);
      const pieces = row[1]!.split("|");
      const distinct = [...new Set(pieces)];
      const solution = pieces.map((p) => `c${distinct.indexOf(p)}`);
      const scene = {
        type: "slot-order",
        variant: "strip",
        slots: pieces.map((_, i) => ({ id: `s${i}` })),
        cards: distinct.map((glyph, i) => ({ id: `c${i}`, glyph, copies: pieces.filter((p) => p === glyph).length })),
        solution,
        layoutSeed: randInt(rng, 1, 1_000_000),
      };
      return { item, competencyId, shown: row[0]!, scene: scene as never, correctId: solution.join(",") };
    },
    present(q, t) {
      return { prompt: t("prompt", { x: q["shown"] as string }), options: [], scene: q.scene! };
    },
  });
}
