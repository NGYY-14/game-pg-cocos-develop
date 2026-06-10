/**
 * From assets/json/resources/05b179ada.cf4c6.json:
 * - writes collapse_slot_effect_player.anim (clip UUID fixed below)
 * - writes collapse_slot_effect_player.prefab + .meta
 * - writes collapse_slot_effect_controller.prefab with collapseEffectPlayerPrefab set
 *
 * Smoke sprite frame UUIDs: treasures-of-aztec/assets/effect/smoke_screen.plist.meta
 */
const fs = require('fs');
const path = require('path');

const repoRoot = path.join(__dirname, '..');
const packPath = path.join(repoRoot, 'assets/json/resources/05b179ada.cf4c6.json');
const outAi = '/Users/gyjynn/Documents/GitHub/ai-agent/raw/assets/resources/import/05/05b179ada.cf4c6.json';

const M = 'eca5d2f2-8ef6-41c2-bbe6-f9c79d09c432';
const ATLAS = 'c0a3cdd7-20ba-442d-9ba0-aa01354b4361';

/** Matches smoke_screen_00 … _13 order in smoke_screen.plist.meta */
const FRAME_UUIDS = [
  '8ae6a6af-b805-550a-a303-2c642e266ec4',
  'd4c0367a-1640-5c3a-b724-5deaa7d3f466',
  'fa7d91e4-36e9-5744-8789-bbdb85acf37f',
  'f5968ce7-cbe1-5c5e-b6e6-4efe4df34e12',
  '1c8598bd-31e1-55a0-b2b2-8479e35f4199',
  'f0e4ad4d-3070-5661-a2ca-012a387ec1cf',
  '52e679b9-2dd0-5e71-9344-87113c9d9a59',
  '06b92a5c-9969-57e9-b78d-649d8dd73e8b',
  '55ae817e-e625-52a2-8295-1674d3f22b63',
  'cb4ea8f3-fb7d-5441-8377-064e86fc0e8d',
  '7b7b2dae-0ac9-50fd-adc6-8c1a726e597c',
  'bdd4e2cc-b50a-5bd8-be00-1a540508d188',
  '247dfda9-e419-5002-9d2d-7e935472af4b',
  'afc56163-4aff-5d69-a21b-47ef09b703ea',
];

const CLIP_UUID = 'acd879f1-4f64-4335-9277-bdbe4e29a938';
const PLAYER_PREFAB_UUID = '3aad26bc-3c6d-4fa7-989f-33f087f1f445';

const animPath = path.join(
  repoRoot,
  'treasures-of-aztec/assets/effect/collapse_slot_effect_player.anim'
);
const animMetaPath = animPath + '.meta';
const playerPrefabPath = path.join(
  repoRoot,
  'treasures-of-aztec/assets/prefab/collapse_slot_effect_player.prefab'
);
const playerPrefabMetaPath = playerPrefabPath + '.meta';
const controllerPath = path.join(
  repoRoot,
  'treasures-of-aztec/assets/prefab/collapse_slot_effect_controller.prefab'
);

if (!fs.existsSync(packPath) && !fs.existsSync(outAi)) {
  console.error('Pack not found');
  process.exit(1);
}

const vec2 = (x, y) => ({ __type__: 'cc.Vec2', x, y });
const vec3 = (x, y, z) => ({ __type__: 'cc.Vec3', x, y, z });
const size = (w, h) => ({ __type__: 'cc.Size', width: w, height: h });
const trs = (a) => ({
  __type__: 'TypedArray',
  ctor: 'Float64Array',
  array: [...a],
});

function buildClip() {
  const sample = 24;
  const duration = 0.625;
  const keyframes = [];
  for (let i = 0; i < 14; i++) {
    keyframes.push({
      frame: i / sample,
      value: { __uuid__: FRAME_UUIDS[i] },
    });
  }
  keyframes.push({ frame: 0.5833333333333334, value: null });

  return {
    __type__: 'cc.AnimationClip',
    _name: 'collapse_slot_effect_player',
    _objFlags: 0,
    _native: '',
    sample,
    speed: 1,
    wrapMode: 1,
    _duration: duration,
    curveData: {
      paths: {
        smoke_screen: {
          comps: {
            'cc.Sprite': {
              spriteFrame: keyframes,
            },
          },
        },
      },
    },
  };
}

/** Player prefab: 7 objects __id__ 0–6 */
function buildPlayerPrefab() {
  const I = {
    prefab: 0,
    root: 1,
    smoke: 2,
    prefabInfo: 3,
    bridge: 4,
    anim: 5,
    sprite: 6,
  };

  const out = [];
  out[I.prefab] = {
    __type__: 'cc.Prefab',
    _name: '',
    _objFlags: 0,
    _native: '',
    data: { __id__: 1 },
    optimizationPolicy: 0,
    asyncLoadAssets: false,
    readonly: false,
  };

  out[I.root] = {
    __type__: 'cc.Node',
    _name: 'collapse_slot_effect_player',
    _objFlags: 0,
    _parent: null,
    _children: [{ __id__: I.smoke }],
    _active: true,
    _components: [{ __id__: I.bridge }, { __id__: I.anim }],
    _prefab: { __id__: I.prefabInfo },
    _opacity: 255,
    _color: { __type__: 'cc.Color', r: 255, g: 255, b: 255, a: 255 },
    _contentSize: size(0, 0),
    _anchorPoint: vec2(0.5, 0.5),
    _trs: trs([0, 0, 0, 0, 0, 0, 1, 1, 1, 1]),
    _eulerAngles: vec3(0, 0, 0),
    _skewX: 0,
    _skewY: 0,
    _is3DNode: false,
    _groupIndex: 0,
    groupIndex: 0,
    _id: '',
  };

  out[I.smoke] = {
    __type__: 'cc.Node',
    _name: 'smoke_screen',
    _objFlags: 0,
    _parent: { __id__: I.root },
    _children: [],
    _active: true,
    _components: [{ __id__: I.sprite }],
    _prefab: { __id__: I.prefabInfo },
    _opacity: 128,
    _color: { __type__: 'cc.Color', r: 255, g: 255, b: 255, a: 255 },
    _contentSize: size(40, 40),
    _anchorPoint: vec2(0.5, 0.5),
    _trs: trs([0, 20, 0, 0, 0, 0, 1, 2.5, 2.5, 1]),
    _eulerAngles: vec3(0, 0, 0),
    _skewX: 0,
    _skewY: 0,
    _is3DNode: false,
    _groupIndex: 0,
    groupIndex: 0,
    _id: '',
  };

  out[I.prefabInfo] = {
    __type__: 'cc.PrefabInfo',
    root: { __id__: 1 },
    asset: { __id__: 0 },
    fileId: '',
    sync: false,
  };

  out[I.bridge] = {
    __type__: 'f62d10fOLxIZKWox5AXy/NB',
    _name: '',
    _objFlags: 0,
    node: { __id__: I.root },
    animation: { __id__: I.anim },
  };

  out[I.anim] = {
    __type__: 'cc.Animation',
    _name: '',
    _objFlags: 0,
    node: { __id__: I.root },
    _enabled: true,
    _defaultClip: { __uuid__: CLIP_UUID },
    _clips: [{ __uuid__: CLIP_UUID }],
    playOnLoad: false,
    _id: '',
  };

  out[I.sprite] = {
    __type__: 'cc.Sprite',
    _name: '',
    _objFlags: 0,
    node: { __id__: I.smoke },
    _enabled: true,
    _materials: [{ __uuid__: M }],
    _srcBlendFactor: 770,
    _dstBlendFactor: 771,
    _spriteFrame: { __uuid__: FRAME_UUIDS[0] },
    _type: 0,
    _sizeMode: 2,
    _fillType: 0,
    _fillCenter: vec2(0, 0),
    _fillStart: 0,
    _fillRange: 0,
    _isTrimmedMode: false,
    _atlas: { __uuid__: ATLAS },
    _id: '',
  };

  if (out.length !== 7) throw new Error(`player prefab expected 7 objects, got ${out.length}`);
  return out;
}

function buildControllerPrefab() {
  const I = { prefab: 0, root: 1, holder: 2, info: 3, script: 4 };
  const out = [];
  out[I.prefab] = {
    __type__: 'cc.Prefab',
    _name: '',
    _objFlags: 0,
    _native: '',
    data: { __id__: 1 },
    optimizationPolicy: 0,
    asyncLoadAssets: false,
    readonly: false,
  };
  out[I.root] = {
    __type__: 'cc.Node',
    _name: 'collapse_slot_effect_controller',
    _objFlags: 0,
    _parent: null,
    _children: [{ __id__: I.holder }],
    _active: true,
    _components: [{ __id__: I.script }],
    _prefab: { __id__: I.info },
    _opacity: 255,
    _color: { __type__: 'cc.Color', r: 255, g: 255, b: 255, a: 255 },
    _contentSize: size(0, 0),
    _anchorPoint: vec2(0.5, 0.5),
    _trs: trs([0, 0, 0, 0, 0, 0, 1, 1, 1, 1]),
    _eulerAngles: vec3(0, 0, 0),
    _skewX: 0,
    _skewY: 0,
    _is3DNode: false,
    _groupIndex: 0,
    groupIndex: 0,
    _id: '',
  };
  out[I.holder] = {
    __type__: 'cc.Node',
    _name: 'effect_holder',
    _objFlags: 0,
    _parent: { __id__: I.root },
    _children: [],
    _active: true,
    _components: [],
    _prefab: { __id__: I.info },
    _opacity: 255,
    _color: { __type__: 'cc.Color', r: 255, g: 255, b: 255, a: 255 },
    _contentSize: size(0, 0),
    _anchorPoint: vec2(0.5, 0.5),
    _trs: trs([0, 0, 0, 0, 0, 0, 1, 1, 1, 1]),
    _eulerAngles: vec3(0, 0, 0),
    _skewX: 0,
    _skewY: 0,
    _is3DNode: false,
    _groupIndex: 0,
    groupIndex: 0,
    _id: '',
  };
  out[I.info] = {
    __type__: 'cc.PrefabInfo',
    root: { __id__: 1 },
    asset: { __id__: 0 },
    fileId: '',
    sync: false,
  };
  out[I.script] = {
    __type__: '985a4Ed4uZKHJpfxMiUIOxb',
    _name: '',
    _objFlags: 0,
    node: { __id__: I.root },
    collapseEffectHolder: { __id__: I.holder },
    collapseEffectPlayerPrefab: { __uuid__: PLAYER_PREFAB_UUID },
  };
  if (out.length !== 5) throw new Error('controller length');
  return out;
}

const clipJson = buildClip();
fs.writeFileSync(animPath, JSON.stringify(clipJson, null, 2) + '\n', 'utf8');

fs.writeFileSync(
  animMetaPath,
  JSON.stringify(
    {
      ver: '2.1.2',
      uuid: CLIP_UUID,
      importer: 'animation-clip',
      subMetas: {},
    },
    null,
    2
  ) + '\n',
  'utf8'
);

fs.writeFileSync(
  playerPrefabPath,
  JSON.stringify(buildPlayerPrefab(), null, 2) + '\n',
  'utf8'
);

fs.writeFileSync(
  playerPrefabMetaPath,
  JSON.stringify(
    {
      ver: '1.3.2',
      uuid: PLAYER_PREFAB_UUID,
      importer: 'prefab',
      optimizationPolicy: 'AUTO',
      asyncLoadAssets: false,
      readonly: false,
      subMetas: {},
    },
    null,
    2
  ) + '\n',
  'utf8'
);

fs.writeFileSync(
  controllerPath,
  JSON.stringify(buildControllerPrefab(), null, 2) + '\n',
  'utf8'
);

console.log('Wrote', animPath);
console.log('Wrote', playerPrefabPath);
console.log('Wrote', controllerPath);
console.log('Clip', CLIP_UUID, 'Player prefab', PLAYER_PREFAB_UUID);
