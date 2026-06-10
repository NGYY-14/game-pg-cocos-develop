/**
 * Builds treasures-of-aztec/assets/prefab/main_train_foreground_controller.prefab from
 * assets/json/resources/031873186.00490.json (ai-agent mirror path supported).
 *
 * Hierarchy (from pool §data[5]): root → [train_mask_holder, top_bg_bns_bg_right_sprite];
 * train_mask_holder → [train_foreground_sprite, top_bg_bns_bg_left_sprite].
 */
const fs = require('fs');
const path = require('path');

const repoRoot = path.join(__dirname, '..');
const defaultPack = path.join(repoRoot, 'assets/json/resources/031873186.00490.json');
const aiPack =
  '/Users/gyjynn/Documents/GitHub/ai-agent/raw/assets/resources/import/03/031873186.00490.json';
const packPath = fs.existsSync(defaultPack)
  ? defaultPack
  : fs.existsSync(aiPack)
    ? aiPack
    : null;

const outPath = path.join(
  repoRoot,
  'treasures-of-aztec/assets/prefab/main_train_foreground_controller.prefab'
);

if (!packPath || !fs.existsSync(packPath)) {
  console.error('Pack not found');
  process.exit(1);
}

const M = 'eca5d2f2-8ef6-41c2-bbe6-f9c79d09c432';
/** top_bg.plist */
const ATLAS = '1c1ee9ae-75b7-4d62-97cd-1f2539a69906';

const FRAME = {
  main: 'e496fa50-317a-43ab-b339-e83f6bf07a07',
  bnsLeft: '7fbacc7e-fc10-4235-a02d-2a4a1b2ea18e',
  bnsRight: '9d48ebbd-d30c-485b-bb75-6a61994defbd',
};

const vec2 = (x, y) => ({ __type__: 'cc.Vec2', x, y });
const vec3 = (x, y, z) => ({ __type__: 'cc.Vec3', x, y, z });
const sz = (w, h) => ({ __type__: 'cc.Size', width: w, height: h });
const trs = (a) => ({
  __type__: 'TypedArray',
  ctor: 'Float64Array',
  array: [...a],
});

const I = {
  prefab: 0,
  root: 1,
  maskHolder: 2,
  fgNode: 3,
  leftNode: 4,
  rightNode: 5,
  prefabInfo: 6,
  script: 7,
  spFg: 8,
  spLeft: 9,
  spRight: 10,
};

function makeSprite(nodeId, frameUuid, sizeMode) {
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
    _isTrimmedMode: false,
    _atlas: { __uuid__: ATLAS },
    _id: '',
  };
}

function nodeBase({
  id,
  name,
  parentId,
  childIds,
  compIds,
  contentSize,
  anchor,
  transform,
}) {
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
    _color: { __type__: 'cc.Color', r: 255, g: 255, b: 255, a: 255 },
    _contentSize: sz(contentSize.width, contentSize.height),
    _anchorPoint: vec2(anchor.x, anchor.y),
    _trs: trs(transform),
    _eulerAngles: vec3(0, 0, 0),
    _skewX: 0,
    _skewY: 0,
    _is3DNode: false,
    _groupIndex: 0,
    groupIndex: 0,
    _id: '',
  };
}

const out = [];

out[I.prefab] = {
  __type__: 'cc.Prefab',
  _name: '',
  _objFlags: 0,
  _native: '',
  data: { __id__: I.root },
  optimizationPolicy: 0,
  asyncLoadAssets: false,
  readonly: false,
};

out[I.root] = nodeBase({
  id: I.root,
  name: 'main_train_foreground_controller',
  parentId: null,
  childIds: [I.maskHolder, I.rightNode],
  compIds: [I.script],
  contentSize: { width: 0, height: 0 },
  anchor: { x: 0.5, y: 0.5 },
  transform: [0, 0, 0, 0, 0, 0, 1, 1, 1, 1],
});

out[I.maskHolder] = nodeBase({
  id: I.maskHolder,
  name: 'train_mask_holder',
  parentId: I.root,
  childIds: [I.fgNode, I.leftNode],
  compIds: [],
  contentSize: { width: 0, height: 0 },
  anchor: { x: 0.5, y: 0.5 },
  transform: [0, 0, 0, 0, 0, 0, 1, 1, 1, 1],
});

out[I.fgNode] = nodeBase({
  id: I.fgNode,
  name: 'train_foreground_sprite',
  parentId: I.maskHolder,
  childIds: [],
  compIds: [I.spFg],
  contentSize: { width: 756, height: 235 },
  anchor: { x: 0.5, y: 0.5 },
  transform: [0, 785, 0, 0, 0, 0, 1, 1.43, 1.43, 1],
});

out[I.leftNode] = nodeBase({
  id: I.leftNode,
  name: 'top_bg_bns_bg_left_sprite',
  parentId: I.maskHolder,
  childIds: [],
  compIds: [I.spLeft],
  contentSize: { width: 135, height: 132 },
  anchor: { x: 0, y: 0.5 },
  transform: [-540.5, 742.7, 0, 0, 0, 0, 1, 1.43, 1.43, 1],
});

out[I.rightNode] = nodeBase({
  id: I.rightNode,
  name: 'top_bg_bns_bg_right_sprite',
  parentId: I.root,
  childIds: [],
  compIds: [I.spRight],
  contentSize: { width: 135, height: 134 },
  anchor: { x: 1, y: 0.5 },
  transform: [540.5, 743, 0, 0, 0, 0, 1, 1.43, 1.43, 1],
});

out[I.prefabInfo] = {
  __type__: 'cc.PrefabInfo',
  root: { __id__: I.root },
  asset: { __id__: I.prefab },
  fileId: '',
  sync: false,
};

out[I.script] = {
  __type__: '85552AalXpCKYo/4y8DPMkX',
  _name: '',
  _objFlags: 0,
  node: { __id__: I.root },
  trainMaskHolder: { __id__: I.maskHolder },
};

out[I.spFg] = makeSprite(I.fgNode, FRAME.main, 2);
out[I.spLeft] = makeSprite(I.leftNode, FRAME.bnsLeft, 2);
out[I.spRight] = makeSprite(I.rightNode, FRAME.bnsRight, 2);

const N = 11;
if (out.length !== N) throw new Error(`Expected ${N} objects, got ${out.length}`);

fs.writeFileSync(outPath, JSON.stringify(out, null, 2) + '\n', 'utf8');
console.log('Wrote', outPath, '(', out.length, 'objects ) from', packPath);
