// Matches serialized component id in build: 85552AalXpCKYo/4y8DPMkX
// From assets/json/resources/0d6df575a.8ac57.json (bonus_train_foreground_controller)
// Properties: node (inherited from cc.Component), trainMaskHolder

const { ccclass, property } = cc._decorator;

@ccclass
export default class BonusTrainForegroundController extends cc.Component {
    @property(cc.Node)
    trainMaskHolder: cc.Node = null;
}
