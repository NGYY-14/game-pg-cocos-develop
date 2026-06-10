/**
 * Builds treasures-of-aztec/assets/prefab/symbol_payout_controller.prefab from
 * assets/json/resources/09e1d97b6.0ec59.json (pools for symbol_pop_out_item, controller, pop_out_tint).
 */
const fs = require('fs');
const path = require('path');

const repoRoot = path.join(__dirname, '..');
const packPath = path.join(repoRoot, 'assets/json/resources/09e1d97b6.0ec59.json');
const outPath = path.join(repoRoot, 'treasures-of-aztec/assets/prefab/symbol_payout_controller.prefab');

const M = 'eca5d2f2-8ef6-41c2-bbe6-f9c79d09c432';
const ATLAS_SETTINGS = '0faaccca-6fac-4ade-bb41-12cc50ba1535';
const ATLAS_TEXT = '1f3e5eec-5332-47b2-b48b-bba1c6a671ca';
const SF = {
  digit: '4717e15a-f530-4fd3-a640-710af5070065',
  particle: '0907540c-4e06-4ac7-ab48-2a9a898dbfd8',
  payoutWindow: '8aa3e252-1c4c-43c2-b05d-88c8ce15af5a',
};

const data = JSON.parse(fs.readFileSync(packPath, 'utf8'));
const popPool = data[5][0][0];
const tintEntry = data[5][2][0][1];

function poolEntry(pi) {
  return popPool[pi];
}

function getTrs(pi) {
  const e = poolEntry(pi);
  if (!Array.isArray(e)) return [0, 0, 0, 0, 0, 0, 1, 1, 1, 1];
  for (let i = e.length - 1; i >= 0; i--) {
    const v = e[i];
    if (Array.isArray(v) && v.length === 10 && typeof v[0] === 'number') return v;
  }
  return [0, 0, 0, 0, 0, 0, 1, 1, 1, 1];
}

function getSize(pi) {
  const e = poolEntry(pi);
  for (const v of e) {
    if (Array.isArray(v) && v[0] === 5 && typeof v[1] === 'number') return { width: v[1], height: v[2] };
  }
  return { width: 0, height: 0 };
}

function packedColor(n) {
  const u = n >>> 0;
  return { __type__: 'cc.Color', a: (u >>> 24) & 0xff, r: (u >>> 16) & 0xff, g: (u >>> 8) & 0xff, b: u & 0xff };
}

const size = (w, h) => ({ __type__: 'cc.Size', width: w, height: h });
const vec2 = (x, y) => ({ __type__: 'cc.Vec2', x, y });
const vec3 = (x, y, z) => ({ __type__: 'cc.Vec3', x, y, z });
const trs = (a) => ({
  __type__: 'TypedArray',
  ctor: 'Float64Array',
  array: [...a],
});

function e13Tuple(pi) {
  const e = poolEntry(pi);
  for (const v of e) {
    if (Array.isArray(v) && v[0] === 3) return v;
    if (Array.isArray(v) && v.length && Array.isArray(v[0]) && v[0][0] === 3) return v[0];
  }
  return null;
}

function makeE13(nodeId, nhId, nsId, pi) {
  const t = e13Tuple(pi);
  const k =
    t[4] == null ? { __uuid__: SF.digit } : typeof t[4] === 'string' ? { __uuid__: t[4] } : t[4];
  return {
    __type__: 'e13cc9FLShL66GevrFVSv5p',
    _name: '',
    _objFlags: 0,
    node: { __id__: nodeId },
    maxContainerSize: t[1],
    enableComma: t[2],
    enableDecimal: t[3],
    kSprite: k,
    nodeNumberWidth: t[5],
    nodeNumberY: 0,
    nodeNumberScale: t[6],
    commaWidth: t[7],
    commaScale: t[8],
    decimalWidth: t[9],
    decimalScale: t[10],
    decimalNumberWidth: t[11],
    decimalNumberY: t[12],
    decimalNumberScale: t[13],
    multiplySpriteWidth: t[14],
    multiplySpriteY: 0,
    multiplySpriteScale: t[15],
    layoutSpacingX: t[16],
    blurScale: t[17],
    spriteColor: t[18],
    enablePrefixNumber: true,
    numberContainer: { __id__: nhId },
    numberSprite: { __id__: nsId },
    _id: '',
  };
}

/** type-2 label strip: tuple [[4,0,false,-43,[9],10]] */
function type2SpriteTuple(pi) {
  const e = poolEntry(pi);
  for (const v of e) {
    if (Array.isArray(v) && v[0] === 4) return v;
  }
  return null;
}

function makeSprite(nodeId, frameUuid, atlasUuid, dst, sizeMode) {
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
    _sizeMode: sizeMode,
    _fillType: 0,
    _fillCenter: vec2(0, 0),
    _fillStart: 0,
    _fillRange: 0,
    _isTrimmedMode: false,
    _atlas: { __uuid__: atlasUuid },
    _id: '',
  };
}

function makeNode(id, name, parentId, childIds, compIds, pi, opts = {}) {
  const sz = opts.size != null ? opts.size : getSize(pi);
  const tr = opts.trs != null ? opts.trs : getTrs(pi);
  const col = opts.color || { __type__: 'cc.Color', r: 255, g: 255, b: 255, a: 255 };
  return {
    __type__: 'cc.Node',
    _name: name,
    _objFlags: 0,
    _parent: parentId == null ? null : { __id__: parentId },
    _children: childIds.map((c) => ({ __id__: c })),
    _active: opts.active !== undefined ? opts.active : true,
    _components: compIds.map((c) => ({ __id__: c })),
    _prefab: { __id__: I.prefabInfo },
    _opacity: opts.opacity != null ? opts.opacity : 255,
    _color: col,
    _contentSize: size(sz.width, sz.height),
    _anchorPoint: vec2(opts.ax != null ? opts.ax : 0.5, opts.ay != null ? opts.ay : 0.5),
    _trs: trs(tr),
    _eulerAngles: vec3(0, 0, 0),
    _skewX: 0,
    _skewY: 0,
    _is3DNode: false,
    _groupIndex: 0,
    groupIndex: 0,
    _id: '',
  };
}

function makeLayoutFromPool(nodeId, layoutEntryPi) {
  const e = poolEntry(layoutEntryPi);
  const ls = e[e.length - 1];
  const nums = e.slice(1, 9);
  return {
    __type__: 'cc.Layout',
    _name: '',
    _objFlags: 0,
    node: { __id__: nodeId },
    _enabled: true,
    _layoutSize: size(ls[1], ls[2]),
    _resize: nums[0],
    _N$layoutType: nums[1],
    _N$cellSize: size(40, 40),
    _N$startAxis: 0,
    _N$paddingLeft: nums[5],
    _N$paddingRight: nums[6],
    _N$paddingTop: nums[7],
    _N$paddingBottom: nums[8],
    _N$spacingX: nums[2],
    _N$spacingY: nums[3],
    _N$verticalDirection: 1,
    _N$horizontalDirection: 0,
    _N$affectedByScale: false,
    _id: '',
  };
}

const I = {
  prefab: 0,
  root: 1,
  prefabInfo: 2,
  popOutTint: 3,
  tintSprite: 4,
  blockTint: 5,
  tempRemove: 6,
  tempSprite: 7,
  popItem: 8,
  ctrlScript: 9,
  symScript: 10,
  bg: 11,
  spBg: 12,
  B4: 13,
  e13_4: 14,
  nh4: 15,
  ns4: 16,
  spr_ns4: 17,
  payHolder: 18,
  descHold: 19,
  valHold: 20,
  labelGroups: 21,
  layoutLG: 22,
  hitGrp: 23,
  payGrp: 24,
  symHold: 25,
  sp14: 26,
  sp16: 27,
  sp17: 28,
  sp18: 29,
  B1: 30,
  e13_1: 31,
  nh1: 32,
  ns1: 33,
  spr1: 34,
  B2: 35,
  e13_2: 36,
  nh2: 37,
  ns2: 38,
  spr2: 39,
  B3: 40,
  e13_3: 41,
  nh3: 42,
  ns3: 43,
  spr3: 44,
  descText: 45,
  descLbl: 46,
  descFont: 47,
  sp14spr: 48,
  sp16spr: 49,
  sp17spr: 50,
  sp18spr: 51,
};

const EXPECTED_LEN = 52;
const out = new Array(EXPECTED_LEN);

function tintOpacityAndSize() {
  let op = 180;
  let sz = { width: 1080, height: 2340 };
  if (Array.isArray(tintEntry) && tintEntry[2] === 180) op = 180;
  if (typeof tintEntry[2] === 'number') op = tintEntry[2];
  for (const v of tintEntry) {
    if (Array.isArray(v) && v[0] === 5 && typeof v[1] === 'number') sz = { width: v[1], height: v[2] };
  }
  return { op, sz };
}

const { op: tintOp, sz: tintSz } = tintOpacityAndSize();
const tintTrs = (() => {
  for (let i = tintEntry.length - 1; i >= 0; i--) {
    const v = tintEntry[i];
    if (Array.isArray(v) && v.length === 10 && typeof v[0] === 'number') return v;
  }
  return [0, 0, 0, 0, 0, 0, 1, 1, 1, 1];
})();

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

out[I.root] = makeNode(I.root, 'symbol_payout_controller', null, [I.popOutTint, I.popItem, I.tempRemove], [I.ctrlScript], 1, {
  size: { width: 1080, height: 900 },
  trs: [0, 0, 0, 0, 0, 0, 1, 1, 1, 1],
});

out[I.prefabInfo] = {
  __type__: 'cc.PrefabInfo',
  root: { __id__: I.root },
  asset: { __id__: I.prefab },
  fileId: '',
  sync: false,
};

out[I.popOutTint] = makeNode(I.popOutTint, 'pop_out_tint', I.root, [], [I.tintSprite, I.blockTint], 1, {
  size: tintSz,
  trs: tintTrs,
  opacity: tintOp,
  color: packedColor(4278190080),
});

out[I.tintSprite] = makeSprite(I.popOutTint, SF.particle, ATLAS_SETTINGS, 771, 1);
out[I.blockTint] = {
  __type__: 'cc.BlockInputEvents',
  _name: '',
  _objFlags: 0,
  node: { __id__: I.popOutTint },
  _enabled: true,
  _id: '',
};

out[I.tempRemove] = makeNode(I.tempRemove, 'TEMP_TO_BE_REMOVE', I.root, [], [I.tempSprite], 1, {
  active: false,
  opacity: 100,
  color: packedColor(4280492968 >>> 0),
  size: { width: 1080, height: 900 },
  trs: [0, 0, 0, 0, 0, 0, 1, 1, 1, 1],
});

out[I.tempSprite] = makeSprite(I.tempRemove, SF.particle, ATLAS_SETTINGS, 771, 1);

out[I.popItem] = makeNode(I.popItem, 'symbol_pop_out_item', I.root, [I.bg, I.B4, I.payHolder], [I.symScript], 1);

out[I.ctrlScript] = {
  __type__: 'e9a85h7bjJCHYec8b0suSo3',
  _name: '',
  _objFlags: 0,
  node: { __id__: I.root },
  popOutItem: { __id__: I.popItem },
  popOutTint: { __id__: I.popOutTint },
  _id: '',
};

out[I.symScript] = {
  __type__: '6ae92h9COZH3JCshwkY70lM',
  _name: '',
  _objFlags: 0,
  node: { __id__: I.popItem },
  backgroundNode: { __id__: I.bg },
  symbolHolder: { __id__: I.symHold },
  payoutValuesHolder: { __id__: I.payHolder },
  payoutValuesLayout: { __id__: I.labelGroups },
  descriptionTextHolder: { __id__: I.descHold },
  descriptionTextNode: { __id__: I.descText },
  valuesTextHolder: { __id__: I.valHold },
  lastSymbolCountLabelNode: { __id__: I.hitGrp },
  lastPayoutValueLabelNode: { __id__: I.payGrp },
  payoutLabelNodes: [{ __id__: I.B1 }, { __id__: I.B2 }, { __id__: I.B3 }, { __id__: I.B4 }],
  _id: '',
};

out[I.bg] = makeNode(I.bg, 'background', I.popItem, [], [I.spBg], 11, { ax: 1, ay: 0.5 });

out[I.spBg] = {
  __type__: 'cc.Sprite',
  _name: '',
  _objFlags: 0,
  node: { __id__: I.bg },
  _enabled: true,
  _materials: [{ __uuid__: M }],
  _srcBlendFactor: 770,
  _dstBlendFactor: 771,
  _spriteFrame: { __uuid__: SF.payoutWindow },
  _type: 1,
  _sizeMode: 0,
  _fillType: 0,
  _fillCenter: vec2(0, 0),
  _fillStart: 0,
  _fillRange: 0,
  _isTrimmedMode: false,
  _atlas: { __uuid__: ATLAS_TEXT },
  _id: '',
};

/** B4 + e13 */
out[I.B4] = makeNode(I.B4, 'label_body_4', I.popItem, [I.nh4, I.ns4], [I.e13_4], 4);
out[I.e13_4] = makeE13(I.B4, I.nh4, I.ns4, 4);
out[I.nh4] = makeNode(I.nh4, 'number_holder', I.B4, [], [], 4, {
  size: { width: 0, height: 0 },
  trs: [0, 0, 0, 0, 0, 0, 1, 1, 1, 1],
});
out[I.ns4] = makeNode(I.ns4, 'number_sprite', I.B4, [], [I.spr_ns4], 4, {
  size: { width: 110, height: 110 },
  trs: [0, 0, 0, 0, 0, 0, 1, 1, 1, 1],
});
out[I.spr_ns4] = makeSprite(I.ns4, SF.digit, ATLAS_SETTINGS, 771, 1);

out[I.payHolder] = makeNode(I.payHolder, 'payout_value_holder', I.popItem, [I.descHold, I.valHold], [], 5);
out[I.descHold] = makeNode(I.descHold, 'description_text_holder', I.payHolder, [I.descText], [], 12);
out[I.valHold] = makeNode(I.valHold, 'values_text_holder', I.payHolder, [I.labelGroups], [], 13);
out[I.labelGroups] = makeNode(I.labelGroups, 'label_groups', I.valHold, [I.hitGrp, I.payGrp], [I.layoutLG], 7);
out[I.layoutLG] = makeLayoutFromPool(I.labelGroups, 19);

out[I.hitGrp] = makeNode(I.hitGrp, 'symbol_hit_count_label_group', I.labelGroups, [I.symHold, I.sp14, I.sp16, I.sp17], [], 2, {
  color: packedColor(4291611852 >>> 0),
});
out[I.payGrp] = makeNode(I.payGrp, 'payout_value_label_group', I.labelGroups, [I.sp18, I.B1, I.B2, I.B3], [], 3, {
  color: packedColor(4291611852 >>> 0),
});

out[I.symHold] = makeNode(I.symHold, 'symbol_holder', I.hitGrp, [], [], 15);

function makeStrip(name, parentId, nodeId, sprCompId, pi) {
  const t = type2SpriteTuple(pi);
  const dst = t && typeof t[5] === 'number' ? t[5] : 771;
  const sm = t && t[1] === 0 ? 0 : 1;
  out[nodeId] = makeNode(nodeId, name, parentId, [], [sprCompId], pi);
  out[sprCompId] = { ...makeSprite(nodeId, SF.digit, ATLAS_SETTINGS, dst, sm), _isTrimmedMode: false };
}

makeStrip('label_body_4', I.hitGrp, I.sp14, I.sp14spr, 14);
makeStrip('label_body_1', I.hitGrp, I.sp16, I.sp16spr, 16);
makeStrip('label_body_2', I.hitGrp, I.sp17, I.sp17spr, 17);
makeStrip('label_body_3', I.payGrp, I.sp18, I.sp18spr, 18);

out[I.B1] = makeNode(I.B1, 'label_body_1', I.payGrp, [I.nh1, I.ns1], [I.e13_1], 8);
out[I.e13_1] = makeE13(I.B1, I.nh1, I.ns1, 8);
out[I.nh1] = makeNode(I.nh1, 'number_holder', I.B1, [], [], 8, {
  size: { width: 0, height: 0 },
  trs: [0, 0, 0, 0, 0, 0, 1, 1, 1, 1],
});
out[I.ns1] = makeNode(I.ns1, 'number_sprite', I.B1, [], [I.spr1], 8, {
  size: { width: 110, height: 110 },
  trs: [0, 0, 0, 0, 0, 0, 1, 1, 1, 1],
});
out[I.spr1] = makeSprite(I.ns1, SF.digit, ATLAS_SETTINGS, 771, 1);

out[I.B2] = makeNode(I.B2, 'label_body_2', I.payGrp, [I.nh2, I.ns2], [I.e13_2], 9);
out[I.e13_2] = makeE13(I.B2, I.nh2, I.ns2, 9);
out[I.nh2] = makeNode(I.nh2, 'number_holder', I.B2, [], [], 9, {
  size: { width: 0, height: 0 },
  trs: [0, 0, 0, 0, 0, 0, 1, 1, 1, 1],
});
out[I.ns2] = makeNode(I.ns2, 'number_sprite', I.B2, [], [I.spr2], 9, {
  size: { width: 110, height: 110 },
  trs: [0, 0, 0, 0, 0, 0, 1, 1, 1, 1],
});
out[I.spr2] = makeSprite(I.ns2, SF.digit, ATLAS_SETTINGS, 771, 1);

out[I.B3] = makeNode(I.B3, 'label_body_3', I.payGrp, [I.nh3, I.ns3], [I.e13_3], 10);
out[I.e13_3] = makeE13(I.B3, I.nh3, I.ns3, 10);
out[I.nh3] = makeNode(I.nh3, 'number_holder', I.B3, [], [], 10, {
  size: { width: 0, height: 0 },
  trs: [0, 0, 0, 0, 0, 0, 1, 1, 1, 1],
});
out[I.ns3] = makeNode(I.ns3, 'number_sprite', I.B3, [], [I.spr3], 10, {
  size: { width: 110, height: 110 },
  trs: [0, 0, 0, 0, 0, 0, 1, 1, 1, 1],
});
out[I.spr3] = makeSprite(I.ns3, SF.digit, ATLAS_SETTINGS, 771, 1);

const descColor = packedColor(4282436863 >>> 0);
out[I.descText] = makeNode(I.descText, 'description_text', I.descHold, [I.descLbl, I.descFont], [], 6, {
  color: descColor,
  trs: [0, 0, 0, 0, 0, 0, 1, 0.9, 0.9, 1],
});
out[I.descLbl] = {
  __type__: 'cc.Label',
  _name: '',
  _objFlags: 0,
  node: { __id__: I.descText },
  _enabled: true,
  _materials: [{ __uuid__: M }],
  _srcBlendFactor: 770,
  _dstBlendFactor: 771,
  _string: '*Write Scatter Or Wild Description Here*',
  _fontSize: 36,
  _lineHeight: 48,
  _enableWrapText: true,
  _N$file: null,
  _isSystemFontUsed: true,
  _spacingX: 0,
  _batchAsBitmap: false,
  _styleFlags: 0,
  _underlineHeight: 0,
  _N$horizontalAlign: 1,
  _N$verticalAlign: 1,
  _N$fontFamily: 'Arial',
  _N$overflow: 2,
  _N$cacheMode: 0,
  _id: '',
};
out[I.descFont] = {
  __type__: '05b6c8yPn1LZIH3AnSTBq8U',
  _name: '',
  _objFlags: 0,
  node: { __id__: I.descText },
  followFont: true,
  domainKey: 'setting',
  fontKey: 'font_style',
  _N$colorKey: 'desc_colo',
  _id: '',
};

/** descText has Label + FontTheme, not two nodes */
out[I.descText]._children = [];
out[I.descText]._components = [{ __id__: I.descLbl }, { __id__: I.descFont }];

for (let i = 0; i < EXPECTED_LEN; i++) {
  if (out[i] === undefined) throw new Error('Missing __id__ ' + i);
}

fs.writeFileSync(outPath, JSON.stringify(out, null, 2) + '\n', 'utf8');
console.log('Wrote', outPath, 'objects', EXPECTED_LEN);
