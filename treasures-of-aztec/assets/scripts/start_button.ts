// Matches serialized component id in build: 5433abTOL1C1bO5cGJSHlkr
// From assets/json/resources/056091ef0.b2eaf.json (bonus_loading_controller prefab)
// Host node: start_button
// Properties: animDuration, initScaleX, initScaleY, targetScaleX, targetScaleY,
// node (inherited from cc.Component), hoverEffectNode

const { ccclass, property } = cc._decorator;

@ccclass
export default class StartButton extends cc.Component {
    @property
    animDuration: number = 0.8;

    @property
    initScaleX: number = 2;

    @property
    initScaleY: number = 2;

    @property
    targetScaleX: number = 2.2;

    @property
    targetScaleY: number = 2.2;

    @property(cc.Node)
    hoverEffectNode: cc.Node = null;
}
