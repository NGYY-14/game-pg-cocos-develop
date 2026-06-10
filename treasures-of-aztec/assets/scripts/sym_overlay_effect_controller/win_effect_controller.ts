// Matches serialized component id in build: 446deRAdEFEqbyntwRDsMgW
// From assets/json/resources/0e377bbfd.3ae0c.json (sym_overlay_effect_controller prefab)
// Host node: win_effect_controller
// Properties: node, blackMask, winSymbolHolder

const { ccclass, property } = cc._decorator;

@ccclass('win_effect_controller')
export default class WinEffectController extends cc.Component {
    @property(cc.Node)
    blackMask: cc.Node = null;

    @property(cc.Node)
    winSymbolHolder: cc.Node = null;
}
