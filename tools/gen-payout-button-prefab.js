/**
 * Builds treasures-of-aztec/assets/lib/setting_menu/prefab/others/land/payout_button.prefab
 * from assets/json/resources/ab9484bd-3f85-499f-8d09-dac553c5a5b7.f0919.json (data[5] pool).
 */
const fs = require('fs');
const path = require('path');

const repoRoot = path.join(__dirname, '..');
const packPath = path.join(
  repoRoot,
  'assets/json/resources/ab9484bd-3f85-499f-8d09-dac553c5a5b7.f0919.json'
);
const outPath = path.join(
  repoRoot,
  'treasures-of-aztec/assets/lib/setting_menu/prefab/others/land/payout_button.prefab'
);

const data = JSON.parse(fs.readFileSync(packPath, 'utf8'));
const pool = data[5];

const M = 'eca5d2f2-8ef6-41c2-bbe6-f9c79d09c432';
const ATLAS = '0faaccca-6fac-4ade-bb41-12cc50ba1535';
const SF = {
  circle: 'fc9b8bc4-ec17-4f0b-a810-ab4665b2ee1e',
  icon: '4717e15a-f530-4fd3-a640-710af5070065',
};

/** Cocos packed uint: ARGB (alpha high byte, then R,G,B). */
function colorFromPacked(n) {
  const a = (n >>> 24) & 0xff;
  const r = (n >>> 16) & 0xff;
  const g = (n >>> 8) & 0xff;
  const b = n & 0xff;
  return { __type__: 'cc.Color', r, g, b, a };
}

/** Find [4, packedArgb] tuple in a pool node array */
function packedColorFromPoolEntry(o) {
  for (const v of o.slice(1)) {
    if (Array.isArray(v) && v[0] === 4 && typeof v[1] === 'number')
      return colorFromPacked(v[1]);
  }
  return null;
}

function getTrs(pi) {
  const o = pool[pi];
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
    if (Array.isArray(v) && v[0] === 5 && typeof v[1] === 'number')
      return { width: v[1], height: v[2] };
  }
  return { width: 0, height: 0 };
}

function getOpacity(pi) {
  const o = pool[pi];
  return typeof o[2] === 'number' ? o[2] : 255;
}

const vec2 = (x, y) => ({ __type__: 'cc.Vec2', x, y });
const vec3 = (x, y, z) => ({ __type__: 'cc.Vec3', x, y, z });
const size = (w, h) => ({ __type__: 'cc.Size', width: w, height: h });
const trs = (a) => ({
  __type__: 'TypedArray',
  ctor: 'Float64Array',
  array: [...a],
});

const I = {
  prefab: 0,
  payoutBtn: 1,
  newLabel: 2,
  circle: 3,
  payoutSpr: 4,
  themeNode: 5,
  prefabInfo: 6,
  payoutScript: 7,
  lblI18n: 8,
  lblFont: 9,
  spCircle: 10,
  spIcon: 11,
  btnTheme: 12,
  label: 13,
};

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

function node(
  id,
  name,
  parentId,
  childIds,
  compIds,
  poolIdx,
  opts = {}
) {
  const op = opts.opacity != null ? opts.opacity : getOpacity(poolIdx);
  const sz = opts.size || getSize(poolIdx);
  const c = opts.color != null ? opts.color : { r: 255, g: 255, b: 255, a: 255 };
  return {
    __type__: 'cc.Node',
    _name: name,
    _objFlags: 0,
    _parent: parentId == null ? null : { __id__: parentId },
    _children: childIds.map((c) => ({ __id__: c })),
    _active: true,
    _components: compIds.map((c) => ({ __id__: c })),
    _prefab: { __id__: I.prefabInfo },
    _opacity: op,
    _color: { __type__: 'cc.Color', ...c },
    _contentSize: size(sz.width, sz.height),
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

function makeSprite(nodeId, frameUuid, blend = 771) {
  return {
    __type__: 'cc.Sprite',
    _name: '',
    _objFlags: 0,
    node: { __id__: nodeId },
    _enabled: true,
    _materials: [{ __uuid__: M }],
    _srcBlendFactor: 770,
    _dstBlendFactor: blend,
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

const out = [];
out[I.prefab] = makePrefab();

const c1 = pool[1];
const colRoot = packedColorFromPoolEntry(c1) || {
  __type__: 'cc.Color',
  r: 255,
  g: 255,
  b: 255,
  a: 255,
};
const sz1 = getSize(1);

out[I.payoutBtn] = {
  __type__: 'cc.Node',
  _name: 'PayoutButton',
  _objFlags: 0,
  _parent: null,
  _children: [{ __id__: 2 }, { __id__: 3 }, { __id__: 4 }, { __id__: 5 }],
  _active: true,
  _components: [{ __id__: I.payoutScript }],
  _prefab: { __id__: I.prefabInfo },
  _opacity: 255,
  _color: colRoot,
  _contentSize: size(sz1.width, sz1.height),
  _anchorPoint: vec2(0.5, 0.5),
  _trs: trs(getTrs(1)),
  _eulerAngles: vec3(0, 0, 0),
  _skewX: 0,
  _skewY: 0,
  _is3DNode: false,
  _groupIndex: 0,
  groupIndex: 0,
  _id: '',
};

out[I.newLabel] = node(I.newLabel, 'New Label', I.payoutBtn, [], [I.lblI18n, I.lblFont, I.label], 2, {
  opacity: getOpacity(2),
});

out[I.circle] = node(I.circle, 'circle', I.payoutBtn, [], [I.spCircle], 3);
out[I.payoutSpr] = node(I.payoutSpr, 'PayoutSprite', I.payoutBtn, [], [I.spIcon], 4, {
  color: (() => {
    const cc = packedColorFromPoolEntry(pool[4]);
    if (cc) {
      const { r, g, b, a } = cc;
      return { r, g, b, a };
    }
    return { r: 255, g: 255, b: 255, a: 255 };
  })(),
});

out[I.themeNode] = {
  __type__: 'cc.Node',
  _name: 'setting',
  _objFlags: 0,
  _parent: { __id__: I.payoutBtn },
  _children: [],
  _active: true,
  _components: [{ __id__: I.btnTheme }],
  _prefab: { __id__: I.prefabInfo },
  _opacity: 0,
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

out[I.prefabInfo] = makePrefabInfo();

out[I.payoutScript] = {
  __type__: 'aeaa7CV0CtEMo2Sab7CGMw1',
  _name: '',
  _objFlags: 0,
  node: { __id__: I.payoutBtn },
  iconSprite: { __id__: I.payoutSpr },
  collider: { __id__: I.circle },
  buttonTheme: { __id__: I.themeNode },
  circleCollider: { __id__: I.circle },
};

out[I.lblI18n] = {
  __type__: 'f5f30hTmFFOcLgg2elp0I0D',
  _name: '',
  _objFlags: 0,
  node: { __id__: I.newLabel },
  _N$key: 'SettingMenu.SettingPayoutWord',
};

out[I.lblFont] = {
  __type__: '05b6c8yPn1LZIH3AnSTBq8U',
  _name: '',
  _objFlags: 0,
  node: { __id__: I.newLabel },
  followFont: true,
  domainKey: 'setting',
  fontKey: 'theme_font',
};

const p2 = pool[2];
let labelStr = 'Tabyajg de pattttttgos';
let fSize = 34;
let lh = 36;
if (Array.isArray(p2[4]) && Array.isArray(p2[4][0])) {
  const L = p2[4][0];
  if (L[0] === 9) {
    labelStr = L[1];
    fSize = L[2];
    lh = L[3];
  }
}

out[I.label] = {
  __type__: 'cc.Label',
  _name: '',
  _objFlags: 0,
  node: { __id__: I.newLabel },
  _enabled: true,
  _materials: [{ __uuid__: M }],
  _srcBlendFactor: 770,
  _dstBlendFactor: 771,
  _string: labelStr,
  _fontSize: fSize,
  _lineHeight: lh,
  _enableWrapText: true,
  _N$file: null,
  _isSystemFontUsed: true,
  _spacingX: 0,
  _batchAsBitmap: false,
  _styleFlags: 1,
  _underlineHeight: 0,
  _N$horizontalAlign: 1,
  _N$verticalAlign: 1,
  _N$fontFamily: 'Arial',
  _N$overflow: 2,
  _N$cacheMode: 0,
  _id: '',
};

out[I.spCircle] = makeSprite(I.circle, SF.circle);
out[I.spIcon] = makeSprite(I.payoutSpr, SF.icon);

out[I.btnTheme] = {
  __type__: '2a5d1nUeQZE9KCVbljwPCZP',
  _name: '',
  _objFlags: 0,
  node: { __id__: I.themeNode },
  domainKey: 'setting',
  _N$transition: 1,
  _N$colorKey: 'color_button_transition_a',
};

const N = 14;
if (out.length !== N) throw new Error(`Expected ${N} objects, got ${out.length}`);

fs.writeFileSync(outPath, JSON.stringify(out, null, 2) + '\n', 'utf8');
console.log('Wrote', outPath, 'objects', out.length);
