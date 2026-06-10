// Matches serialized component id in build: e613edoi7tLLbGaf0YL1e/5
// From assets/json/resources/0e377bbfd.3ae0c.json (sym_overlay_effect_controller prefab)
// Host node: sym_overlay_effect_controller
// Properties: node, winEffectController, winEffectSurroundController, wildEffectController,
// scatterEffectController, symHolder, trainSymHolder

const { ccclass, property } = cc._decorator;

@ccclass('sym_overlay_effect_controller')
export default class SymOverlayEffectController extends cc.Component {
    @property(cc.Component)
    winEffectController: cc.Component = null;

    @property(cc.Component)
    winEffectSurroundController: cc.Component = null;

    @property(cc.Component)
    wildEffectController: cc.Component = null;

    @property(cc.Component)
    scatterEffectController: cc.Component = null;

    @property(cc.Node)
    symHolder: cc.Node = null;

    @property(cc.Node)
    trainSymHolder: cc.Node = null;
}
