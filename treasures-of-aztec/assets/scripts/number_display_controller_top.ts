// Matches serialized component id in build: e13cc9FLShL66GevrFVSv5p
// From assets/json/resources/08aae3800.c32fc.json (free_spin_multiplier_controller prefab)
// Host node: number_display_controller_top
// Properties: maxContainerSize, enableComma, enableDecimal, kSprite, nodeNumberWidth,
// nodeNumberY, nodeNumberScale, commaWidth, commaScale, decimalWidth, decimalScale,
// decimalNumberWidth, decimalNumberY, decimalNumberScale, multiplySpriteWidth,
// multiplySpriteY, multiplySpriteScale, blurScale, spriteColor, enablePrefixNumber,
// node, numberContainer, numberSprite

const { ccclass, property } = cc._decorator;

@ccclass('number_display_controller_top')
export default class NumberDisplayControllerTop extends cc.Component {
    @property
    maxContainerSize: number = 300;

    @property
    enableComma: boolean = false;

    @property
    enableDecimal: boolean = false;

    @property(cc.SpriteFrame)
    kSprite: cc.SpriteFrame = null;

    @property
    nodeNumberWidth: number = 110;

    @property
    nodeNumberY: number = -5;

    @property
    nodeNumberScale: number = 1.43;

    @property
    commaWidth: number = 0;

    @property
    commaScale: number = 1;

    @property
    decimalWidth: number = 0;

    @property
    decimalScale: number = 1;

    @property
    decimalNumberWidth: number = 0;

    @property
    decimalNumberY: number = 0;

    @property
    decimalNumberScale: number = 1;

    @property
    multiplySpriteWidth: number = 115;

    @property
    multiplySpriteY: number = -15;

    @property
    multiplySpriteScale: number = 1.43;

    @property
    blurScale: number = 0;

    @property
    spriteColor: string = '#FFFFFF';

    @property
    enablePrefixNumber: boolean = true;

    @property(cc.Node)
    numberContainer: cc.Node = null;

    @property(cc.Sprite)
    numberSprite: cc.Sprite = null;
}
