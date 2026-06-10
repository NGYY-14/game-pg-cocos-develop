// Matches serialized component id in build: 85552AalXpCKYo/4y8DPMkX
// From assets/json/resources/031873186.00490.json (main_train_foreground_controller)
// Properties: node (inherited from cc.Component), trainMaskHolder

const { ccclass, property } = cc._decorator;

@ccclass
export default class MainTrainForegroundController extends cc.Component {
    @property(cc.Node)
    trainMaskHolder: cc.Node = null;
}
