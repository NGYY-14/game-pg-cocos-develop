// Matches serialized component id in build: e9a85h7bjJCHYec8b0suSo3
// From assets/json/resources/09e1d97b6.0ec59.json (symbol_payout_controller prefab)
// Host node: symbol_payout_controller
// Properties: node, popOutItem, popOutTint

const { ccclass, property } = cc._decorator;

@ccclass('symbol_payout_controller')
export default class SymbolPayoutController extends cc.Component {
    @property(cc.Node)
    popOutItem: cc.Node = null;

    @property(cc.Node)
    popOutTint: cc.Node = null;
}
