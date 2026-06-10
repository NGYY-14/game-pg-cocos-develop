// Matches serialized component id in build: 6ce4aSiKeVGJZPyEX2VbsSD
// From assets/json/resources/70a3a6f1-9d96-4903-b10a-6f6ee268461c.d874c.json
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
