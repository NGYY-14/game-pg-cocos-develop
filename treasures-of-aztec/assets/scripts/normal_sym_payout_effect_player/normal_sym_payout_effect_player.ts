// Matches serialized component id in build: 2e4a0rC1DFOp4Wp9qfSuubJ
// From assets/json/resources/cef59be5-c576-4a1b-97a8-a73fb980642e.d4b67.json
// (normal_sym_payout_effect_player prefab)
// Host node: normal_sym_payout_effect_player
// Properties: node, effectForegroundHolder, slotItemHolder, winHighlightForegroundController

const { ccclass, property } = cc._decorator;

@ccclass('normal_sym_payout_effect_player')
export default class NormalSymPayoutEffectPlayer extends cc.Component {
    @property(cc.Node)
    effectForegroundHolder: cc.Node = null;

    @property(cc.Node)
    slotItemHolder: cc.Node = null;

    @property(cc.Node)
    winHighlightForegroundController: cc.Node = null;
}
