/*
 * Embed main_ui_controller.prefab instance under ui_holder in main.fire.
 *
 *   node tools/wire-main-ui-prefab.js
 */
const fs = require('fs');
const path = require('path');

const PREFAB_UUID = 'b20a4494-44d4-4e78-b624-deb92d65904b';
const UI_HOLDER_NAME = 'ui_holder';

const scenePath = path.resolve(__dirname, '../treasures-of-aztec/assets/imports/scene/main.fire');
const prefabPath = path.resolve(__dirname, '../treasures-of-aztec/assets/prefab/main_ui_controller.prefab');

const scene = JSON.parse(fs.readFileSync(scenePath, 'utf8'));
const prefab = JSON.parse(fs.readFileSync(prefabPath, 'utf8'));

const uiHolderIdx = scene.findIndex((o) => o && o.__type__ === 'cc.Node' && o._name === UI_HOLDER_NAME);
if (uiHolderIdx < 0) throw new Error(`Node ${UI_HOLDER_NAME} not found in main.fire`);

const rootPrefabIdx = prefab.findIndex((o) => o && o.__type__ === 'cc.Node' && o._name === 'main_ui_holder');
if (rootPrefabIdx < 0) throw new Error('main_ui_holder root not found in prefab');

// Collect prefab object indices reachable from root (skip cc.Prefab at 0).
const needed = new Set();
const queue = [rootPrefabIdx];
while (queue.length) {
  const id = queue.pop();
  if (needed.has(id)) continue;
  needed.add(id);
  walkRefs(prefab[id], (refId) => {
    if (refId > 0 && refId < prefab.length && prefab[refId].__type__ !== 'cc.Prefab') queue.push(refId);
  });
}

const sortedIds = [...needed].sort((a, b) => a - b);
const offset = scene.length;
const idMap = new Map(sortedIds.map((oldId) => [oldId, offset + sortedIds.indexOf(oldId)]));

function walkRefs(obj, fn) {
  if (Array.isArray(obj)) return obj.forEach((v) => walkRefs(v, fn));
  if (obj && typeof obj === 'object') {
    if ('__id__' in obj) fn(obj.__id__);
    for (const k of Object.keys(obj)) {
      if (k !== '__id__') walkRefs(obj[k], fn);
    }
  }
}

function remap(obj, parentKey) {
  if (Array.isArray(obj)) return obj.map((v) => remap(v, parentKey));
  if (obj && typeof obj === 'object') {
    if ('__id__' in obj) {
      // PrefabInfo.asset points at cc.Prefab #0 — replaced with scene asset uuid.
      if (parentKey === 'asset' && obj.__id__ === 0) return { __uuid__: PREFAB_UUID };
      const mapped = idMap.get(obj.__id__);
      if (mapped === undefined) throw new Error(`Unmapped __id__ ${obj.__id__}`);
      return { __id__: mapped };
    }
    const out = {};
    for (const [k, v] of Object.entries(obj)) out[k] = remap(v, k);
    return out;
  }
  return obj;
}

const inserted = sortedIds.map((oldId) => {
  const obj = remap(JSON.parse(JSON.stringify(prefab[oldId])));
  if (obj.__type__ === 'cc.PrefabInfo') {
    obj.root = { __id__: idMap.get(rootPrefabIdx) };
  }
  return obj;
});

const rootSceneIdx = idMap.get(rootPrefabIdx);
inserted.find((o) => o.__type__ === 'cc.Node' && o._name === 'main_ui_holder')._parent = { __id__: uiHolderIdx };

scene[uiHolderIdx]._children = [{ __id__: rootSceneIdx }];

scene.push(...inserted);

fs.writeFileSync(scenePath, JSON.stringify(scene, null, 2) + '\n');
console.log(`Wired main_ui_controller under ${UI_HOLDER_NAME} (#${uiHolderIdx})`);
console.log(`  root main_ui_holder -> #${rootSceneIdx}`);
console.log(`  inserted ${inserted.length} objects; scene now ${scene.length} objects`);
