/**
 * Builds treasures-of-aztec/assets/lib/click_effect/prefab/click_effect_layer.prefab
 * from packed import JSON 055d39b42.1030e.json (same content as ai-agent raw import path).
 */
const fs = require('fs');
const path = require('path');

const repoRoot = path.join(__dirname, '..');
const defaultPack = path.join(repoRoot, 'assets/json/resources/055d39b42.1030e.json');
const packPath = fs.existsSync(defaultPack)
  ? defaultPack
  : '/Users/gyjynn/Documents/GitHub/ai-agent/raw/assets/resources/import/05/055d39b42.1030e.json';

const outPath = path.join(
  repoRoot,
  'treasures-of-aztec/assets/lib/click_effect/prefab/click_effect_layer.prefab'
);

if (!fs.existsSync(packPath)) {
  console.error('Pack not found:', packPath);
  process.exit(1);
}

const M = 'eca5d2f2-8ef6-41c2-bbe6-f9c79d09c432';
const ATLAS = '08da8634-aa94-4c4b-a7d3-49c6b32e395b';
const CLIP = '6467dc33-a66b-4fdc-8232-3560272179ba';
const SF = {
  flash: '4edb0d74-1cd8-4b4a-8122-d73704360a32',
  clickA: '09230bae-cb57-4214-a66d-5c808bcd6a15',
  clickB: '169a20c6-e6a2-409b-b3b1-cdb46be0d77e',
  clickC: '3eba414c-2277-40f6-a1cd-5d66520c8509',
};

const vec2 = (x, y) => ({ __type__: 'cc.Vec2', x, y });
const vec3 = (x, y, z) => ({ __type__: 'cc.Vec3', x, y, z });
const size = (w, h) => ({ __type__: 'cc.Size', width: w, height: h });
const trs = (a) => ({
  __type__: 'TypedArray',
  ctor: 'Float64Array',
  array: [...a],
});

/** Indices __id__ — keep in sync with pack hierarchy */
const I = {
  prefab: 0,
  root: 1,
  clickEffect: 2,
  flashSprite: 3,
  clickA: 4,
  clickB: 5,
  clickC: 6,
  prefabInfo: 7,
  widget: 8,
  layerScript: 9,
  anim: 10,
  spFlash: 11,
  spA: 12,
  spB: 13,
  spC: 14,
};

function sprite(nodeId, frameUuid, sizeMode, trimmed) {
  return {
    __type__: 'cc.Sprite',
    _name: '',
    _objFlags: 0,
    node: { __id__: nodeId },
    _enabled: true,
    _materials: [{ __uuid__: M }],
    _srcBlendFactor: 770,
    _dstBlendFactor: 771,
    _spriteFrame: { __uuid__: frameUuid },
    _type: 0,
    _sizeMode: sizeMode,
    _fillType: 0,
    _fillCenter: vec2(0, 0),
    _fillStart: 0,
    _fillRange: 0,
    _isTrimmedMode: trimmed,
    _atlas: { __uuid__: ATLAS },
    _id: '',
  };
}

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
  _name: 'click_effect_layer',
  _objFlags: 0,
  _parent: null,
  _children: [{ __id__: I.clickEffect }, { __id__: I.flashSprite }],
  _active: true,
  _components: [{ __id__: I.widget }, { __id__: I.layerScript }],
  _prefab: { __id__: I.prefabInfo },
  _opacity: 255,
  _color: { __type__: 'cc.Color', r: 255, g: 255, b: 255, a: 255 },
  _contentSize: size(540, 1170),
  _anchorPoint: vec2(0.5, 0.5),
  _trs: trs([540, 1170, 0, 0, 0, 0, 1, 1, 1, 1]),
  _eulerAngles: vec3(0, 0, 0),
  _skewX: 0,
  _skewY: 0,
  _is3DNode: false,
  _groupIndex: 0,
  groupIndex: 0,
  _id: '',
};

out[I.clickEffect] = {
  __type__: 'cc.Node',
  _name: 'click_effect',
  _objFlags: 0,
  _parent: { __id__: I.root },
  _children: [{ __id__: I.clickA }, { __id__: I.clickB }, { __id__: I.clickC }],
  _active: true,
  _components: [{ __id__: I.anim }],
  _prefab: { __id__: I.prefabInfo },
  _opacity: 255,
  _color: { __type__: 'cc.Color', r: 255, g: 255, b: 255, a: 255 },
  _contentSize: size(196, 196),
  _anchorPoint: vec2(0.5, 0.5),
  _trs: trs([300, 923, 0, 0, 0, 0, 1, 1, 1, 1]),
  _eulerAngles: vec3(0, 0, 0),
  _skewX: 0,
  _skewY: 0,
  _is3DNode: false,
  _groupIndex: 0,
  groupIndex: 0,
  _id: '',
};

out[I.flashSprite] = {
  __type__: 'cc.Node',
  _name: 'flash_sprite',
  _objFlags: 0,
  _parent: { __id__: I.root },
  _children: [],
  _active: true,
  _components: [{ __id__: I.spFlash }],
  _prefab: { __id__: I.prefabInfo },
  _opacity: 128,
  _color: { __type__: 'cc.Color', r: 255, g: 255, b: 255, a: 255 },
  _contentSize: size(200, 200),
  _anchorPoint: vec2(0.5, 0.5),
  _trs: trs([0, -100, 0, 0, 0, 0, 1, 0, 0, 1]),
  _eulerAngles: vec3(0, 0, 0),
  _skewX: 0,
  _skewY: 0,
  _is3DNode: false,
  _groupIndex: 0,
  groupIndex: 0,
  _id: '',
};

out[I.clickA] = {
  __type__: 'cc.Node',
  _name: 'ClickA',
  _objFlags: 0,
  _parent: { __id__: I.clickEffect },
  _children: [],
  _active: true,
  _components: [{ __id__: I.spA }],
  _prefab: { __id__: I.prefabInfo },
  _opacity: 255,
  _color: { __type__: 'cc.Color', r: 255, g: 255, b: 255, a: 255 },
  _contentSize: size(198, 198),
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

out[I.clickB] = {
  __type__: 'cc.Node',
  _name: 'ClickB',
  _objFlags: 0,
  _parent: { __id__: I.clickEffect },
  _children: [],
  _active: true,
  _components: [{ __id__: I.spB }],
  _prefab: { __id__: I.prefabInfo },
  _opacity: 255,
  _color: { __type__: 'cc.Color', r: 255, g: 255, b: 255, a: 255 },
  _contentSize: size(170, 170),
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

out[I.clickC] = {
  __type__: 'cc.Node',
  _name: 'ClickC',
  _objFlags: 0,
  _parent: { __id__: I.clickEffect },
  _children: [],
  _active: true,
  _components: [{ __id__: I.spC }],
  _prefab: { __id__: I.prefabInfo },
  _opacity: 255,
  _color: { __type__: 'cc.Color', r: 255, g: 255, b: 255, a: 255 },
  _contentSize: size(192, 192),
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

out[I.prefabInfo] = {
  __type__: 'cc.PrefabInfo',
  root: { __id__: 1 },
  asset: { __id__: 0 },
  fileId: '',
  sync: false,
};

out[I.widget] = {
  __type__: 'cc.Widget',
  _name: '',
  _objFlags: 0,
  node: { __id__: I.root },
  _enabled: true,
  alignMode: 0,
  _target: null,
  _alignFlags: 20,
  _left: 0,
  _right: 0,
  _top: 0,
  _bottom: 1170,
  _horizontalCenter: 0,
  _verticalCenter: 0,
  _isAbsLeft: true,
  _isAbsRight: true,
  _isAbsTop: true,
  _isAbsBottom: true,
  _isAbsHorizontalCenter: true,
  _isAbsVerticalCenter: true,
  _originalWidth: 0,
  _originalHeight: 0,
  _id: '',
};

out[I.layerScript] = {
  __type__: '9c1bbOo47dBVKQhy7Uc4JE2',
  _name: '',
  _objFlags: 0,
  node: { __id__: I.root },
  flashSpriteNode: { __id__: I.flashSprite },
  clickEffectNode: { __id__: I.clickEffect },
};

out[I.anim] = {
  __type__: 'cc.Animation',
  _name: '',
  _objFlags: 0,
  node: { __id__: I.clickEffect },
  _enabled: true,
  _defaultClip: { __uuid__: CLIP },
  _clips: [{ __uuid__: CLIP }],
  playOnLoad: false,
  _id: '',
};

out[I.spFlash] = sprite(I.flashSprite, SF.flash, 2, false);
out[I.spA] = sprite(I.clickA, SF.clickA, 1, false);
out[I.spB] = sprite(I.clickB, SF.clickB, 1, false);
out[I.spC] = sprite(I.clickC, SF.clickC, 1, false);

const N = 15;
if (out.length !== N) throw new Error(`Expected ${N} objects, got ${out.length}`);

fs.writeFileSync(outPath, JSON.stringify(out, null, 2) + '\n', 'utf8');
console.log('Wrote', outPath, 'from', packPath, 'objects', out.length);
