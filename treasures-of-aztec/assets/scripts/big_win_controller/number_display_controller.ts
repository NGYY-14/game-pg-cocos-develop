// Matches serialized component id in build: e13cc9FLShL66GevrFVSv5p
// From assets/json/resources/08c0d59a3.d6ad0.json (big_win_controller prefab)
// Host node: number_display_controller
// Properties: maxContainerSize, kSprite, nodeNumberWidth, nodeNumberScale, commaY,
// commaScale, decimalY, decimalScale, decimalNumberWidth, decimalNumberY,
// decimalNumberScale, multiplySpriteWidth, multiplySpriteScale, layoutSpacingX,
// spriteColor, node, numberContainer, numberSprite, numberBlurSprite

const { ccclass, property } = cc._decorator;

@ccclass('number_display_controller')
export default class NumberDisplayController extends cc.Component {
    @property
    maxContainerSize: number = 900;

    @property(cc.SpriteFrame)
    kSprite: cc.SpriteFrame = null;

    @property
    nodeNumberWidth: number = 1.33;

    @property
    nodeNumberScale: number = -40;

    @property
    commaY: number = 1.33;

    @property
    commaScale: number = -40;

    @property
    decimalY: number = 1.33;

    @property
    decimalScale: number = -40;

    @property
    decimalNumberWidth: number = 148;

    @property
    decimalNumberY: number = 0;

    @property
    decimalNumberScale: number = 1.33;

    @property
    multiplySpriteWidth: number = 0;

    @property
    multiplySpriteScale: number = 0;

    @property
    layoutSpacingX: number = -10;

    @property
    spriteColor: string = '#FFFFFF';

    @property(cc.Node)
    numberContainer: cc.Node = null;

    @property(cc.Sprite)
    numberSprite: cc.Sprite = null;

    @property(cc.Sprite)
    numberBlurSprite: cc.Sprite = null;
}
