/*
 * Regenerate treasures-of-aztec/assets/imports/scene/main.fire from the compiled
 * bundle assets/json/main/01e04afe0.c86cb.json (Cocos Creator 2.4 packed scene).
 *
 * The packed scene lives in instance #25. This script reproduces the exact node
 * tree, components, transforms and asset references decoded from that bundle.
 */
const fs = require('fs');
const path = require('path');

const SCENE_UUID = 'b33a6876-80bc-40a3-a9ef-36b7237c3558';
const CANVAS_ID = 'a3npLtvNVMjKcHYAoYJvph';

// --- asset uuids (source uuids, dashed) decoded from the bundle uuid pool ---
const U = {
  mat_ibvfx: '0a417696-674c-49c8-8a8b-a386ad68d79f',  // u0
  sf_ibvfx: '73a2d00c-7c65-417c-8b78-3afbe1d81604',   // u1
  clip_ibvfx_default: 'a23643bf-5239-44dc-a6cc-6bee4f899e0d', // u2
  clip_ibvfx: '55bb72cb-508d-4540-a164-98a644d8fb34', // u3
  mat_default: 'eca5d2f2-8ef6-41c2-bbe6-f9c79d09c432',// u4
  sf_glow1: '3642dfbc-583d-4dda-a1eb-8934ef1e0790',   // u5
  mat_glow2: '6ab70766-1ca0-4081-af78-6d997b2066d9',  // u6
  sf_glow2: 'e531b7cb-0b1e-44a3-a6c9-9c95c80bc79b',   // u7
  clip_glow_default: '9627f4a7-d0b1-4eea-a78d-632b5842725e', // u8
  clip_glow: '74664a94-fbf8-47a5-9d42-e91f2d88bc90',  // u9
};

const out = [];
const push = (o) => { out.push(o); return out.length - 1; };

const color = () => ({ __type__: 'cc.Color', r: 255, g: 255, b: 255, a: 255 });
const size = (w, h) => ({ __type__: 'cc.Size', width: w, height: h });
const vec2 = (x, y) => ({ __type__: 'cc.Vec2', x, y });
const vec3 = (x, y, z) => ({ __type__: 'cc.Vec3', x, y, z });
const trs = (arr) => ({ __type__: 'TypedArray', ctor: 'Float64Array', array: arr });
const id0 = () => trs([0, 0, 0, 0, 0, 0, 1, 1, 1, 1]);

// ---- node descriptors (decoded from instance #25) ----
// fields: name, cs:[w,h], anchor:[x,y], trs:[...], euler:z, is3d, children:[...], comps:builder
function N(opts) { return opts; }

const tree = {
  name: 'Canvas', cs: [1080, 2340], trs: [540, 1170, 0, 0, 0, 0, 1, 1, 1, 1], _id: CANVAS_ID,
  comps: 'canvas',
  children: [
    N({ name: 'Main Camera', is3d: true, comps: 'camera' }),
    N({ name: 'ui_holder' }),
    N({ name: 'env_ambient_holder', children: [
      N({ name: 'ib_vfx_j_sprite', cs: [432, 240], anchor: [0.5, 1], trs: [0, 1170, 0, 0, 0, 0, 1, 2.5, 2.5, 1], comps: 'ibvfx' }),
    ] }),
    N({ name: 'slow_drop_holder' }),
    N({ name: 'slot_holder', children: [
      N({ name: 'slot_components', cs: [1080, 910], trs: [0, 365, 0, 0, 0, 0, 1, 1, 1, 1], children: [
        N({ name: 'train_slot_reel_holder', cs: [150, 710], trs: [0, 373, 0, 0, 0, -0.7071067811865475, 0.7071067811865476, 1, 1, 1], euler: -90 }),
        N({ name: 'slot_reel_holder', cs: [1080, 750], trs: [0, -85, 0, 0, 0, 0, 1, 1, 1, 1] }),
      ] }),
    ] }),
    N({ name: 'train_foreground_holder' }),
    N({ name: 'win_ways_holder' }),
    N({ name: 'sym_overlay_effect_holder', trs: [0, 365, 0, 0, 0, 0, 1, 1, 1, 1] }),
    N({ name: 'train_foreground_mask_holder' }),
    N({ name: 'slow_drop_black_mask_holder' }),
    N({ name: 'scatter_fast_spin_effect_holder', trs: [0, 278, 0, 0, 0, 0, 1, 1, 1, 1] }),
    N({ name: 'sym_most_overlay_holder', trs: [0, 365, 0, 0, 0, 0, 1, 1, 1, 1] }),
    N({ name: 'collapse_slot_effect_holder' }),
    N({ name: 'env_glow_holder', trs: [-540, 1170, 0, 0, 0, 0, 1, 1, 1, 1], comps: 'glowanim', children: [
      N({ name: 'env_glow_1_sprite', cs: [213, 167], trs: [28, 142, 0, 0, 0, 0.414693242656239, 0.9099612708765432, 3.18, 15.76, 1], euler: 49, comps: 'glow1' }),
      N({ name: 'env_glow_2_sprite', cs: [213, 167], trs: [28, 142, 0, 0, 0, 0.4383711467890774, 0.898794046299167, 3.18, 15.76, 1], euler: 52, comps: 'glow2' }),
    ] }),
    N({ name: 'click_area_holder', cs: [1080, 910], trs: [0, 365, 0, 0, 0, 0, 1, 1, 1, 1] }),
    N({ name: 'click_effect_holder', trs: [0, 365, 0, 0, 0, 0, 1, 1, 1, 1] }),
    N({ name: 'free_spin_multiplier_holder' }),
    N({ name: 'feature_buy_holder' }),
    N({ name: 'infoboard_holder' }),
    N({ name: 'symbol_payout_tint_holder', trs: [0, 365, 0, 0, 0, 0, 1, 1, 1, 1] }),
    N({ name: 'symbol_payout_item_holder', trs: [0, 365, 0, 0, 0, 0, 1, 1, 1, 1] }),
    N({ name: 'spin_button_holder' }),
    N({ name: 'free_spin_holder' }),
    N({ name: 'setting_menu_holder', cs: [1080, 0], trs: [0, -870, 0, 0, 0, 0, 1, 1, 1, 1] }),
    N({ name: 'setting_menu_footer_holder', cs: [1080, 0], trs: [0, -955, 0, 0, 0, 0, 1, 1, 1, 1] }),
    N({ name: 'feature_buy_message_box_holder' }),
    N({ name: 'big_win_holder' }),
    N({ name: 'bonus_loading_holder' }),
    N({ name: 'total_win_holder' }),
  ],
};

// reserve ids: 0 SceneAsset, 1 Scene, 2 Canvas
const sceneAssetId = 0, sceneId = 1;
out.push(null, null); // placeholders for 0,1

// node name -> id (filled while building nodes)
const nodeId = {};
const pendingComps = []; // {nodeIndex, kind, node}

function buildNode(desc, parentId) {
  const self = { __type__: 'cc.Node' };
  const myId = push(self);
  nodeId[desc.name] = myId;

  const childIds = (desc.children || []).map((c) => buildNode(c, myId));

  self._name = desc.name;
  self._objFlags = 0;
  self._parent = { __id__: parentId };
  self._children = childIds.map((i) => ({ __id__: i }));
  self._active = true;
  self._components = []; // filled later
  self._prefab = null;
  self._opacity = 255;
  self._color = color();
  self._contentSize = size((desc.cs || [0, 0])[0], (desc.cs || [0, 0])[1]);
  self._anchorPoint = vec2((desc.anchor || [0.5, 0.5])[0], (desc.anchor || [0.5, 0.5])[1]);
  self._trs = trs(desc.trs || [0, 0, 0, 0, 0, 0, 1, 1, 1, 1]);
  self._eulerAngles = vec3(0, 0, desc.euler || 0);
  self._skewX = 0;
  self._skewY = 0;
  self._is3DNode = !!desc.is3d;
  self._groupIndex = 0;
  self.groupIndex = 0;
  self._id = desc._id || '';

  if (desc.comps) pendingComps.push({ nodeIndex: myId, kind: desc.comps });
  return myId;
}

// Canvas is the root content node under the Scene
const canvasId = buildNode(tree, sceneId);

// ---- components ----
function addComp(nodeIndex, comp) {
  const cid = push(comp);
  out[nodeIndex]._components.push({ __id__: cid });
  return cid;
}

function spriteComp(nodeIndex, { sizeMode, trimmed, dst, materials, spriteFrame }) {
  return {
    __type__: 'cc.Sprite', _name: '', _objFlags: 0,
    node: { __id__: nodeIndex }, _enabled: true,
    _materials: materials.map((u) => ({ __uuid__: u })),
    _srcBlendFactor: 770, _dstBlendFactor: dst,
    _spriteFrame: spriteFrame ? { __uuid__: spriteFrame } : null,
    _type: 0, _sizeMode: sizeMode, _fillType: 0,
    _fillCenter: vec2(0, 0), _fillStart: 0, _fillRange: 0,
    _isTrimmedMode: trimmed, _atlas: null, _id: '',
  };
}

function animComp(nodeIndex, { defaultClip, clips }) {
  return {
    __type__: 'cc.Animation', _name: '', _objFlags: 0,
    node: { __id__: nodeIndex }, _enabled: true,
    _defaultClip: { __uuid__: defaultClip },
    _clips: clips.map((u) => ({ __uuid__: u })),
    playOnLoad: true, _id: '',
  };
}

for (const pc of pendingComps) {
  const ni = pc.nodeIndex;
  if (pc.kind === 'camera') {
    addComp(ni, {
      __type__: 'cc.Camera', _name: '', _objFlags: 0, node: { __id__: ni }, _enabled: true,
      _cullingMask: 4294967295, _clearFlags: 7,
      _backgroundColor: { __type__: 'cc.Color', r: 0, g: 0, b: 0, a: 255 },
      _depth: -1, _zoomRatio: 1, _targetTexture: null, _fov: 60, _orthoSize: 10,
      _nearClip: 1, _farClip: 4096, _ortho: true,
      _rect: { __type__: 'cc.Rect', x: 0, y: 0, width: 1, height: 1 },
      _renderStages: 1, _alignWithScreen: true, _id: '',
    });
  } else if (pc.kind === 'ibvfx') {
    addComp(ni, spriteComp(ni, { sizeMode: 2, trimmed: false, dst: 771, materials: [U.mat_ibvfx], spriteFrame: U.sf_ibvfx }));
    addComp(ni, animComp(ni, { defaultClip: U.clip_ibvfx_default, clips: [U.clip_ibvfx] }));
  } else if (pc.kind === 'glowanim') {
    addComp(ni, animComp(ni, { defaultClip: U.clip_glow_default, clips: [U.clip_glow] }));
  } else if (pc.kind === 'glow1') {
    addComp(ni, spriteComp(ni, { sizeMode: 2, trimmed: false, dst: 1, materials: [U.mat_default], spriteFrame: U.sf_glow1 }));
  } else if (pc.kind === 'glow2') {
    addComp(ni, spriteComp(ni, { sizeMode: 2, trimmed: false, dst: 1, materials: [U.mat_glow2], spriteFrame: U.sf_glow2 }));
  }
}

// ---- Canvas own components: cc.Canvas, b06b controller, 41f2 script, cc.Widget ----
const clickAreaId = nodeId['click_area_holder'];

// cc.Canvas
const canvasComp = addComp(canvasId, {
  __type__: 'cc.Canvas', _name: '', _objFlags: 0, node: { __id__: canvasId }, _enabled: true,
  _designResolution: size(1080, 2340), _fitWidth: true, _fitHeight: false, _id: '',
});

// b06b controller (node, clickAreaNode, sceneNode=SceneNodeBundle data)
const b06bComp = push({}); // reserve so SceneNodeBundle id comes after, then wire
// SceneNodeBundle data object (plain serializable class, holds node refs)
const bundle = {
  __type__: 'SceneNodeBundle', _name: '', _objFlags: 0,
  clickEffectHolder: { __id__: nodeId['click_effect_holder'] },
  slotHolder: { __id__: nodeId['slot_reel_holder'] },
  spinButtonHolder: { __id__: nodeId['spin_button_holder'] },
  settingMenuHolder: { __id__: nodeId['setting_menu_holder'] },
  settingMenuFooterHolder: { __id__: nodeId['setting_menu_footer_holder'] },
  horizontalSlotHolder: { __id__: nodeId['train_slot_reel_holder'] },
  freeSpinHolder: { __id__: nodeId['free_spin_holder'] },
  freeSpinMultiplierHolder: { __id__: nodeId['free_spin_multiplier_holder'] },
  bigWinHolder: { __id__: nodeId['big_win_holder'] },
  infoboardHolder: { __id__: nodeId['infoboard_holder'] },
  symOverlayEffectHolder: { __id__: nodeId['sym_overlay_effect_holder'] },
  symMostOverlayHolder: { __id__: nodeId['sym_most_overlay_holder'] },
  totalWinHolder: { __id__: nodeId['total_win_holder'] },
  bonusLoadingHolder: { __id__: nodeId['bonus_loading_holder'] },
  symbolPayoutTintHolder: { __id__: nodeId['symbol_payout_tint_holder'] },
  symbolPayoutItemHolder: { __id__: nodeId['symbol_payout_item_holder'] },
  featureBuyHolder: { __id__: nodeId['feature_buy_holder'] },
  featureBuyMessageBoxHolder: { __id__: nodeId['feature_buy_message_box_holder'] },
  winWaysHolder: { __id__: nodeId['win_ways_holder'] },
  uiHolder: { __id__: nodeId['ui_holder'] },
  slowDropEffectHolder: { __id__: nodeId['slow_drop_holder'] },
  freespinMultiplierHolder: { __id__: nodeId['free_spin_multiplier_holder'] },
  trainForegroundHolder: { __id__: nodeId['train_foreground_holder'] },
  scatterFastSpinEffectHolder: { __id__: nodeId['scatter_fast_spin_effect_holder'] },
  collapseSlotEffectHolder: { __id__: nodeId['collapse_slot_effect_holder'] },
  trainForegroundMaskHolder: { __id__: nodeId['train_foreground_mask_holder'] },
  slowDropBlackMaskHolder: { __id__: nodeId['slow_drop_black_mask_holder'] },
  _id: '',
};
const bundleId = push(bundle);
out[b06bComp] = {
  __type__: 'b06b83mz/RF5r9RRsFmk0s+', _name: '', _objFlags: 0,
  node: { __id__: canvasId }, _enabled: true,
  clickAreaNode: { __id__: clickAreaId },
  sceneNode: { __id__: bundleId },
  _id: '',
};
out[canvasId]._components.push({ __id__: b06bComp });

// 41f2 script
const scriptComp = addComp(canvasId, {
  __type__: '41f21mebXZHTrPLz4VpCA9S', _name: '', _objFlags: 0, node: { __id__: canvasId }, _enabled: true, _id: '',
});

// cc.Widget (stretch all, margins 0)
const widgetComp = addComp(canvasId, {
  __type__: 'cc.Widget', _name: '', _objFlags: 0, node: { __id__: canvasId }, _enabled: true,
  alignMode: 1, _target: null, _alignFlags: 45,
  _left: 0, _right: 0, _top: 0, _bottom: 0, _verticalCenter: 0, _horizontalCenter: 0,
  _isAbsLeft: true, _isAbsRight: true, _isAbsTop: true, _isAbsBottom: true,
  _isAbsHorizontalCenter: true, _isAbsVerticalCenter: true,
  _originalWidth: 0, _originalHeight: 0, _id: '',
});

// keep canvas component ordering: Canvas, b06b, 41f2, Widget
out[canvasId]._components = [
  { __id__: canvasComp }, { __id__: b06bComp }, { __id__: scriptComp }, { __id__: widgetComp },
];

// ---- SceneAsset (0) and Scene (1) ----
out[sceneAssetId] = {
  __type__: 'cc.SceneAsset', _name: '', _objFlags: 0, _native: '',
  scene: { __id__: sceneId },
};
out[sceneId] = {
  __type__: 'cc.Scene', _objFlags: 0, _parent: null,
  _children: [{ __id__: canvasId }], _active: false, _components: [], _prefab: null,
  _opacity: 255, _color: color(), _contentSize: size(0, 0), _anchorPoint: vec2(0, 0),
  _trs: id0(), _is3DNode: true, _groupIndex: 0, groupIndex: 0,
  autoReleaseAssets: false, _id: SCENE_UUID,
};

const target = path.resolve(__dirname, '../treasures-of-aztec/assets/imports/scene/main.fire');
fs.writeFileSync(target, JSON.stringify(out, null, 2) + '\n');
console.log('Wrote', target, 'with', out.length, 'objects.');
