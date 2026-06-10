// Matches serialized component id in build: 6ce4aSiKeVGJZPyEX2VbsSD
// From assets/json/resources/01ae7d6e3.3ee45.json (total_win_controller prefab)
// Host node: digits_root
// Properties: rollDuration, node, displayController

const { ccclass, property } = cc._decorator;

@ccclass('digits_root')
export default class DigitsRoot extends cc.Component {
    @property
    rollDuration: number = 1;

    @property(cc.Component)
    displayController: cc.Component = null;
}
