import type { ServiceKey } from "./services";

/**
 * Case study content model.
 *
 * Content lives here, separate from presentation (components/cases/*).
 * To publish a case: add an object to `cases`. The homepage, /keisy overview,
 * service pages, sitemap and /keisy/[slug] pick it up automatically.
 *
 * Rules (from the brief):
 * - Only verified information. No invented metrics, testimonials or clients.
 * - Mark the project status honestly (client / internal / prototype / demo).
 * - Client names need publication permission — set `clientPublic` accordingly.
 */

export type CaseStatus = "client" | "internal" | "prototype" | "demo";

export const caseStatusLabel: Record<CaseStatus, string> = {
  client: "Клієнтський проєкт",
  internal: "Власний продукт",
  prototype: "Прототип",
  demo: "Демонстрація",
};

export type CaseMedia =
  | { type: "image"; src: string; alt: string; width: number; height: number; caption?: string }
  | { type: "video"; src: string; poster?: string; alt: string; caption?: string };

export type CaseStudy = {
  slug: string;
  title: string;
  /** One or two sentences for cards. */
  summary: string;
  category: ServiceKey;
  status: CaseStatus;
  featured?: boolean;
  /** Lower comes first. */
  order?: number;
  cover: CaseMedia;
  client?: { name: string; public: boolean; industry?: string };
  year?: string;

  // Detailed content
  objective: string;
  challenge: string;
  solution: string;
  features: string[];
  technology: string[];
  media?: CaseMedia[];
  /** Only results that can be verified. Leave empty otherwise. */
  results?: { value: string; label: string; note?: string }[];
};

/** Published case studies. Intentionally empty until the editorial phase. */
export const cases: CaseStudy[] = [];

const sorted = () => [...cases].sort((a, b) => (a.order ?? 99) - (b.order ?? 99));

export const caseBySlug = (slug: string) => cases.find((c) => c.slug === slug);

/** Returns exactly `n` slots: real cases first, `null` for reserved positions. */
export function caseSlots(n: number, filter?: (c: CaseStudy) => boolean): (CaseStudy | null)[] {
  const list = sorted().filter(filter ?? (() => true));
  const featuredFirst = [...list.filter((c) => c.featured), ...list.filter((c) => !c.featured)];
  return Array.from({ length: n }, (_, i) => featuredFirst[i] ?? null);
}

export const allCases = sorted;
