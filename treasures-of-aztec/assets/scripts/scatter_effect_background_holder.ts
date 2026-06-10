// Matches serialized component id in build: 1a7acIPP1FO2rzCI56Dy6WY
// From assets/json/resources/0c6b7a28c.56da5.json (scatter_payout_effect_player prefab)
// Host node: scatter_effect_background_holder
// Properties: node (inherited from cc.Component), holder, vfxANode, vfxCNode

const { ccclass, property } = cc._decorator;

@ccclass
export default class ScatterEffectBackgroundHolder extends cc.Component {
    @property(cc.Node)
    holder: cc.Node = null;

    @property(cc.Node)
    vfxANode: cc.Node = null;

    @property(cc.Node)
    vfxCNode: cc.Node = null;
}
