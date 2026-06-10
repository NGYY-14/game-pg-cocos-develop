// Matches serialized component id in build: 985a4Ed4uZKHJpfxMiUIOxb
// From assets/json/resources/05b179ada.cf4c6.json (collapse_slot_effect_controller prefab)
// Host node: collapse_slot_effect_controller
// Properties: node (inherited from cc.Component), collapseEffectHolder, collapseEffectPlayerPrefab

const { ccclass, property } = cc._decorator;

@ccclass
export default class CollapseSlotEffectController extends cc.Component {
    @property(cc.Node)
    collapseEffectHolder: cc.Node = null;

    @property(cc.Prefab)
    collapseEffectPlayerPrefab: cc.Prefab = null;
}
