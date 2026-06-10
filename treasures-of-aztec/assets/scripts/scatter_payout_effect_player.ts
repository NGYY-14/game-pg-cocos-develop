// Matches serialized component id in build: 92710yEb69N07c4CzSzcJVJ
// From assets/json/resources/0c6b7a28c.56da5.json (scatter_payout_effect_player prefab)
// Host node: scatter_payout_effect_player
// Properties: node (inherited from cc.Component), effectForegroundHolder,
// symbolSpine, scatterEffectBackgroundController, scatterEffectForegroundController

const { ccclass, property } = cc._decorator;

@ccclass
export default class ScatterPayoutEffectPlayer extends cc.Component {
    @property(cc.Node)
    effectForegroundHolder: cc.Node = null;

    @property(sp.Skeleton)
    symbolSpine: sp.Skeleton = null;

    @property(cc.Node)
    scatterEffectBackgroundController: cc.Node = null;

    @property(cc.Node)
    scatterEffectForegroundController: cc.Node = null;
}
