/**
 * Builds treasures-of-aztec/assets/prefab/scatter_payout_effect_player.prefab from
 * assets/json/resources/0c6b7a28c.56da5.json (node names, transforms, script class ids).
 */
const fs = require('fs');
const path = require('path');

const repoRoot = path.join(__dirname, '..');
const packPath = path.join(repoRoot, 'assets/json/resources/0c6b7a28c.56da5.json');
const outPath = path.join(repoRoot, 'treasures-of-aztec/assets/prefab/scatter_payout_effect_player.prefab');

const data = JSON.parse(fs.readFileSync(packPath, 'utf8'));
const pool = data[5][2][0];

function getTrs(pi) {
  const o = pool[pi];
  if (!Array.isArray(o)) return [0, 0, 0, 0, 0, 0, 1, 1, 1, 1];
  const vals = o.slice(1);
  for (let i = vals.length - 1; i >= 0; i--) {
    const v = vals[i];
    if (Array.isArray(v) && v.length >= 10 && typeof v[0] === 'number') return v;
  }
  return [0, 0, 0, 0, 0, 0, 1, 1, 1, 1];
}

function getSize(pi) {
  const o = pool[pi];
  if (!Array.isArray(o)) return { width: 0, height: 0 };
  for (const v of o.slice(1)) {
    if (Array.isArray(v) && v[0] === 5 && typeof v[1] === 'number')
      return { width: v[1], height: v[2] };
  }
  return { width: 0, height: 0 };
}

const M = 'eca5d2f2-8ef6-41c2-bbe6-f9c79d09c432';
const ATLAS = 'c7e988a2-6b97-494b-8a03-13d6b8b6bc34';
const SPINE_DATA = '832594b4-6786-4219-9407-bf6219f0ae9f';
const SF = {
  vfxA: 'e928f442-7e56-4266-922a-f51c96a56eda',
  vfxC: '2367755d-a160-44e8-a69a-bd276d873440',
  ibF: '3862efdb-291e-4a54-a4ca-277f9358b4a2',
  particle: 'b012608d-d590-46ff-b5eb-1539215056b8',
};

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

const I = {
  prefab: 0,
  root: 1,
  fgHolder: 2,
  bgHolder: 3,
  bgCtrl: 4,
  vfxA: 5,
  ibVfxC: 6,
  effFgHold: 7,
  fgCtrl: 8,
  vfxC: 9,
  ibF: 10,
  effHold: 11,
  symbolSpine: 12,
  particle: 13,
  prefabInfo: 14,
  mainScript: 15,
  spVfxA: 16,
  spIbC: 17,
  spVfxC: 18,
  spIbF: 19,
  bgScript: 20,
  fgScript: 21,
  skel: 22,
  ps: 23,
  animC: 24,
  animF: 25,
};

function makeNode(name, parentId, childIds, compIds, poolIdx) {
  const s = getSize(poolIdx);
  return {
    __type__: 'cc.Node',
    _name: name,
    _objFlags: 0,
    _parent: parentId == null ? null : { __id__: parentId },
    _children: childIds.map((id) => ({ __id__: id })),
    _active: true,
    _components: compIds.map((id) => ({ __id__: id })),
    _prefab: { __id__: I.prefabInfo },
    _opacity: 255,
    _color: color(),
    _contentSize: size(s.width, s.height),
    _anchorPoint: vec2(0.5, 0.5),
    _trs: trs(getTrs(poolIdx)),
    _eulerAngles: vec3(0, 0, 0),
    _skewX: 0,
    _skewY: 0,
    _is3DNode: false,
    _groupIndex: 0,
    groupIndex: 0,
    _id: '',
  };
}

function makeSprite(nodeId, frameUuid, dst = 771) {
  return {
    __type__: 'cc.Sprite',
    _name: '',
    _objFlags: 0,
    node: { __id__: nodeId },
    _enabled: true,
    _materials: [{ __uuid__: M }],
    _srcBlendFactor: 770,
    _dstBlendFactor: dst,
    _spriteFrame: { __uuid__: frameUuid },
    _type: 0,
    _sizeMode: 1,
    _fillType: 0,
    _fillCenter: vec2(0, 0),
    _fillStart: 0,
    _fillRange: 0,
    _isTrimmedMode: false,
    _atlas: { __uuid__: ATLAS },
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

function makeMainScript() {
  return {
    __type__: '92710yEb69N07c4CzSzcJVJ',
    _name: '',
    _objFlags: 0,
    node: { __id__: I.root },
    effectForegroundHolder: { __id__: I.fgHolder },
    symbolSpine: { __id__: I.symbolSpine },
    scatterEffectBackgroundController: { __id__: I.bgCtrl },
    scatterEffectForegroundController: { __id__: I.fgCtrl },
  };
}

function makeBgScript() {
  return {
    __type__: '1a7acIPP1FO2rzCI56Dy6WY',
    _name: '',
    _objFlags: 0,
    node: { __id__: I.bgHolder },
    holder: { __id__: I.bgCtrl },
    vfxANode: { __id__: I.vfxA },
    vfxCNode: { __id__: I.ibVfxC },
  };
}

function makeFgScript() {
  return {
    __type__: '9a5267/0tFMyJ+lPa9lqd9F',
    _name: '',
    _objFlags: 0,
    node: { __id__: I.fgCtrl },
    holder: { __id__: I.fgHolder },
    vfxCAnim: { __id__: I.animC },
    vfxFAnim: { __id__: I.animF },
    particle: { __id__: I.ps },
  };
}

function makeSkeleton() {
  return {
    __type__: 'sp.Skeleton',
    _name: '',
    _objFlags: 0,
    node: { __id__: I.symbolSpine },
    _enabled: true,
    _materials: [{ __uuid__: M }],
    paused: false,
    defaultSkin: 'default',
    defaultAnimation: 'idle',
    _preCacheMode: 0,
    _cacheMode: 0,
    loop: false,
    premultipliedAlpha: true,
    timeScale: 1,
    _accTime: 0,
    _playCount: 0,
    _animationName: 'idle',
    _animationQueue: [],
    _N$skeletonData: { __uuid__: SPINE_DATA },
    _N$useTint: false,
    _N$debugSlots: false,
    _N$debugBones: false,
    _N$debugMesh: false,
    _N$enableBatch: false,
    _playTimes: 1,
    _id: '',
  };
}

function makeParticleSys() {
  return {
    __type__: 'cc.ParticleSystem',
    _name: '',
    _objFlags: 0,
    node: { __id__: I.particle },
    _enabled: true,
    _materials: [{ __uuid__: M }],
    _custom: false,
    _stopped: false,
    playOnLoad: true,
    autoRemoveOnFinish: false,
    totalParticles: 30,
    duration: -1,
    life: 0.75,
    lifeVar: 0.3,
    angle: 0,
    angleVar: 25,
    startSize: 15,
    startSizeVar: 15,
    endSize: 15,
    endSizeVar: 15,
    startSpin: 0,
    startSpinVar: 25,
    endSpin: 25,
    endSpinVar: 15,
    sourcePos: vec2(0, 0),
    posVar: vec2(100, 0),
    positionType: 1,
    emitterMode: 1,
    gravity: vec2(0, 0),
    speed: 200,
    speedVar: 100,
    tangentialAccel: 0,
    tangentialAccelVar: 0,
    radialAccel: 0,
    radialAccelVar: 0,
    rotationIsDir: false,
    startRadius: 0,
    startRadiusVar: 0,
    endRadius: 0,
    endRadiusVar: 0,
    rotatePerS: 0,
    rotatePerSVar: 0,
    preview: true,
    _file: null,
    _spriteFrame: { __uuid__: SF.particle },
    _id: '',
  };
}

function makeAnim(nodeId) {
  return {
    __type__: 'cc.Animation',
    _name: '',
    _objFlags: 0,
    node: { __id__: nodeId },
    _enabled: true,
    _defaultClip: null,
    _clips: [],
    playOnLoad: false,
    _id: '',
  };
}

const out = [];
out[I.prefab] = makePrefab();

out[I.root] = makeNode(
  'scatter_payout_effect_player',
  null,
  [I.fgHolder, I.bgHolder, I.ibVfxC, I.effFgHold],
  [I.mainScript],
  1
);

out[I.fgHolder] = makeNode(
  'scatter_effect_foreground_holder',
  I.root,
  [I.vfxC, I.ibF, I.effHold, I.particle],
  [],
  2
);

out[I.bgHolder] = makeNode(
  'scatter_effect_background_holder',
  I.root,
  [I.bgCtrl, I.vfxA, I.symbolSpine],
  [I.bgScript],
  3
);

out[I.bgCtrl] = makeNode('scatter_effect_background_controller', I.bgHolder, [], [], 4);
out[I.vfxA] = makeNode('scatter_vfx_a_sprite', I.bgHolder, [], [I.spVfxA], 5);
out[I.ibVfxC] = makeNode('ib_vfx_c_sprite', I.root, [], [I.spIbC], 6);
out[I.effFgHold] = makeNode('effect_foreground_holder', I.root, [I.fgCtrl], [], 7);
out[I.fgCtrl] = makeNode(
  'scatter_effect_foreground_controller',
  I.effFgHold,
  [],
  [I.fgScript],
  8
);

out[I.vfxC] = makeNode('scatter_vfx_c_sprite', I.fgHolder, [], [I.spVfxC, I.animC], 9);
out[I.ibF] = makeNode('ib_vfx_f_sprite', I.fgHolder, [], [I.spIbF, I.animF], 10);
out[I.effHold] = makeNode('effect_holder', I.fgHolder, [], [], 11);
out[I.symbolSpine] = makeNode('symbol_spine', I.bgHolder, [], [I.skel], 13);
out[I.particle] = makeNode('particle', I.fgHolder, [], [I.ps], 17);

out[I.prefabInfo] = makePrefabInfo();

out[I.mainScript] = makeMainScript();
out[I.spVfxA] = makeSprite(I.vfxA, SF.vfxA);
out[I.spIbC] = makeSprite(I.ibVfxC, SF.vfxC);
out[I.spVfxC] = makeSprite(I.vfxC, SF.vfxC);
out[I.spIbF] = { ...makeSprite(I.ibF, SF.ibF), _dstBlendFactor: 1 };

out[I.bgScript] = makeBgScript();
out[I.fgScript] = makeFgScript();
out[I.skel] = makeSkeleton();
out[I.ps] = makeParticleSys();
out[I.animC] = makeAnim(I.vfxC);
out[I.animF] = makeAnim(I.ibF);

if (out.length !== 26) {
  throw new Error(`Expected 26 objects, got ${out.length}`);
}

fs.writeFileSync(outPath, JSON.stringify(out, null, 2) + '\n', 'utf8');
console.log('Wrote', outPath);
