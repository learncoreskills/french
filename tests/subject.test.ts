import { describe, expect, it } from "vitest";

import sea from "../sea.json";
import entry, { activities, strands } from "../src/index.js";

const subject = await entry();
type Shown = { presentation: { prompt: string; options: { id: string; label: string }[]; scene?: { type: string; solution?: string[] } }; correctAnswer: string };

describe.each(activities.map((a) => [a.id, a] as const))("%s", (_id, activity) => {
  it("has the same strings in both languages", () => {
    expect(Object.keys(activity.strings.fr).sort()).toEqual(Object.keys(activity.strings.en).sort());
  });

  it.each(activity.manifest.tiers)("plays a whole round at step %s", (tier) => {
    for (const seed of [1, 2, 3, 4, 5, 6, 7, 8]) {
      for (const q of activity.createSession(tier, seed).questions) {
        for (const lang of ["en", "fr"] as const) {
          const { presentation, correctAnswer } = activity.toPresentation!(q, lang) as unknown as Shown;
          expect(presentation.prompt).not.toContain("{");
          expect(activity.validateAnswer(q, correctAnswer).correct).toBe(true);
          expect(activity.validateAnswer(q, "nope").correct).toBe(false);
          const labels = presentation.options.map((o) => o.label);
          expect(new Set(labels).size, labels.join(" / ")).toBe(labels.length);
        }
      }
    }
  });
});

describe("the sea", () => {
  it("lists every game once, and each has a step for every level of its strand", () => {
    const listed = strands.flatMap((s) => s.games);
    expect([...listed].sort()).toEqual(activities.map((a) => a.id).sort());
    for (const strand of strands) {
      for (const id of strand.games) {
        const { tiers, competencyIds } = activities.find((a) => a.id === id)!.manifest;
        expect(tiers).toEqual(Object.keys(strand.levels).map((l) => ({ K: "P", G1: 1, G2: 2 })[l as "K"]));
        expect(competencyIds).toHaveLength(tiers.length);
      }
    }
  });

  it("gives every island a friend with its name and three shapes", () => {
    for (const island of sea.islands) {
      const friend = sea.creatures.find((c) => c.home === island.id)!;
      expect(friend.name).toBeTruthy();
      expect(friend.drawing).toHaveLength(3);
    }
  });

  it("builds a question for every grade the app can ask", () => {
    for (const exercise of subject.exercises) {
      for (const grade of ["P", 1, 2, 3] as const) expect(exercise.createSession(grade, 1).questions.length).toBeGreaterThan(0);
    }
  });
});
