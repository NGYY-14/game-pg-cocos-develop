// Matches serialized component id in build: 3f4f15icpBPTY/m3jQlAdSb
// From assets/json/resources/01ae7d6e3.3ee45.json (total_win_controller prefab)
// Host node: total_win_controller
// Properties: numRollDuration, node, numDisplayNode, skipNumRollBtn, collectBtn,
// totalWinSprite, collectTextSprite, controllerMouseHover, anim, vfxBNode, vfxDNode,
// particle, burstParticle, blinkParticleList

const { ccclass, property } = cc._decorator;

@ccclass('total_win_controller')
export default class TotalWinController extends cc.Component {
    @property
    numRollDuration: number = 4.205;

    @property(cc.Node)
    numDisplayNode: cc.Node = null;

    @property(cc.Node)
    skipNumRollBtn: cc.Node = null;

    @property(cc.Node)
    collectBtn: cc.Node = null;

    @property(cc.Node)
    totalWinSprite: cc.Node = null;

    @property(cc.Node)
    collectTextSprite: cc.Node = null;

    @property(cc.Component)
    controllerMouseHover: cc.Component = null;

    @property(cc.Animation)
    anim: cc.Animation = null;

    @property(cc.Node)
    vfxBNode: cc.Node = null;

    @property(cc.Node)
    vfxDNode: cc.Node = null;

    @property(cc.Node)
    particle: cc.Node = null;

    @property(cc.Node)
    burstParticle: cc.Node = null;

    @property([cc.Node])
    blinkParticleList: cc.Node[] = [];
}
