// Matches serialized component id in build: bc9af2ih+xGy5ZJt9wSPM9w
// From assets/json/resources/070a7d347.da504.json (infoboard_controller prefab)
// Host node: infoboard_controller
// Properties: numRollDuration, spriteStarterMessage, node, infoboardMessageController,
// infoboardSideNodeList, infoboardAnim, infoboardVFXAAnim, infoboardVFXDAnim,
// infoboardMBVFXBAnim, infoboardOneMoreScatterAnim, infoboardVFXBAnim,
// infoboardBoardNodeList, effectNumDisplayController, infoboardVFXENode,
// mainMultiplierHolderNode, mainMultiplierEffectHolderNode, particle, spriteOneMoreScatter

const { ccclass, property } = cc._decorator;

@ccclass('infoboard_controller')
export default class InfoboardController extends cc.Component {
    @property
    numRollDuration: number = 1.5;

    @property(cc.SpriteFrame)
    spriteStarterMessage: cc.SpriteFrame = null;

    @property(cc.Node)
    infoboardMessageController: cc.Node = null;

    @property([cc.Node])
    infoboardSideNodeList: cc.Node[] = [];

    @property(cc.Node)
    infoboardAnim: cc.Node = null;

    @property(cc.Node)
    infoboardVFXAAnim: cc.Node = null;

    @property(cc.Node)
    infoboardVFXDAnim: cc.Node = null;

    @property(cc.Node)
    infoboardMBVFXBAnim: cc.Node = null;

    @property(cc.Node)
    infoboardOneMoreScatterAnim: cc.Node = null;

    @property(cc.Node)
    infoboardVFXBAnim: cc.Node = null;

    @property([cc.Node])
    infoboardBoardNodeList: cc.Node[] = [];

    @property(cc.Node)
    effectNumDisplayController: cc.Node = null;

    @property(cc.Node)
    infoboardVFXENode: cc.Node = null;

    @property(cc.Node)
    mainMultiplierHolderNode: cc.Node = null;

    @property(cc.Node)
    mainMultiplierEffectHolderNode: cc.Node = null;

    @property(cc.Node)
    particle: cc.Node = null;

    @property(cc.Node)
    spriteOneMoreScatter: cc.Node = null;
}
