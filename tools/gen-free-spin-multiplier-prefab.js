/**
 * Generates treasures-of-aztec/assets/effect/bonus_multiplier_vfx_a.anim (+ .meta) and
 * treasures-of-aztec/assets/prefab/free_spin_multiplier_controller.prefab from
 * assets/json/resources/08aae3800.c32fc.json (layout, particle tuned to pool).
 */
const fs = require('fs');
const path = require('path');

const repoRoot = path.join(__dirname, '..');
const packPath = path.join(repoRoot, 'assets/json/resources/08aae3800.c32fc.json');
const multMetaPath = path.join(repoRoot, 'treasures-of-aztec/assets/effect/vfx/mult_vfx_a.plist.meta');
const animClipPath = path.join(repoRoot, 'treasures-of-aztec/assets/effect/bonus_multiplier_vfx_a.anim');
const outPath = path.join(repoRoot, 'treasures-of-aztec/assets/prefab/free_spin_multiplier_controller.prefab');

/** Stable uuid for bonus_multiplier_vfx_a.anim (animation-clip asset). */
const ANIM_CLIP_UUID = 'cddf2e51-8e70-4b89-b38e-ef9a1d2a6e93';

const M = 'eca5d2f2-8ef6-41c2-bbe6-f9c79d09c432';
const ATLAS_GLOW = '0faaccca-6fac-4ade-bb41-12cc50ba1535';
const ATLAS_MULT = '55c9937b-daf5-455c-9f30-664d3ada9b7d';
const ATLAS_BNS = '8396d7c0-e25b-48ab-b5e8-15111ba69f3c';
const SF = {
  smw_d: '4717e15a-f530-4fd3-a640-710af5070065',
  mult_a_04: '118f1587-0793-4dfd-aed1-0a6c5ad0ec31',
  bns_bar: '47c0ef12-4efc-4e08-bff8-22e62edc1083',
  bns_mask: 'ce84cf90-7646-4659-ab26-e61c49cbfeba',
  particle: '0907540c-4e06-4ac7-ab48-2a9a898dbfd8',
};

const I = {
  prefab: 0,
  root: 1,
  multiplierHolder: 2,
  holder: 3,
  smw: 4,
  multA: 5,
  mask: 6,
  numTop: 7,
  nhTop: 8,
  numMain: 9,
  nhMain: 10,
  bar: 11,
  particle: 12,
  barMask: 13,
  prefabInfo: 14,
  mainScript: 15,
  sprSmw: 16,
  sprMult: 17,
  maskComp: 18,
  animComp: 19,
  e13top: 20,
  e13main: 21,
  sprNTop: 22,
  sprNMain: 23,
  sprBar: 24,
  ps: 25,
  sprMask: 26,
};

const pool = JSON.parse(fs.readFileSync(packPath, 'utf8'))[5][3][0];

function poolEntries(name) {
  return pool.filter((e) => Array.isArray(e) && e[1] === name);
}

/** Skip bare cc.Prefab row (type 7) when multiple rows share a name. */
function pickNodeEntry(name, pickIndex = 0) {
  const list = poolEntries(name).filter((e) => e[0] !== 7);
  return list[pickIndex] || null;
}

function getTrs(name, pickIndex = 0) {
  const entry = pickNodeEntry(name, pickIndex);
  if (!entry) return [0, 0, 0, 0, 0, 0, 1, 1, 1, 1];
  for (let i = entry.length - 1; i >= 0; i--) {
    const v = entry[i];
    if (Array.isArray(v) && v.length === 10 && typeof v[0] === 'number') return v;
  }
  return [0, 0, 0, 0, 0, 0, 1, 1, 1, 1];
}

function getSize(name, pickIndex = 0) {
  const entry = pickNodeEntry(name, pickIndex);
  if (!entry) return { width: 0, height: 0 };
  for (const v of entry) {
    if (Array.isArray(v) && v[0] === 5 && typeof v[1] === 'number') return { width: v[1], height: v[2] };
  }
  return { width: 0, height: 0 };
}

const color = (r = 255, g = 255, b = 255, a = 255) => ({
  __type__: 'cc.Color',
  r,
  g,
  b,
  a,
});
const size = (w, h) => ({ __type__: 'cc.Size', width: w, height: h });
const vec2 = (x, y) => ({ __type__: 'cc.Vec2', x, y });
const vec3 = (x, y, z) => ({ __type__: 'cc.Vec3', x, y, z });
const trs = (a) => ({
  __type__: 'TypedArray',
  ctor: 'Float64Array',
  array: [...a],
});

function makeNode(id, name, parentId, childIds, compIds, trsArr, contentSize) {
  return {
    __type__: 'cc.Node',
    _name: name,
    _objFlags: 0,
    _parent: parentId == null ? null : { __id__: parentId },
    _children: childIds.map((c) => ({ __id__: c })),
    _active: true,
    _components: compIds.map((c) => ({ __id__: c })),
    _prefab: { __id__: I.prefabInfo },
    _opacity: 255,
    _color: color(),
    _contentSize: size(contentSize.width, contentSize.height),
    _anchorPoint: vec2(0.5, 0.5),
    _trs: trs(trsArr),
    _eulerAngles: vec3(0, 0, 0),
    _skewX: 0,
    _skewY: 0,
    _is3DNode: false,
    _groupIndex: 0,
    groupIndex: 0,
    _id: '',
  };
}

function loadMultAddFrameMap() {
  const meta = JSON.parse(fs.readFileSync(multMetaPath, 'utf8'));
  const m = {};
  for (const key of Object.keys(meta.subMetas)) {
    const mo = /^mult_vfx_a_add_(\d+)$/.exec(key);
    if (!mo) continue;
    m[Number(mo[1], 10)] = meta.subMetas[key].uuid;
  }
  return m;
}

/** 13..25 => add_00..add_12; two cycles (from packed 08aae3800.c32fc.json mapping tail). */
function buildBonusMultiplierClip(addMap) {
  const seqIdx = [];
  for (let c = 0; c < 2; c++) {
    for (let r = 13; r <= 25; r++) seqIdx.push(r);
  }
  const spriteFrame = [{ frame: 0, value: null }];
  const step = 1 / 24;
  for (let i = 0; i < seqIdx.length; i++) {
    const addN = seqIdx[i] - 13;
    const uuid = addMap[addN];
    if (!uuid) throw new Error('Missing mult_vfx frame add_' + String(addN).padStart(2, '0'));
    spriteFrame.push({
      frame: step + i * step,
      value: { __uuid__: uuid },
    });
  }
  spriteFrame.push({ frame: 1.125, value: null });

  return {
    __type__: 'cc.AnimationClip',
    _name: 'bonus_multiplier_vfx_a',
    _objFlags: 0,
    _native: '',
    sample: 24,
    speed: 1,
    wrapMode: 1,
    _duration: 1.1666666666666667,
    curveData: {
      paths: {
        '': {
          props: {
            opacity: [
              { frame: 0, value: 0 },
              { frame: 0.20833333333333334, value: 255 },
              { frame: 0.9166666666666666, value: 255 },
              { frame: 1.125, value: 0 },
            ],
          },
          comps: {
            'cc.Sprite': {
              spriteFrame,
            },
          },
        },
      },
    },
    events: [],
    _id: '',
  };
}

function makePrefab() {
  return {
    __type__: 'cc.Prefab',
    _name: '',
    _objFlags: 0,
    _native: '',
    data: { __id__: 1 },
    optimizationPolicy: 0,
    asyncLoadAssets: false,
    readonly: false,
  };
}

function makePrefabInfo() {
  return {
    __type__: 'cc.PrefabInfo',
    root: { __id__: 1 },
    asset: { __id__: 0 },
    fileId: '',
    sync: false,
  };
}

function makeSprite(nodeId, frame, atlas, dst = 771, sizeMode = 1) {
  return {
    __type__: 'cc.Sprite',
    _name: '',
    _objFlags: 0,
    node: { __id__: nodeId },
    _enabled: true,
    _materials: [{ __uuid__: M }],
    _srcBlendFactor: 770,
    _dstBlendFactor: dst,
    _spriteFrame: { __uuid__: frame },
    _type: 0,
    _sizeMode: sizeMode,
    _fillType: 0,
    _fillCenter: vec2(0, 0),
    _fillStart: 0,
    _fillRange: 0,
    _isTrimmedMode: false,
    _atlas: { __uuid__: atlas },
    _id: '',
  };
}

function makeNumDisplay(nodeId) {
  return {
    __type__: 'e13cc9FLShL66GevrFVSv5p',
    _name: '',
    _objFlags: 0,
    node: { __id__: nodeId },
    maxContainerSize: 300,
    enableComma: false,
    enableDecimal: false,
    kSprite: { __uuid__: SF.smw_d },
    nodeNumberWidth: 110,
    nodeNumberY: -5,
    nodeNumberScale: 1.43,
    commaWidth: 0,
    commaScale: 1,
    decimalWidth: 0,
    decimalScale: 1,
    decimalNumberWidth: 0,
    decimalNumberY: 0,
    decimalNumberScale: 1,
    multiplySpriteWidth: 115,
    multiplySpriteY: -15,
    multiplySpriteScale: 1.43,
    blurScale: 0,
    spriteColor: '#FFFFFF',
    enablePrefixNumber: true,
    numberContainer: null,
    numberSprite: null,
    _id: '',
  };
}

function makeParticle() {
  return {
    __type__: 'cc.ParticleSystem',
    _name: '',
    _objFlags: 0,
    node: { __id__: I.particle },
    _enabled: true,
    _materials: [{ __uuid__: M }],
    _custom: true,
    _stopped: false,
    playOnLoad: false,
    autoRemoveOnFinish: false,
    totalParticles: 30,
    duration: 0.1,
    lifetime: 0.5,
    lifeVar: 0,
    emissionRate: 300,
    angle: 0,
    angleVar: 360,
    startSize: 60,
    startSizeVar: 30,
    endSize: 30,
    endSizeVar: 30,
    _positionType: 1,
    emitterMode: 0,
    speed: 150,
    speedVar: 0,
    tangentialAccel: 0,
    tangentialAccelVar: 30,
    radialAccel: 0,
    radialAccelVar: 30,
    rotationIsDir: false,
    startRadius: 0,
    endRadius: 0,
    rotatePerS: 0,
    rotatePerSVar: 0,
    sourcePos: vec2(0, 0),
    posVar: vec2(0, 0),
    preview: true,
    _file: null,
    _spriteFrame: { __uuid__: SF.particle },
    _id: '',
  };
}

const addMap = loadMultAddFrameMap();
const clip = buildBonusMultiplierClip(addMap);

fs.writeFileSync(animClipPath, JSON.stringify(clip, null, 2) + '\n', 'utf8');
fs.writeFileSync(
  animClipPath + '.meta',
  JSON.stringify(
    {
      ver: '2.1.2',
      uuid: ANIM_CLIP_UUID,
      importer: 'animation-clip',
      subMetas: {},
    },
    null,
    2
  ) + '\n',
  'utf8'
);
console.log('Wrote', animClipPath);

const out = [];
out[I.prefab] = makePrefab();

out[I.root] = makeNode(
  I.root,
  'free_spin_multiplier_controller',
  null,
  [I.multiplierHolder],
  [I.mainScript],
  getTrs('free_spin_multiplier_controller'),
  getSize('free_spin_multiplier_controller')
);

out[I.multiplierHolder] = makeNode(
  I.multiplierHolder,
  'multiplier_holder',
  I.root,
  [I.holder, I.mask, I.numTop, I.numMain, I.bar, I.particle, I.barMask],
  [],
  getTrs('multiplier_holder'),
  getSize('multiplier_holder')
);

out[I.holder] = makeNode(
  I.holder,
  'holder',
  I.multiplierHolder,
  [I.smw, I.multA],
  [],
  getTrs('holder'),
  getSize('holder')
);

out[I.smw] = makeNode(I.smw, 'smw_vfx_d_sprite', I.holder, [], [I.sprSmw], getTrs('smw_vfx_d_sprite'), getSize('smw_vfx_d_sprite'));
out[I.multA] = makeNode(
  I.multA,
  'mult_vfx_a_sprite',
  I.holder,
  [],
  [I.sprMult, I.animComp],
  getTrs('mult_vfx_a_sprite'),
  getSize('mult_vfx_a_sprite')
);

out[I.mask] = makeNode(I.mask, 'mask', I.multiplierHolder, [], [I.maskComp], getTrs('mask'), getSize('mask'));

out[I.numTop] = makeNode(
  I.numTop,
  'number_display_controller_top',
  I.multiplierHolder,
  [I.nhTop],
  [I.e13top],
  getTrs('number_display_controller_top'),
  getSize('number_display_controller_top')
);

out[I.nhTop] = makeNode(
  I.nhTop,
  'number_holder',
  I.numTop,
  [],
  [I.sprNTop],
  getTrs('number_holder', 0),
  getSize('number_holder', 0)
);

out[I.numMain] = makeNode(
  I.numMain,
  'number_display_controller',
  I.multiplierHolder,
  [I.nhMain],
  [I.e13main],
  getTrs('number_display_controller'),
  getSize('number_display_controller')
);

out[I.nhMain] = makeNode(
  I.nhMain,
  'number_holder',
  I.numMain,
  [],
  [I.sprNMain],
  getTrs('number_holder', 1),
  getSize('number_holder', 1)
);

out[I.bar] = makeNode(I.bar, 'bns_mult_bar_sprite', I.multiplierHolder, [], [I.sprBar], getTrs('bns_mult_bar_sprite'), getSize('bns_mult_bar_sprite'));
out[I.particle] = makeNode(I.particle, 'particle', I.multiplierHolder, [], [I.ps], getTrs('particle'), getSize('particle'));
out[I.barMask] = makeNode(
  I.barMask,
  'bns_mult_bar_mask',
  I.multiplierHolder,
  [],
  [I.sprMask],
  getTrs('bns_mult_bar_mask'),
  getSize('bns_mult_bar_mask')
);

out[I.prefabInfo] = makePrefabInfo();

out[I.mainScript] = {
  __type__: 'd3e59IcCjZJX4DWLSKAk0C5',
  _name: '',
  _objFlags: 0,
  node: { __id__: I.root },
  topNumDisplayController: { __id__: I.e13top },
  numDisplayController: { __id__: I.e13main },
  multiplierHolder: { __id__: I.multiplierHolder },
  vfxDNode: { __id__: I.smw },
  vfxAAnim: { __id__: I.animComp },
  particle: { __id__: I.particle },
  movingHolder: { __id__: I.holder },
  _id: '',
};

out[I.sprSmw] = { ...makeSprite(I.smw, SF.smw_d, ATLAS_GLOW, 1), _sizeMode: 1 };
out[I.sprMult] = makeSprite(I.multA, SF.mult_a_04, ATLAS_MULT, 771, 1);

out[I.maskComp] = {
  __type__: 'cc.Mask',
  _name: '',
  _objFlags: 0,
  node: { __id__: I.mask },
  _enabled: true,
  _materials: [{ __uuid__: M }],
  _spriteFrame: null,
  _type: 0,
  _segments: 64,
  _N$alphaThreshold: 0,
  _N$inverted: false,
  _id: '',
};

out[I.animComp] = {
  __type__: 'cc.Animation',
  _name: '',
  _objFlags: 0,
  node: { __id__: I.multA },
  _enabled: true,
  _defaultClip: { __uuid__: ANIM_CLIP_UUID },
  _clips: [{ __uuid__: ANIM_CLIP_UUID }],
  playOnLoad: false,
  _id: '',
};

out[I.e13top] = makeNumDisplay(I.numTop);
out[I.e13main] = makeNumDisplay(I.numMain);

out[I.sprNTop] = makeSprite(I.nhTop, SF.smw_d, ATLAS_GLOW, 771);
out[I.sprNMain] = makeSprite(I.nhMain, SF.smw_d, ATLAS_GLOW, 771);

out[I.sprBar] = makeSprite(I.bar, SF.bns_bar, ATLAS_BNS, 771);
out[I.ps] = makeParticle();
out[I.sprMask] = makeSprite(I.barMask, SF.bns_mask, ATLAS_BNS, 771);

if (out.length !== 27) throw new Error('Expected 27 objects, got ' + out.length);

fs.writeFileSync(outPath, JSON.stringify(out, null, 2) + '\n', 'utf8');
console.log('Wrote', outPath);
