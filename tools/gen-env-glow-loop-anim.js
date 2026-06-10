/*
 * Build treasures-of-aztec/assets/effect/main/env_glow_loop.anim
 *
 *   node tools/gen-env-glow-loop-anim.js          # full 29 frames (00–28)
 *   node tools/gen-env-glow-loop-anim.js --bundle # timeline from build bundle
 */
const fs = require('fs');
const path = require('path');

const fromBundle = process.argv.includes('--bundle');

const bundlePath = path.resolve(__dirname, '../assets/json/main/01e04afe0.c86cb.json');
const metaPath = path.resolve(__dirname, '../treasures-of-aztec/assets/effect/main/env_glow_add.plist.meta');
const outAnim = path.resolve(__dirname, '../treasures-of-aztec/assets/effect/main/env_glow_loop.anim');
const outMeta = path.resolve(__dirname, '../treasures-of-aztec/assets/effect/main/env_glow_loop.anim.meta');

const plistMeta = JSON.parse(fs.readFileSync(metaPath, 'utf8'));
const frameNames = Object.keys(plistMeta.subMetas).sort(
  (a, b) => Number(a.split('_').pop()) - Number(b.split('_').pop()),
);
const nameToUuid = {};
for (const [name, sub] of Object.entries(plistMeta.subMetas)) {
  nameToUuid[name] = sub.uuid;
}

const SAMPLE = 24;
const WRAP_MODE = 2; // Loop

function buildFullTrack() {
  return frameNames.map((name, i) => ({
    frame: i / SAMPLE,
    value: { __uuid__: nameToUuid[name] },
  }));
}

function buildBundleTracks() {
  const data = JSON.parse(fs.readFileSync(bundlePath, 'utf8'));
  const instByName = {};
  data[5].forEach((inst, i) => {
    const d = inst?.[0]?.[0];
    if (d?.name) instByName[i] = d.name;
  });

  const inst15 = data[5][15];
  const clipPacked = inst15[0][0];
  const refs = inst15[5];
  const pathsPacked = clipPacked[5][3];

  function resolveRef(refIndex) {
    const spriteName = instByName[refs[refIndex]];
    if (!spriteName || !spriteName.startsWith('env_glow_add_')) return null;
    const uuid = nameToUuid[spriteName];
    if (!uuid) throw new Error(`Missing uuid for ${spriteName}`);
    return { __uuid__: uuid };
  }

  function trackFromPathBlock(block) {
    const spriteNode = block[1];
    const spriteFrameArr = block[3][3][3][3][0];
    return {
      node: spriteNode,
      keyframes: spriteFrameArr.map((kf) => ({
        frame: kf[0].frame,
        value: resolveRef(kf[3]),
      })),
    };
  }

  return {
    duration: clipPacked[2],
    sample: clipPacked[3],
    wrapMode: Number(clipPacked[4]),
    track1: trackFromPathBlock(['', pathsPacked[1], pathsPacked[2], pathsPacked[3]]),
    track2: trackFromPathBlock(['', pathsPacked[4], pathsPacked[5], pathsPacked[6]]),
  };
}

let track1;
let track2;
let duration;
let sample;
let wrapMode;

if (fromBundle) {
  const b = buildBundleTracks();
  track1 = b.track1;
  track2 = b.track2;
  duration = b.duration;
  sample = b.sample;
  wrapMode = b.wrapMode;
} else {
  const keyframes = buildFullTrack();
  track1 = { node: 'env_glow_1_sprite', keyframes };
  track2 = { node: 'env_glow_2_sprite', keyframes };
  duration = frameNames.length / SAMPLE;
  sample = SAMPLE;
  wrapMode = WRAP_MODE;
}

const anim = {
  __type__: 'cc.AnimationClip',
  _name: 'env_glow_loop',
  _objFlags: 0,
  _native: '',
  _duration: duration,
  sample,
  speed: 1,
  wrapMode,
  curveData: {
    paths: {
      [track1.node]: {
        comps: {
          'cc.Sprite': {
            spriteFrame: track1.keyframes,
          },
        },
      },
      [track2.node]: {
        comps: {
          'cc.Sprite': {
            spriteFrame: track2.keyframes,
          },
        },
      },
    },
  },
  events: [],
};

fs.writeFileSync(outAnim, JSON.stringify(anim, null, 2) + '\n');

const meta = {
  ver: '2.1.2',
  uuid: '9627f4a7-d0b1-4eea-a78d-632b5842725e',
  importer: 'animation-clip',
  subMetas: {},
};
fs.writeFileSync(outMeta, JSON.stringify(meta, null, 2) + '\n');

console.log('Mode:', fromBundle ? 'bundle' : 'full-29');
console.log('Wrote', outAnim);
console.log('frames:', track1.keyframes.length, 'duration:', duration, 'sample:', sample);
