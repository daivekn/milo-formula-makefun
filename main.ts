// Scene-Locked: The Milo Animation Formula
// Writes the judged formula text to /output/entry.txt (Node 22, stdlib only).
// The formula locks Milo's design, the rain/lantern sound stems, and the
// teal-and-amber look verbatim across all six scenes.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const text = `MILO LOCK, paste verbatim each shot:[MILO] round orange tabby, cream muzzle/belly/paws, 3 forehead stripes, teal eyes, nicked left ear, red scarf, brass bell, same proportions, painterly 2D.[LOOK] teal rainy night, amber lantern glow, wet-cobble reflections, rim light, 35mm slow push-in.[SOUND] fixed stems: soft rain, distant thunder, felt piano 72bpm/D, lantern hum 220Hz, Milo mew/bell only.
Template:[MILO]+[LOOK]+action/camera+[SOUND]+'no extra animals/text/morphing'.
Chain:Flux/Midjourney sheet front/side/expressions(--cref --cw100 seed4217)>approve keyframes>Runway/Kling image-to-video 16:9 24fps 5s motion3/10 locked/slow dolly,last frame=next first>Premiere mix -18LUFS>1080p H.264.
Scenes:1 rainy street,Milo under awning hears hum.2 puddle reflection reveals lantern.3 follows hum through alley.4 storm dims lantern,Milo nudges it.5 bell chime relights it,rain turns gold.6 dawn,sleeps curled round glow.QC vs sheet stripes/eyes/scarf/bell/hum;regenerate drift,never rewrite Milo.
`;

if (text.length < 1 || text.length > 1000) throw new Error(`entry length ${text.length} outside 1..1000`);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), text, 'utf8');
console.log(`wrote entry.txt (${text.length} chars)`);
