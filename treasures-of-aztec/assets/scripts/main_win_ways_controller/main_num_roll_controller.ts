// Matches serialized component id in build: 6ce4aSiKeVGJZPyEX2VbsSD
// From assets/json/resources/03405c01f.b4900.json (main_win_ways_controller prefab)
// Host node: number_display_controller (second component)
// Properties: rollDuration, node, displayController

const { ccclass, property } = cc._decorator;

@ccclass('num_roll_controller')
export default class NumRollController extends cc.Component {
    @property
    rollDuration: number = 0.5;

    @property(cc.Component)
    displayController: cc.Component = null;
}
