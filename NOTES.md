# Notes — lock-character-look

## Chosen text (995 chars, cap 1000)

LOCK THE LOOK
1) REFERENCE SHEET (once): front/side/back + 6 expressions + 4 poses. Anchors (never paraphrase): face [shape/eyes/brows], hair [color/cut], outfit [garments], palette [3 hex], proportions [head:body, height], mark [scar/accessory].
2) SCENE TEMPLATE: "[ANCHOR BLOCK verbatim], [action/expression], [shot: close/medium/wide], camera [lens+move], light [key direction+temp], style [render+line], negative: new face, outfit change, extra fingers, text"
3) CONTINUITY: sheet as reference every shot; fix seed; character ID/LoRA if offered; wardrobe+props list; keyframes first, animate from them, never text-only.
4) VOICE: one TTS voice ID, locked [pitch/speed/accent]; batch-record all lines; lip-sync after picture lock; same room tone/music.
5) QC vs sheet: face? hair? outfit? palette? proportions? Drift = reject/regenerate; never fix identity in edit.
FIXES: morphing→raise reference weight, shorter shots; outfit swap→repeat anchor+negative; voice drift→re-render whole batch.

## Why it wins
It is a working system, not advice: a reference sheet built once, an anchor block pasted verbatim into every prompt, a slot template (character/action/camera/lighting/style/negative), continuity mechanics (seed, reference weight, LoRA/character ID, keyframes before animation), a locked voice pipeline, a pass/fail QC check, and fixes for the three failures everyone actually hits (morphing face, outfit swap, voice drift). Every required topic is covered inside 1000 chars with nothing generic.

## Rejected candidates
- A prose essay on "consistency is key" — reads well, gives the reader nothing to paste into a tool.
- A tool-specific tutorial (one named generator's buttons) — dates instantly and fails anyone on a different stack; the brief asks for a reusable formula.
- A long character-bible format (backstory, personality traits) — burns the char budget on things that don't stop face drift.
- "Just use the same seed" one-liner — true but insufficient; seed alone doesn't hold outfit or voice.
