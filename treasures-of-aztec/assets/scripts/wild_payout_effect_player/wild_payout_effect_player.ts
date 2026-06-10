// Matches serialized component id in build: 854e6EwCslLu4WPDcOLWlk5
// From assets/json/resources/cd891fd5-9016-44c6-bb90-4960ef283039.d2722.json
// (wild_payout_effect_player prefab)
// Properties: node (inherited from cc.Component), effectForegroundHolder,
// symbolSpine, winHighlightForegroundController

const { ccclass, property } = cc._decorator;

@ccclass
export default class WildPayoutEffectPlayer extends cc.Component {
    @property(cc.Node)
    effectForegroundHolder: cc.Node = null;

    @property(cc.Node)
    symbolSpine: cc.Node = null;

    @property(cc.Node)
    winHighlightForegroundController: cc.Node = null;
}
