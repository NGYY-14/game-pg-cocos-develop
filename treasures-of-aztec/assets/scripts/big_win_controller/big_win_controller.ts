// Matches serialized component id in build: 2b402+JChxJCqXayiRmsn/e
// From assets/json/resources/08c0d59a3.d6ad0.json (big_win_controller prefab)
// Host node: big_win_controller
// Properties: timedWinRollControllerNode, numberDisplayControllerNode, blackMaskNode,
// bigWinSprite, megaWinSprite, superMegaWinSprite, skipBtnNode, anim, vfxASprite,
// vfxBSprite, vfxDSprite, vfxCSpriteList, vfxASFList, vfxBSFList, vfxDSFList,
// megaVfxCSFList, superMegaVfxCSFList, blinkParticleList, bwFrameList, mwFrameList,
// smwFrameList, burstParticle, bigWinBoardNode, megaWinBoardNode, superMegaWinBoardNode

const { ccclass, property } = cc._decorator;

@ccclass('big_win_controller')
export default class BigWinController extends cc.Component {
    @property(cc.Node)
    timedWinRollControllerNode: cc.Node = null;

    @property(cc.Node)
    numberDisplayControllerNode: cc.Node = null;

    @property(cc.Node)
    blackMaskNode: cc.Node = null;

    @property(cc.Node)
    bigWinSprite: cc.Node = null;

    @property(cc.Node)
    megaWinSprite: cc.Node = null;

    @property(cc.Node)
    superMegaWinSprite: cc.Node = null;

    @property(cc.Node)
    skipBtnNode: cc.Node = null;

    @property(cc.Animation)
    anim: cc.Animation = null;

    @property(cc.Node)
    vfxASprite: cc.Node = null;

    @property(cc.Node)
    vfxBSprite: cc.Node = null;

    @property(cc.Node)
    vfxDSprite: cc.Node = null;

    @property([cc.Node])
    vfxCSpriteList: cc.Node[] = [];

    @property([cc.SpriteFrame])
    vfxASFList: cc.SpriteFrame[] = [];

    @property([cc.SpriteFrame])
    vfxBSFList: cc.SpriteFrame[] = [];

    @property([cc.SpriteFrame])
    vfxDSFList: cc.SpriteFrame[] = [];

    @property([cc.SpriteFrame])
    megaVfxCSFList: cc.SpriteFrame[] = [];

    @property([cc.SpriteFrame])
    superMegaVfxCSFList: cc.SpriteFrame[] = [];

    @property([cc.Node])
    blinkParticleList: cc.Node[] = [];

    @property([cc.Node])
    bwFrameList: cc.Node[] = [];

    @property([cc.Node])
    mwFrameList: cc.Node[] = [];

    @property([cc.Node])
    smwFrameList: cc.Node[] = [];

    @property(cc.Node)
    burstParticle: cc.Node = null;

    @property(cc.Node)
    bigWinBoardNode: cc.Node = null;

    @property(cc.Node)
    megaWinBoardNode: cc.Node = null;

    @property(cc.Node)
    superMegaWinBoardNode: cc.Node = null;
}
