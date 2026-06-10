// Matches serialized component id in build: 5433abTOL1C1bO5cGJSHlkr
// From assets/json/resources/018f9d176.c4560.json (feature_buy_controller prefab)
// Host node: confirm_btn
// Properties: animDuration, initScaleX, initScaleY, targetScaleX, targetScaleY,
// node, hoverEffectNode

const { ccclass, property } = cc._decorator;

@ccclass('confirm_btn')
export default class ConfirmBtn extends cc.Component {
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
