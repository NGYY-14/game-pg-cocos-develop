/**
 * Builds treasures-of-aztec/assets/lib/setting_menu/prefab/others/land/more_menu_button.prefab
 * from assets/json/resources/9ff759f3-ea68-40ce-b3c2-36947226646d.15f04.json (data[5] pool).
 */
const fs = require('fs');
const path = require('path');

const repoRoot = path.join(__dirname, '..');
const packPath = path.join(
  repoRoot,
  'assets/json/resources/9ff759f3-ea68-40ce-b3c2-36947226646d.15f04.json'
);
const outPath = path.join(
  repoRoot,
  'treasures-of-aztec/assets/lib/setting_menu/prefab/others/land/more_menu_button.prefab'
);

const data = JSON.parse(fs.readFileSync(packPath, 'utf8'));
const pool = data[5];

const M = 'eca5d2f2-8ef6-41c2-bbe6-f9c79d09c432';
const ATLAS = '0faaccca-6fac-4ade-bb41-12cc50ba1535';
const SF = {
  circle: 'fc9b8bc4-ec17-4f0b-a810-ab4665b2ee1e',
  icon: '4717e15a-f530-4fd3-a640-710af5070065',
};

function colorFromPacked(n) {
  const a = (n >>> 24) & 0xff;
  const r = (n >>> 16) & 0xff;
  const g = (n >>> 8) & 0xff;
  const b = n & 0xff;
  return { __type__: 'cc.Color', r, g, b, a };
}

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

function getOpacityFromPool(pi) {
  const o = pool[pi];
  if (typeof o[3] === 'number' && o[3] >= 0 && o[3] <= 255) return o[3];
  if (typeof o[2] === 'number' && o[2] >= 0 && o[2] <= 255 && o[2] !== 0 && o[2] !== 1)
    return o[2];
  return 255;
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
  root: 1,
  circle: 2,
  menuSpr: 3,
  titleLabel: 4,
  themeNode: 5,
  prefabInfo: 6,
  menuScript: 7,
  label: 8,
  lblFont: 9,
  spCircle: 10,
  spIcon: 11,
  btnTheme: 12,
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
  const op = opts.opacity != null ? opts.opacity : getOpacityFromPool(poolIdx);
  const sz = opts.size || getSize(poolIdx);
  const c = opts.color != null ? opts.color : { r: 255, g: 255, b: 255, a: 255 };
  const ax = opts.anchorX != null ? opts.anchorX : 0.5;
  const ay = opts.anchorY != null ? opts.anchorY : 0.5;
  return {
    __type__: 'cc.Node',
    _name: name,
    _objFlags: 0,
    _parent: parentId == null ? null : { __id__: parentId },
    _children: childIds.map((c) => ({ __id__: c })),
    _active: opts.active !== undefined ? opts.active : true,
    _components: compIds.map((c) => ({ __id__: c })),
    _prefab: { __id__: I.prefabInfo },
    _opacity: op,
    _color: { __type__: 'cc.Color', ...c },
    _contentSize: size(sz.width, sz.height),
    _anchorPoint: vec2(ax, ay),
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

out[I.root] = {
  __type__: 'cc.Node',
  _name: 'MoreMenuButton',
  _objFlags: 0,
  _parent: null,
  _children: [
    { __id__: I.circle },
    { __id__: I.menuSpr },
    { __id__: I.titleLabel },
    { __id__: I.themeNode },
  ],
  _active: true,
  _components: [{ __id__: I.menuScript }],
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

out[I.circle] = node(I.circle, 'circle', I.root, [], [I.spCircle], 2);

out[I.menuSpr] = node(I.menuSpr, 'MoreMenuSprite', I.root, [], [I.spIcon], 3, {
  color: (() => {
    const cc = packedColorFromPoolEntry(pool[3]);
    if (cc) {
      const { r, g, b, a } = cc;
      return { r, g, b, a };
    }
    return { r: 255, g: 255, b: 255, a: 255 };
  })(),
});

out[I.titleLabel] = node(I.titleLabel, 'title_label', I.root, [], [I.label, I.lblFont], 4, {
  active: false,
  opacity: 128,
  anchorX: 0,
  anchorY: 1,
});

out[I.themeNode] = {
  __type__: 'cc.Node',
  _name: 'setting',
  _objFlags: 0,
  _parent: { __id__: I.root },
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

out[I.menuScript] = {
  __type__: 'ea5caTag+xJsrT667bFPlnC',
  _name: '',
  _objFlags: 0,
  node: { __id__: I.root },
  iconSprite: { __id__: I.menuSpr },
  collider: { __id__: I.circle },
  buttonTheme: { __id__: I.themeNode },
  circleCollider: { __id__: I.circle },
};

out[I.lblFont] = {
  __type__: '05b6c8yPn1LZIH3AnSTBq8U',
  _name: '',
  _objFlags: 0,
  node: { __id__: I.titleLabel },
  followFont: true,
  domainKey: 'setting',
  fontKey: 'theme_font',
};

const p4 = pool[4];
let labelStr = 'Paytableg';
let fSize = 30;
let hAlign = 2;
let vAlign = 1;
let overflow = 2;
let lineHeight = 32;
if (Array.isArray(p4[5]) && Array.isArray(p4[5][0])) {
  const L = p4[5][0];
  if (typeof L[1] === 'string') {
    labelStr = L[1];
    fSize = L[2];
    hAlign = L[3];
    vAlign = L[4];
    overflow = L[5];
  }
  lineHeight = Math.round(fSize + 2);
}

out[I.label] = {
  __type__: 'cc.Label',
  _name: '',
  _objFlags: 0,
  node: { __id__: I.titleLabel },
  _enabled: true,
  _materials: [{ __uuid__: M }],
  _srcBlendFactor: 770,
  _dstBlendFactor: 771,
  _string: labelStr,
  _fontSize: fSize,
  _lineHeight: lineHeight,
  _enableWrapText: true,
  _N$file: null,
  _isSystemFontUsed: true,
  _spacingX: 0,
  _batchAsBitmap: false,
  _styleFlags: 1,
  _underlineHeight: 0,
  _N$horizontalAlign: hAlign,
  _N$verticalAlign: vAlign,
  _N$fontFamily: 'Arial',
  _N$overflow: overflow,
  _N$cacheMode: 0,
  _id: '',
};

out[I.spCircle] = makeSprite(I.circle, SF.circle);
out[I.spIcon] = makeSprite(I.menuSpr, SF.icon);

out[I.btnTheme] = {
  __type__: '2a5d1nUeQZE9KCVbljwPCZP',
  _name: '',
  _objFlags: 0,
  node: { __id__: I.themeNode },
  domainKey: 'setting',
  _N$transition: 1,
  _N$colorKey: 'white_button_transition_a',
};

const N = 13;
if (out.length !== N) throw new Error(`Expected ${N} objects, got ${out.length}`);

fs.writeFileSync(outPath, JSON.stringify(out, null, 2) + '\n', 'utf8');
console.log('Wrote', outPath, 'objects', out.length);
