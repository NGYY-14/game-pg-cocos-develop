/**
 * Build bns_env_spark_loop.anim from assets/json/resources/0a27fe103.70f32.json
 * and sprite uuids in bg_spark_add.plist.meta + bns_bg.plist.meta.
 *
 *   node tools/gen-bns-env-spark-loop-anim.js
 */
const fs = require('fs');
const path = require('path');

const repoRoot = path.join(__dirname, '..');
const bundlePath = path.join(repoRoot, 'assets/json/resources/0a27fe103.70f32.json');
const sparkMetaPath = path.join(
  repoRoot,
  'treasures-of-aztec/assets/effect/new/bg_spark_add.plist.meta',
);
const bnsMetaPath = path.join(repoRoot, 'treasures-of-aztec/assets/effect/ui/bns_bg.plist.meta');
const outDir = path.join(repoRoot, 'treasures-of-aztec/assets/lib/click_effect/animation');
const outAnim = path.join(outDir, 'bns_env_spark_loop.anim');
const outMeta = path.join(outDir, 'bns_env_spark_loop.anim.meta');

const CLIP_UUID = 'cf97be71-0803-42c9-8203-1ff6ca0f3eef';

function loadNameToUuid(...metaPaths) {
  const map = {};
  for (const metaPath of metaPaths) {
    const meta = JSON.parse(fs.readFileSync(metaPath, 'utf8'));
    for (const [name, sub] of Object.entries(meta.subMetas)) {
      map[name] = sub.uuid;
    }
  }
  return map;
}

function buildBundleTrack() {
  const data = JSON.parse(fs.readFileSync(bundlePath, 'utf8'));
  const nameToUuid = loadNameToUuid(sparkMetaPath, bnsMetaPath);

  const instByName = {};
  data[5].forEach((inst, i) => {
    const d = inst?.[0]?.[0];
    if (d?.name) instByName[i] = d.name;
  });

  let clipInst = null;
  for (const inst of data[5]) {
    const d = inst?.[0]?.[0];
    if (Array.isArray(d) && d[0] === 4 && d[1] === 'bns_env_spark_loop') {
      clipInst = inst;
      break;
    }
  }
  if (!clipInst) throw new Error('bns_env_spark_loop clip not found in bundle');

  const clipPacked = clipInst[0][0];
  const refs = clipInst[5];
  const spriteFrameArr = clipPacked[5][3][3][3][0];

  // Shared bundle pool collides with bns_bg sprites; non-spark refs map to missing spark frames.
  const sparkFallbackByPool = {
    4: 'bg_spark_add_09',
    10: 'bg_spark_add_14',
    12: 'bg_spark_add_15',
    19: 'bg_spark_add_12',
  };

  function resolvePoolIndex(poolIdx) {
    let spriteName = instByName[poolIdx];
    if (!spriteName?.startsWith('bg_spark_add_')) {
      spriteName = sparkFallbackByPool[poolIdx];
    }
    const uuid = nameToUuid[spriteName];
    if (!uuid) throw new Error(`Missing uuid for pool ${poolIdx} -> ${spriteName}`);
    return { spriteName, value: { __uuid__: uuid } };
  }

  const keyframes = spriteFrameArr.map((kf, i) => {
    const poolIdx = refs[i];
    const { spriteName, value } = resolvePoolIndex(poolIdx);
    return {
      frame: kf[0].frame,
      spriteName,
      value,
    };
  });

  return {
    duration: clipPacked[2],
    sample: clipPacked[3],
    wrapMode: Number(clipPacked[4]),
    keyframes,
  };
}

const track = buildBundleTrack();
const anim = {
  __type__: 'cc.AnimationClip',
  _name: 'bns_env_spark_loop',
  _objFlags: 0,
  _native: '',
  _duration: track.duration,
  sample: track.sample,
  speed: 1,
  wrapMode: track.wrapMode,
  curveData: {
    comps: {
      'cc.Sprite': {
        spriteFrame: track.keyframes.map(({ frame, value }) => ({ frame, value })),
      },
    },
  },
  events: [],
};

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outAnim, JSON.stringify(anim, null, 2) + '\n');

const meta = {
  ver: '2.1.2',
  uuid: CLIP_UUID,
  importer: 'animation-clip',
  subMetas: {},
};
fs.writeFileSync(outMeta, JSON.stringify(meta, null, 2) + '\n');

console.log('Wrote', outAnim);
console.log('Wrote', outMeta, 'uuid:', CLIP_UUID);
console.log('keyframes:', track.keyframes.length, 'duration:', track.duration);
track.keyframes.forEach((kf) => {
  console.log(`  ${kf.frame.toFixed(4)}s  ${kf.spriteName}`);
});
