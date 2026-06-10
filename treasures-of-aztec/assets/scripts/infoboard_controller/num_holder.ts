// Matches serialized component id in build: 6ce4aSiKeVGJZPyEX2VbsSD
// From assets/json/resources/070a7d347.da504.json (infoboard_controller prefab)
// Host node: num_holder
// Properties: rollDuration, node, displayController

const { ccclass, property } = cc._decorator;

@ccclass('num_holder')
export default class NumHolder extends cc.Component {
    @property
    rollDuration: number = 1;

    @property(cc.Component)
    displayController: cc.Component = null;
}
