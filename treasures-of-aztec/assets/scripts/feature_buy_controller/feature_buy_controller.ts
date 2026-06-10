// Matches serialized component id in build: c9cfcEjRMBJl6952Hkdmnhr
// From assets/json/resources/018f9d176.c4560.json (feature_buy_controller prefab)
// Host node: feature_buy_controller
// Properties: node, messageBox, mainBtn, costNumDisplayNode, confirmBtnNode, cancelBtnNode,
// mainBtnOnSprite, titleSprite, costSprite, contentSprite, startBtnSprite, cancelBtnSprite

const { ccclass, property } = cc._decorator;

@ccclass('feature_buy_controller')
export default class FeatureBuyController extends cc.Component {
    @property(cc.Node)
    messageBox: cc.Node = null;

    @property(cc.Node)
    mainBtn: cc.Node = null;

    @property(cc.Node)
    costNumDisplayNode: cc.Node = null;

    @property(cc.Node)
    confirmBtnNode: cc.Node = null;

    @property(cc.Node)
    cancelBtnNode: cc.Node = null;

    @property(cc.Node)
    mainBtnOnSprite: cc.Node = null;

    @property(cc.Node)
    titleSprite: cc.Node = null;

    @property(cc.Node)
    costSprite: cc.Node = null;

    @property(cc.Node)
    contentSprite: cc.Node = null;

    @property(cc.Node)
    startBtnSprite: cc.Node = null;

    @property(cc.Node)
    cancelBtnSprite: cc.Node = null;
}
