// Matches serialized component id in build: e13cc9FLShL66GevrFVSv5p
// From assets/json/resources/01ae7d6e3.3ee45.json (total_win_controller prefab)
// Host node: num_display_controller
// Properties: maxContainerSize, enableComma, enableDecimal, kSprite, nodeNumberWidth,
// nodeNumberY, nodeNumberScale, commaWidth, commaScale, decimalWidth, decimalScale,
// decimalNumberWidth, decimalNumberY, decimalNumberScale, multiplySpriteWidth,
// multiplySpriteScale, blurScale, spriteColor, node, numberContainer, numberSprite

const { ccclass, property } = cc._decorator;

@ccclass('num_display_controller')
export default class NumDisplayController extends cc.Component {
    @property
    maxContainerSize: number = 1000;

    @property
    enableComma: boolean = true;

    @property
    enableDecimal: boolean = true;

    @property(cc.SpriteFrame)
    kSprite: cc.SpriteFrame = null;

    @property
    nodeNumberWidth: number = 140;

    @property
    nodeNumberY: number = 0;

    @property
    nodeNumberScale: number = 1.43;

    @property
    commaWidth: number = 60;

    @property
    commaScale: number = 1.43;

    @property
    decimalWidth: number = 140;

    @property
    decimalScale: number = 1.43;

    @property
    decimalNumberWidth: number = 140;

    @property
    decimalNumberY: number = 0;

    @property
    decimalNumberScale: number = 1.43;

    @property
    multiplySpriteWidth: number = 0;

    @property
    multiplySpriteScale: number = 1.43;

    @property
    blurScale: number = 0;

    @property
    spriteColor: string = '#FFFFFF';

    @property(cc.Node)
    numberContainer: cc.Node = null;

    @property(cc.Sprite)
    numberSprite: cc.Sprite = null;
}
