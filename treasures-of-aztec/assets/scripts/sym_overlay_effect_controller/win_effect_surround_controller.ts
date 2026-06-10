// Matches serialized component id in build: 45ae5FGlb1E6YyPCV5DewNL
// From assets/json/resources/0e377bbfd.3ae0c.json (sym_overlay_effect_controller prefab)
// Host node: win_effect_surround_controller
// Properties: node, holder

const { ccclass, property } = cc._decorator;

@ccclass('win_effect_surround_controller')
export default class WinEffectSurroundController extends cc.Component {
    @property(cc.Node)
    holder: cc.Node = null;
}
