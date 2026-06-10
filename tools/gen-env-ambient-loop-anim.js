/*
 * Build env_ambient_loop.anim from ib_vfx_j_normal.plist + optional bundle timeline.
 *
 *   node tools/gen-env-ambient-loop-anim.js              # effect/main, full 26 frames
 *   node tools/gen-env-ambient-loop-anim.js --main2      # effect/main2, full 26 frames
 *   node tools/gen-env-ambient-loop-anim.js --bundle     # effect/main, bundle timeline
 *   node tools/gen-env-ambient-loop-anim.js --main2 --bundle
 */
const fs = require('fs');
const path = require('path');
const fromBundle = process.argv.includes('--bundle');
const useMain2 = process.argv.includes('--main2');

const bundlePath = path.resolve(__dirname, '../assets/json/main/01e04afe0.c86cb.json');
const effectDir = useMain2 ? 'main2' : 'main';
const base = path.resolve(__dirname, `../treasures-of-aztec/assets/effect/${effectDir}`);
const metaPath = path.join(base, 'ib_vfx_j_normal.plist.meta');
const outAnim = path.join(base, 'env_ambient_loop.anim');
const outMeta = path.join(base, 'env_ambient_loop.anim.meta');

const CLIP_UUID = useMain2
  ? '6c64c604-fa63-4831-be4b-f5374461b6af'
  : 'c8e5a3b2-7f4d-4e91-a6c3-2b8f9e1d4a07';

const plistMeta = JSON.parse(fs.readFileSync(metaPath, 'utf8'));
const frameNames = Object.keys(plistMeta.subMetas).sort(
  (a, b) => Number(a.split('_').pop()) - Number(b.split('_').pop()),
);
const nameToUuid = {};
for (const [name, sub] of Object.entries(plistMeta.subMetas)) {
  nameToUuid[name] = sub.uuid;
}

const SAMPLE = 24;
const WRAP_MODE = 2;

function buildFullTrack() {
  return frameNames.map((name, i) => ({
    frame: i / SAMPLE,
    value: { __uuid__: nameToUuid[name] },
  }));
}

function buildBundleTrack() {
  const data = JSON.parse(fs.readFileSync(bundlePath, 'utf8'));
  const instByName = {};
  data[5].forEach((inst, i) => {
    const d = inst?.[0]?.[0];
    if (Array.isArray(d) && d[0] === 3) instByName[i] = d[1];
    else if (d?.name) instByName[i] = d.name;
  });

  const inst22 = data[5][22];
  const clipPacked = inst22[0][0];
  const refs = inst22[5];
  const spriteFrameArr = clipPacked[5][3][3][3][0];

  function resolveRef(refIndex) {
    const instIdx = refs[refIndex];
    const spriteName = instByName[instIdx];
    if (!spriteName || !spriteName.startsWith('ib_vfx_j_normal_')) return null;
    const uuid = nameToUuid[spriteName];
    if (!uuid) throw new Error(`Missing uuid for ${spriteName}`);
    return { __uuid__: uuid };
  }

  return {
    duration: clipPacked[2],
    sample: clipPacked[3],
    wrapMode: Number(clipPacked[4]),
    keyframes: spriteFrameArr.map((kf) => ({
      frame: kf[0].frame,
      value: resolveRef(kf[3]),
    })),
  };
}

let keyframes;
let duration;
let sample;
let wrapMode;

if (fromBundle) {
  const b = buildBundleTrack();
  keyframes = b.keyframes;
  duration = b.duration;
  sample = b.sample;
  wrapMode = b.wrapMode;
} else {
  keyframes = buildFullTrack();
  duration = frameNames.length / SAMPLE;
  sample = SAMPLE;
  wrapMode = WRAP_MODE;
}

const anim = {
  __type__: 'cc.AnimationClip',
  _name: 'env_ambient_loop',
  _objFlags: 0,
  _native: '',
  _duration: duration,
  sample,
  speed: 1,
  wrapMode,
  curveData: {
    comps: {
      'cc.Sprite': {
        spriteFrame: keyframes,
      },
    },
  },
  events: [],
};

fs.writeFileSync(outAnim, JSON.stringify(anim, null, 2) + '\n');

const meta = {
  ver: '2.1.2',
  uuid: CLIP_UUID,
  importer: 'animation-clip',
  subMetas: {},
};
fs.writeFileSync(outMeta, JSON.stringify(meta, null, 2) + '\n');

const nonNull = keyframes.filter((kf) => kf.value).length;
console.log('Dir:', effectDir);
console.log('Mode:', fromBundle ? 'bundle' : 'full-26');
console.log('Wrote', outAnim);
console.log('Wrote', outMeta, 'uuid:', meta.uuid);
console.log('keyframes:', keyframes.length, 'with sprite:', nonNull, 'duration:', duration);
