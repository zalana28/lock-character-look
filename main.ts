import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Reusable formula for keeping one animated character recognisable
// across scenes, shots, expressions and dialogue. Parent rewrite
// after the local check; the formula text itself is unchanged.
const ENTRY = `LOCK THE LOOK
1) REFERENCE SHEET (once): front/side/back + 6 expressions + 4 poses. Anchors (never paraphrase): face [shape/eyes/brows], hair [color/cut], outfit [garments], palette [3 hex], proportions [head:body, height], mark [scar/accessory].
2) SCENE TEMPLATE: "[ANCHOR BLOCK verbatim], [action/expression], [shot: close/medium/wide], camera [lens+move], light [key direction+temp], style [render+line], negative: new face, outfit change, extra fingers, text"
3) CONTINUITY: sheet as reference every shot; fix seed; character ID/LoRA if offered; wardrobe+props list; keyframes first, animate from them, never text-only.
4) VOICE: one TTS voice ID, locked [pitch/speed/accent]; batch-record all lines; lip-sync after picture lock; same room tone/music.
5) QC vs sheet: face? hair? outfit? palette? proportions? Drift = reject/regenerate; never fix identity in edit.
FIXES: morphing→raise reference weight, shorter shots; outfit swap→repeat anchor+negative; voice drift→re-render whole batch.`;

const CHAR_CAP = 1000;
const REQUIRED_SECTIONS = [
  "REFERENCE SHEET",
  "SCENE TEMPLATE",
  "CONTINUITY",
  "VOICE",
  "QC",
  "FIXES",
];

function validate(text: string): void {
  if (text.trim().length === 0) throw new Error("entry is empty");
  if (text !== text.trim()) throw new Error("entry has leading/trailing whitespace");
  const chars = [...text].length;
  if (chars > CHAR_CAP) throw new Error(`entry is ${chars} chars, cap is ${CHAR_CAP}`);
  for (const section of REQUIRED_SECTIONS) {
    if (!text.includes(section)) throw new Error(`missing required section: ${section}`);
  }
}

// Arrows in FIXES are multi-byte; bound raw bytes as a sanity check.
if (Buffer.byteLength(ENTRY, "utf8") > 4096) throw new Error("entry byte size implausible");

validate(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt (${[...ENTRY].length}/${CHAR_CAP} chars)`);
