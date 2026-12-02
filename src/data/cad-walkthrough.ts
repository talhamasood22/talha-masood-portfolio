/**
 * Real study runs, followed from prompt to the CAD model they produced.
 *
 * Source: the "reasoning_qwen" experiment (Qwen2.5-Coder-7B-Instruct reads the
 * request; Gemma-2-9B-it writes the CadQuery code and checks the result),
 * 10 runs per part. Prompts, checklists, plans, errors and verdicts are copied
 * from that experiment's spreadsheets (presentation_and_evaluation_files/
 * STL_files_of_each_task/<part>/*_ReasoningQwen*.xlsx). Model pictures are the
 * runs' exported STL files (same folder, *.zip), rendered to public/cad/ with
 * the target envelope from the prompt drawn dashed. Sizes, positions and
 * volumes were measured from those STL files, not reported by the system.
 *
 * The study didn't keep the generated scripts, so none are shown.
 */

export type PartId = "box" | "plate";

export interface Measure {
  label: string;
  /** What the generated model measured. */
  got: string;
  /** What the prompt asked for. */
  want: string;
  ok: boolean;
}

export interface Attempt {
  n: number;
  ok: boolean;
  /** The feedback agent's issue, or its approval. */
  note: string;
}

export interface GalleryItem {
  run: string;
  image: string;
  ok: boolean;
  /** What was wrong, in two or three words; empty when it matched. */
  issue?: string;
}

export interface WalkthroughPart {
  id: PartId;
  name: string;
  level: "Simple" | "Medium";
  run: string;
  prompt: string;
  /** Qwen's extracted requirements for this run. */
  checklist: string[];
  /** Gemma's construction plan for the attempt that produced the model. */
  plan: string[];
  image: string;
  measures: Measure[];
  attempts: Attempt[];
  verdict: {
    tone: "good" | "mixed" | "bad";
    title: string;
    text: string;
  };
  /** Every run of this part that exported a model. */
  gallery: GalleryItem[];
  stats: { label: string; value: string }[];
}

const img = (id: PartId, run: string) => `/cad/${id}-${run}.svg`;

export const WALKTHROUGH: WalkthroughPart[] = [
  {
    id: "box",
    name: "Box",
    level: "Simple",
    run: "07",
    prompt:
      "Create a solid rectangular box with dimensions: X length = 80 mm, Y width = 50 mm, Z height = 30 mm. The geometric center of the box must be at the global origin (0, 0, 0). The box must extend from: X = -40 to 40 mm, Y = -25 to 25 mm, Z = -15 to 15 mm.",
    checklist: [
      "A solid rectangular box",
      "Dimensions: X length = 80 mm, Y width = 50 mm, Z height = 30 mm",
      "Geometric center of the box must be at the global origin (0, 0, 0)",
      "Box extends from X = -40 to 40 mm, Y = -25 to 25 mm, Z = -15 to 15 mm",
    ],
    plan: ["Define the box centered at the origin with the specified dimensions."],
    image: img("box", "07"),
    measures: [
      { label: "Size", got: "80 × 50 × 30 mm", want: "80 × 50 × 30 mm", ok: true },
      { label: "Center", got: "(0, 0, 0)", want: "(0, 0, 0)", ok: true },
      { label: "Volume", got: "120,000 mm³", want: "120,000 mm³", ok: true },
    ],
    attempts: [{ n: 1, ok: true, note: "Approved" }],
    verdict: {
      tone: "good",
      title: "Mostly right",
      text: "This run is exact. Across all 10 runs, 6 boxes matched the request; three sat 15 mm too low and one came out at half size. The check approved all 10.",
    },
    gallery: [
      { run: "01", image: img("box", "01"), ok: true },
      { run: "02", image: img("box", "02"), ok: false, issue: "15 mm too low" },
      { run: "03", image: img("box", "03"), ok: true },
      { run: "04", image: img("box", "04"), ok: true },
      { run: "05", image: img("box", "05"), ok: true },
      { run: "06", image: img("box", "06"), ok: false, issue: "15 mm too low" },
      { run: "07", image: img("box", "07"), ok: true },
      { run: "08", image: img("box", "08"), ok: true },
      { run: "09", image: img("box", "09"), ok: false, issue: "15 mm too low" },
      { run: "10", image: img("box", "10"), ok: false, issue: "Half size" },
    ],
    stats: [
      { label: "Approved by the feedback agent", value: "10 / 10" },
      { label: "Actually matched the prompt", value: "6 / 10" },
      { label: "Requirements Qwen got right", value: "80%" },
    ],
  },
  {
    id: "plate",
    name: "Plate with holes",
    level: "Medium",
    run: "07",
    prompt:
      "Create a rectangular plate with x-Length = 120 mm, y-Width = 80 mm, z-Thickness = 10 mm. The plate must be centered at the global origin in X and Y. Its bottom surface must be at Z = 0 and top surface at Z = 10 mm. Add four through holes with Diameter = 10 mm. Hole centers should be located 15 mm from each edge. The holes should pass completely through the plate.",
    checklist: [
      "Create a rectangular plate",
      "x-Length = 120 mm",
      "y-Width = 80 mm",
      "z-Thickness = 10 mm",
      "Centered at the global origin in X and Y",
      "Bottom surface at Z = 0 and top surface at Z = 10 mm",
      "Four through holes with Diameter = 10 mm",
      "Hole centers 15 mm from each edge",
      "Holes pass completely through the plate",
    ],
    plan: [
      "Create a rectangular plate",
      "Center it at the origin",
      "Add four through-holes 15mm from each edge",
    ],
    image: img("plate", "07"),
    measures: [
      { label: "Size", got: "120 × 80 × 10 mm", want: "120 × 80 × 10 mm", ok: true },
      { label: "Position", got: "Centered, Z 0 to 10", want: "Centered, Z 0 to 10", ok: true },
      { label: "Volume", got: "92,860 mm³", want: "92,858 mm³ (4 holes)", ok: true },
    ],
    attempts: [{ n: 1, ok: true, note: "Approved" }],
    verdict: {
      tone: "mixed",
      title: "Right here, rarely elsewhere",
      text: "This run is right. But the check approved all 9 plates that were built, and only 2 had four holes in the right place: three had no holes at all. It only saw the part's measurements, never its shape.",
    },
    gallery: [
      { run: "01", image: img("plate", "01"), ok: false, issue: "No holes" },
      { run: "03", image: img("plate", "03"), ok: false, issue: "No holes, off-center" },
      { run: "04", image: img("plate", "04"), ok: false, issue: "Off-center" },
      { run: "05", image: img("plate", "05"), ok: false, issue: "5 mm too low" },
      { run: "06", image: img("plate", "06"), ok: false, issue: "1 hole, off-center" },
      { run: "07", image: img("plate", "07"), ok: true },
      { run: "08", image: img("plate", "08"), ok: false, issue: "1 hole, off-center" },
      { run: "09", image: img("plate", "09"), ok: true },
      { run: "10", image: img("plate", "10"), ok: false, issue: "No holes" },
    ],
    stats: [
      { label: "Approved by the feedback agent", value: "9 / 9" },
      { label: "Actually matched the prompt", value: "2 / 9" },
      { label: "Requirements Qwen got right", value: "73%" },
    ],
  },
];
