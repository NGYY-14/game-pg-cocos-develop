// Matches serialized component id in build: bbc6c4tBJdFQ76rTU5OtO2a
// From assets/json/resources/08c0d59a3.d6ad0.json (big_win_controller prefab)
// Host node: content_holder
// Properties: node, displayController

const { ccclass, property } = cc._decorator;

@ccclass('content_holder')
export default class ContentHolder extends cc.Component {
    @property(cc.Node)
    displayController: cc.Node = null;
}
