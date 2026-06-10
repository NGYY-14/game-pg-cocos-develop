// Matches serialized component id in build: d7afbeaF2hDqa7ehr7Zt0Hc
// From assets/json/resources/056091ef0.b2eaf.json (bonus_loading_controller prefab)
// Host node: bonus_loading_controller
// Properties: node (inherited from cc.Component), anim, startBtn, loadingHolder,
// loadingSpriteNode, titleSprite, descSprite, startBtnSprite, particle,
// freeSpinNumDisplayController, loadingNumDisplayController

const { ccclass, property } = cc._decorator;

@ccclass('bonus_loading_controller')
export default class BonusLoadingController extends cc.Component {
    @property(cc.Animation)
    anim: cc.Animation = null;

    @property(cc.Node)
    startBtn: cc.Node = null;

    @property(cc.Node)
    loadingHolder: cc.Node = null;

    @property(cc.Node)
    loadingSpriteNode: cc.Node = null;

    @property(cc.Node)
    titleSprite: cc.Node = null;

    @property(cc.Node)
    descSprite: cc.Node = null;

    @property(cc.Node)
    startBtnSprite: cc.Node = null;

    @property(cc.Node)
    particle: cc.Node = null;

    @property(cc.Node)
    freeSpinNumDisplayController: cc.Node = null;

    @property(cc.Node)
    loadingNumDisplayController: cc.Node = null;
}
