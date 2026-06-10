// Matches serialized component id in build: f962cm61b9P6rw9Yco9B/O4
// From assets/json/resources/070a7d347.da504.json (infoboard_controller prefab)
// Host node: infoboard_message_controller_ext
// Properties: node, maskNode, spriteMessageNode, sprite, numberRollController,
// numberDisplayController, winText, totalText, winDisplayNode

const { ccclass, property } = cc._decorator;

@ccclass('infoboard_message_controller_ext')
export default class InfoboardMessageControllerExt extends cc.Component {
    @property(cc.Node)
    maskNode: cc.Node = null;

    @property(cc.Node)
    spriteMessageNode: cc.Node = null;

    @property(cc.Node)
    sprite: cc.Node = null;

    @property(cc.Component)
    numberRollController: cc.Component = null;

    @property(cc.Node)
    numberDisplayController: cc.Node = null;

    @property(cc.Node)
    winText: cc.Node = null;

    @property(cc.Node)
    totalText: cc.Node = null;

    @property(cc.Node)
    winDisplayNode: cc.Node = null;
}
