// Matches serialized component id in build: 6ae92h9COZH3JCshwkY70lM
// From assets/json/resources/09e1d97b6.0ec59.json (symbol_payout_controller prefab)
// Host node: symbol_pop_out_item
// Properties: node, backgroundNode, symbolHolder, payoutValuesHolder, payoutValuesLayout,
// descriptionTextHolder, descriptionTextNode, valuesTextHolder, lastSymbolCountLabelNode,
// lastPayoutValueLabelNode, payoutLabelNodes

const { ccclass, property } = cc._decorator;

@ccclass('symbol_pop_out_item')
export default class SymbolPopOutItem extends cc.Component {
    @property(cc.Node)
    backgroundNode: cc.Node = null;

    @property(cc.Node)
    symbolHolder: cc.Node = null;

    @property(cc.Node)
    payoutValuesHolder: cc.Node = null;

    @property(cc.Node)
    payoutValuesLayout: cc.Node = null;

    @property(cc.Node)
    descriptionTextHolder: cc.Node = null;

    @property(cc.Node)
    descriptionTextNode: cc.Node = null;

    @property(cc.Node)
    valuesTextHolder: cc.Node = null;

    @property(cc.Node)
    lastSymbolCountLabelNode: cc.Node = null;

    @property(cc.Node)
    lastPayoutValueLabelNode: cc.Node = null;

    @property([cc.Node])
    payoutLabelNodes: cc.Node[] = [];
}
