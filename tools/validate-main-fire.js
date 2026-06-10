const fs = require('fs');
const path = require('path');
const file = path.resolve(__dirname, '../treasures-of-aztec/assets/imports/scene/main.fire');
const arr = JSON.parse(fs.readFileSync(file, 'utf8'));
let errors = 0;
const err = (m) => { console.log('ERROR:', m); errors++; };

function walkRefs(obj, where) {
  if (Array.isArray(obj)) return obj.forEach((o, i) => walkRefs(o, where + '[' + i + ']'));
  if (obj && typeof obj === 'object') {
    if ('__id__' in obj) {
      if (typeof obj.__id__ !== 'number' || obj.__id__ < 0 || obj.__id__ >= arr.length || !arr[obj.__id__])
        err(`bad __id__ ${obj.__id__} at ${where}`);
    }
    for (const k of Object.keys(obj)) if (k !== '__id__') walkRefs(obj[k], where + '.' + k);
  }
}
arr.forEach((o, i) => walkRefs(o, '#' + i));

// component back-ref + membership check
const compMembership = {}; // compId -> nodeId from _components
arr.forEach((o, i) => {
  if (o && o.__type__ === 'cc.Node') {
    (o._components || []).forEach((c) => { compMembership[c.__id__] = i; });
  }
});
arr.forEach((o, i) => {
  if (!o) return;
  const t = o.__type__;
  if (/Sprite|Animation|Canvas|Widget|Camera|b06b|41f2/.test(t) && 'node' in o) {
    if (!o.node || compMembership[i] === undefined) {
      // component should be referenced by exactly one node._components
      if (compMembership[i] === undefined) err(`component #${i} (${t}) not in any node._components`);
    } else if (o.node.__id__ !== compMembership[i]) {
      err(`component #${i} (${t}) node.__id__=${o.node.__id__} but listed under node ${compMembership[i]}`);
    }
  }
});

// parent/child consistency
arr.forEach((o, i) => {
  if (o && o.__type__ === 'cc.Node') {
    (o._children || []).forEach((c) => {
      const child = arr[c.__id__];
      if (!child || child._parent == null || child._parent.__id__ !== i)
        err(`child #${c.__id__} of node #${i} has wrong _parent`);
    });
  }
});

// count node types
const counts = {};
arr.forEach((o) => { if (o) counts[o.__type__] = (counts[o.__type__] || 0) + 1; });
console.log('Object count:', arr.length);
console.log('Type counts:', JSON.stringify(counts, null, 0));
const nodeNames = arr.filter((o) => o && o.__type__ === 'cc.Node').map((o) => o._name);
console.log('Nodes (' + nodeNames.length + '):', nodeNames.join(', '));
console.log(errors === 0 ? '\nVALID: no errors.' : `\n${errors} error(s).`);
process.exit(errors === 0 ? 0 : 1);
