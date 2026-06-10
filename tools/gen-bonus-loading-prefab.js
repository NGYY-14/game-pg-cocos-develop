/**
 * Generates treasures-of-aztec/assets/prefab/bonus_loading_controller.prefab from
 * assets/json/resources/056091ef0.b2eaf.json (names, TRS, sizes from pool).
 */
const fs = require('fs');
const path = require('path');

const repoRoot = path.join(__dirname, '..');
const packPath = path.join(repoRoot, 'assets/json/resources/056091ef0.b2eaf.json');
const outPath = path.join(repoRoot, 'treasures-of-aztec/assets/prefab/bonus_loading_controller.prefab');

const data = JSON.parse(fs.readFileSync(packPath, 'utf8'));
const pool = data[5][0][0];

/** Original pool indices (for transforms) */
const P = {
  root: 1,
  startButton: 2,
  effectHolder: 3,
  layoutHolder: 4,
  loadingHolder: 5,
  bonusNum: 6,
  hover: 7,
  loadingSprite: 8,
  loadingNum: 9,
  bg: 10,
  ibVfx: 11,
  particle: 12,
  titleHolder: 14,
  bonusText: 15,
  desc: 18,
  btnSprite: 20,
  startText: 21,
};

function getTrs(pi) {
  const o = pool[pi];
  if (!Array.isArray(o)) return [0, 0, 0, 0, 0, 0, 1, 1, 1, 1];
  const vals = o.slice(1);
  for (let i = vals.length - 1; i >= 0; i--) {
    const v = vals[i];
    if (Array.isArray(v) && v.length === 10 && typeof v[0] === 'number') return v;
  }
  return [0, 0, 0, 0, 0, 0, 1, 1, 1, 1];
}

function getSize(pi) {
  const o = pool[pi];
  for (const v of o.slice(1)) {
    if (Array.isArray(v) && v[0] === 5 && typeof v[1] === 'number') return { width: v[1], height: v[2] };
  }
  for (const v of o.slice(1)) {
    if (Array.isArray(v) && v.length === 3 && typeof v[0] === 'number' && v[0] !== 5 && v[0] < 256 && v[1] <= 2000)
      return { width: v[1], height: v[2] };
  }
  return { width: 0, height: 0 };
}

function getAnchor(pi) {
  const o = pool[pi];
  const vals = o.slice(1);
  const last = vals[vals.length - 1];
  if (Array.isArray(last) && last.length === 3 && last.every((x) => typeof x === 'number' && x >= 0 && x <= 1.01))
    return { x: last[0], y: last[1] };
  return { x: 0.5, y: 0.5 };
}

const M = 'eca5d2f2-8ef6-41c2-bbe6-f9c79d09c432';
const ATLAS = '0faaccca-6fac-4ade-bb41-12cc50ba1535';
const SF = {
  bg: '28b47a72-6f05-4dbe-95c6-1faa861b4087',
  ibF: 'cb36ce86-8a3b-4ece-adff-4eb877aeb74e',
  smw: '4717e15a-f530-4fd3-a640-710af5070065',
  glow: '0907540c-4e06-4ac7-ab48-2a9a898dbfd8',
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

/** Prefab __id__ layout */
const I = {
  prefab: 0,
  root: 1,
  titleHolder: 2,
  effectHolder: 3,
  layoutHolder: 4,
  loadingHolder: 5,
  startButton: 6,
  bonusNum: 7,
  hover: 8,
  loadingSprite: 9,
  loadingNum: 10,
  bg: 11,
  ibVfx: 12,
  particleNode: 13,
  bonusText: 14,
  desc: 15,
  btnSprite: 16,
  startText: 17,
  prefabInfo: 18,
  blockRoot: 19,
  mainScript: 20,
  anim: 21,
  hoverFxScript: 22,
  button: 23,
  numScriptBonus: 24,
  numScriptLoading: 25,
  spHover: 26,
  spLoad: 27,
  spBg: 28,
  spIb: 29,
  ps: 30,
  spBonusText: 31,
  spDesc: 32,
  spBtn: 33,
  blockBtn: 34,
  spStartText: 35,
};

function makeNode(id, name, parentId, childIds, compIds, poolIdx) {
  const s = getSize(poolIdx);
  const ap = getAnchor(poolIdx);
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
    _contentSize: size(s.width, s.height),
    _anchorPoint: vec2(ap.x, ap.y),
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

function makeSprite(nodeId, frame, dst = 771) {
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

function makeBlock(nodeId) {
  return {
    __type__: 'cc.BlockInputEvents',
    _name: '',
    _objFlags: 0,
    node: { __id__: nodeId },
    _enabled: true,
    _id: '',
  };
}

function makeMainScript() {
  return {
    __type__: 'd7afbeaF2hDqa7ehr7Zt0Hc',
    _name: '',
    _objFlags: 0,
    node: { __id__: I.root },
    anim: { __id__: I.anim },
    startBtn: { __id__: I.startButton },
    loadingHolder: { __id__: I.loadingHolder },
    loadingSpriteNode: { __id__: I.loadingSprite },
    titleSprite: { __id__: I.titleHolder },
    descSprite: { __id__: I.desc },
    startBtnSprite: { __id__: I.btnSprite },
    particle: { __id__: I.particleNode },
    freeSpinNumDisplayController: { __id__: I.bonusNum },
    loadingNumDisplayController: { __id__: I.loadingNum },
  };
}

function makeHoverScript() {
  return {
    __type__: '5433abTOL1C1bO5cGJSHlkr',
    _name: '',
    _objFlags: 0,
    node: { __id__: I.startButton },
    hoverEffectNode: { __id__: I.hover },
    animDuration: 0.8,
    initScaleX: 2,
    initScaleY: 2,
    targetScaleX: 2.2,
    targetScaleY: 2.2,
  };
}

function makeButton() {
  return {
    __type__: 'cc.Button',
    _name: '',
    _objFlags: 0,
    node: { __id__: I.startButton },
    _enabled: true,
    _N$interactable: true,
    _N$enableAutoGrayEffect: false,
    _N$transition: 3,
    transition: 3,
    _N$normalColor: color(255, 255, 255, 255),
    _N$pressedColor: color(211, 211, 211, 255),
    _N$disabledColor: color(124, 124, 124, 255),
    _N$duration: 0.1,
    _N$zoomScale: 0.95,
    clickEvents: [
      {
        __type__: 'cc.ClickEvent',
        target: { __id__: I.root },
        component: 'd7afbeaF2hDqa7ehr7Zt0Hc',
        _componentId: 'd7afbeaF2hDqa7ehr7Zt0Hc',
        handler: 'onStartBtnClicked',
        customEventData: '',
      },
    ],
    _N$target: { __id__: I.btnSprite },
    _id: '',
  };
}

function makeNumDisplay(nodeId) {
  return {
    __type__: 'e13cc9FLShL66GevrFVSv5p',
    _name: '',
    _objFlags: 0,
    node: { __id__: nodeId },
    maxContainerSize: nodeId === I.bonusNum ? 300 : 200,
    enableComma: false,
    enableDecimal: false,
    kSprite: { __uuid__: SF.smw },
    nodeNumberWidth: nodeId === I.bonusNum ? 1.8 : 1.43,
    nodeNumberScale: 1,
    commaWidth: 0,
    commaScale: 1,
    decimalWidth: 0,
    decimalScale: 1,
    decimalNumberWidth: 0,
    decimalNumberY: 0,
    decimalNumberScale: 1,
    multiplySpriteWidth: 0,
    multiplySpriteScale: 1,
    blurScale: 0,
    spriteColor: '#FFFFFF',
    numberContainer: null,
    numberSprite: null,
    _id: '',
  };
}

function makeAnim() {
  return {
    __type__: 'cc.Animation',
    _name: '',
    _objFlags: 0,
    node: { __id__: I.root },
    _enabled: true,
    _defaultClip: null,
    _clips: [],
    playOnLoad: false,
    _id: '',
  };
}

function makeParticle() {
  return {
    __type__: 'cc.ParticleSystem',
    _name: '',
    _objFlags: 0,
    node: { __id__: I.particleNode },
    _enabled: true,
    _materials: [{ __uuid__: M }],
    _custom: false,
    _stopped: false,
    playOnLoad: true,
    autoRemoveOnFinish: false,
    totalParticles: 50,
    duration: 0.1,
    lifetime: 0.5,
    lifeVar: 0,
    emissionRate: 50,
    angle: 360,
    angleVar: 60,
    startSize: 40,
    startSizeVar: 1,
    endSize: 250,
    endSizeVar: 100,
    _positionType: 1,
    emitterMode: 1,
    speed: 100,
    speedVar: 100,
    tangentialAccel: 0,
    tangentialAccelVar: 0,
    radialAccel: 0,
    radialAccelVar: 0,
    rotationIsDir: false,
    startRadius: 0,
    endRadius: 0,
    rotatePerS: 0,
    rotatePerSVar: 0,
    sourcePos: vec2(0, 0),
    posVar: vec2(540, 150),
    preview: true,
    _file: null,
    _spriteFrame: { __uuid__: SF.glow },
    _id: '',
  };
}

const out = [];
out[I.prefab] = makePrefab();

out[I.root] = makeNode(
  I.root,
  'bonus_loading_controller',
  null,
  [I.titleHolder, I.effectHolder],
  [I.blockRoot, I.mainScript, I.anim],
  P.root
);

out[I.titleHolder] = makeNode(I.titleHolder, 'bonus_title_holder', I.root, [I.layoutHolder], [], P.titleHolder);
out[I.effectHolder] = makeNode(
  I.effectHolder,
  'bonus_loading_effect_holder',
  I.root,
  [I.startButton, I.loadingHolder, I.bg, I.ibVfx, I.particleNode],
  [],
  P.effectHolder
);
out[I.layoutHolder] = makeNode(
  I.layoutHolder,
  'layout_holder',
  I.titleHolder,
  [I.bonusNum, I.bonusText, I.desc],
  [],
  P.layoutHolder
);
out[I.loadingHolder] = makeNode(
  I.loadingHolder,
  'loading_holder',
  I.effectHolder,
  [I.loadingSprite, I.loadingNum],
  [],
  P.loadingHolder
);
out[I.startButton] = makeNode(
  I.startButton,
  'start_button',
  I.effectHolder,
  [I.hover, I.btnSprite, I.startText],
  [I.hoverFxScript, I.button],
  P.startButton
);
out[I.bonusNum] = makeNode(
  I.bonusNum,
  'bonus_num_display_controller',
  I.layoutHolder,
  [],
  [I.numScriptBonus],
  P.bonusNum
);
out[I.hover] = makeNode(I.hover, 'hover_effect_sprite', I.startButton, [], [I.spHover], P.hover);
out[I.loadingSprite] = makeNode(I.loadingSprite, 'loading_sprite', I.loadingHolder, [], [I.spLoad], P.loadingSprite);
out[I.loadingNum] = makeNode(
  I.loadingNum,
  'loading_num_display_controller',
  I.loadingHolder,
  [],
  [I.numScriptLoading],
  P.loadingNum
);
out[I.bg] = makeNode(I.bg, 'background_bonus', I.effectHolder, [], [I.spBg], P.bg);
out[I.ibVfx] = makeNode(I.ibVfx, 'ib_vfx_f_sprite', I.effectHolder, [], [I.spIb], P.ibVfx);
out[I.particleNode] = makeNode(I.particleNode, 'paritcle', I.effectHolder, [], [I.ps], P.particle);
out[I.bonusText] = makeNode(I.bonusText, 'bonus_text_image', I.layoutHolder, [], [I.spBonusText], P.bonusText);
out[I.desc] = makeNode(I.desc, 'desc_bns_sprite', I.layoutHolder, [], [I.spDesc], P.desc);
out[I.btnSprite] = makeNode(
  I.btnSprite,
  'start_button_sprite',
  I.startButton,
  [],
  [I.spBtn, I.blockBtn],
  P.btnSprite
);
out[I.startText] = makeNode(I.startText, 'start_text_image', I.startButton, [], [I.spStartText], P.startText);

out[I.prefabInfo] = makePrefabInfo();

out[I.blockRoot] = makeBlock(I.root);
out[I.mainScript] = makeMainScript();
out[I.anim] = makeAnim();
out[I.hoverFxScript] = makeHoverScript();
out[I.button] = makeButton();
out[I.numScriptBonus] = makeNumDisplay(I.bonusNum);
out[I.numScriptLoading] = makeNumDisplay(I.loadingNum);

out[I.spHover] = { ...makeSprite(I.hover, SF.smw), _dstBlendFactor: 1 };
out[I.spLoad] = makeSprite(I.loadingSprite, SF.glow);
out[I.spBg] = makeSprite(I.bg, SF.bg);
out[I.spIb] = { ...makeSprite(I.ibVfx, SF.ibF), _dstBlendFactor: 1 };
out[I.ps] = makeParticle();
out[I.spBonusText] = makeSprite(I.bonusText, SF.smw);
out[I.spDesc] = makeSprite(I.desc, SF.smw);
out[I.spBtn] = makeSprite(I.btnSprite, SF.glow);
out[I.blockBtn] = makeBlock(I.btnSprite);
out[I.spStartText] = makeSprite(I.startText, SF.smw);

if (out.length !== 36) throw new Error('Expected 36 objects, got ' + out.length);

fs.writeFileSync(outPath, JSON.stringify(out, null, 2) + '\n', 'utf8');
console.log('Wrote', outPath);
