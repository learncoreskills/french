/// <reference types="vite/client" />
import type { Competency } from "@learncoreskills/competency-model";
import type { ActivityManifest, ExerciseDefinition, Grade, SubjectEntry, SubjectModule, SubjectSea } from "@learncoreskills/subject-contract";
import type { Activity } from "@learncoreskills/activity-kit";

import catalogue from "../catalogue.json";
import sea from "../sea.json";

type Level = "K" | "G1" | "G2";
interface Strand {
  code: string;
  island: string;
  title: { en: string; fr: string };
  games: string[];
  /** One entry per level the strand has, with the reference rows it covers. */
  levels: Partial<Record<Level, string[]>>;
}

const found = import.meta.glob("../islands/*/activities/*/index.ts", { eager: true, import: "default" }) as Record<string, Activity>;
export const activities: Activity[] = Object.values(found);
export const strands = catalogue.strands as Strand[];
const subjectId = catalogue.subjectId;
const LEVELS: readonly Level[] = ["K", "G1", "G2"];
const TARGET = { K: "K", G1: 1, G2: 2 } as const;

const competencyId = (level: Level, code: string): string => `${subjectId}.skill.${level.toLowerCase()}-${code.toLowerCase()}`;

const competencies: Competency[] = strands.flatMap((s) =>
  LEVELS.filter((level) => s.levels[level]).map((level) => ({
    id: competencyId(level, s.code),
    nameKey: competencyId(level, s.code),
    descriptionKey: competencyId(level, s.code),
    subjectId,
    targetGrade: TARGET[level],
    gradeCount: 2,
    prerequisiteIds: [],
  })),
);

/** The app's grade ("P" is maternelle) clamped to a step the game has. */
const tierOf = ({ tiers }: ActivityManifest, grade: Grade): number | "P" => {
  if (tiers.includes(grade)) return grade;
  const numbers = tiers.filter((t): t is number => typeof t === "number");
  return typeof grade === "number" && numbers.length > 0 && grade > Math.max(...numbers) ? Math.max(...numbers) : tiers[0]!;
};

function exercise(activity: Activity): ExerciseDefinition {
  const { manifest, strings } = activity;
  const own = manifest.competencyIds.map((id) => competencies.find((c) => c.id === id)!);
  const present = activity.toPresentation as unknown as (q: unknown, lang: "en" | "fr") => { presentation: never; correctAnswer: number | string };
  return {
    key: manifest.id,
    label: strings.en["label"]!,
    labels: { en: strings.en["label"]!, fr: strings.fr["label"]! },
    description: { en: strings.en["description"]!, fr: strings.fr["description"]! },
    icon: manifest.icon,
    pluginId: manifest.id,
    competency: own[0]!,
    competencies: own,
    createSession: (grade, seed) => {
      const session = activity.createSession(tierOf(manifest, grade), seed);
      return {
        grade: session.grade as Grade,
        questions: session.questions.map((q) => ({
          raw: q,
          id: q.id,
          grade: q.grade as Grade,
          presentation: present(q, "en").presentation,
          presentationFr: present(q, "fr").presentation,
          correctAnswer: present(q, "en").correctAnswer,
        })),
      };
    },
    createMasterySignal: (raw, correct, timeMs, timestamp, submitted, endReason) =>
      activity.createMasterySignal(raw as never, correct, timeMs, timestamp, submitted, endReason),
  };
}

const exercises = strands.flatMap((s) => s.games).map((id) => exercise(activities.find((a) => a.id === id)!));

const syllabus = {
  version: 1,
  levels: LEVELS.map((id) => ({ id, ageBand: id === "K" ? "5–6" : id === "G1" ? "6–7" : "7–8", gating: true, intro: catalogue.intro })),
  topics: (sea as SubjectSea).islands.map((i) => ({ code: i.id.toUpperCase(), group: "Other", name: i.name, description: i.name })),
  skills: strands.flatMap((s, order) =>
    LEVELS.filter((level) => s.levels[level]).map((level) => ({
      id: `${level}-${s.code}`,
      level,
      topic: s.island.toUpperCase(),
      order,
      competencyId: competencyId(level, s.code),
      title: s.title,
      description: s.title,
      referenceRows: s.levels[level]!,
      prerequisites: [],
      activities: s.games.map((slug, i) => ({ slug, role: "primary", status: "built", exerciseKey: slug, order: i })),
    })),
  ),
};

const subject: SubjectModule = {
  subjectId,
  name: catalogue.name,
  sea: sea as SubjectSea,
  competencies,
  plugins: activities,
  exercises,
  syllabus,
  register: () => undefined,
};

const entry: SubjectEntry = () => subject;
export default entry;
