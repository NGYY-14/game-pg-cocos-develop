// Matches serialized component id in build: e13cc9FLShL66GevrFVSv5p
// From assets/json/resources/09e1d97b6.0ec59.json (symbol_payout_controller prefab)
// Host node: label_body_4
// Properties: maxContainerSize, enableComma, enableDecimal, kSprite, nodeNumberWidth,
// nodeNumberY, nodeNumberScale, commaWidth, commaScale, decimalWidth, decimalScale,
// decimalNumberWidth, decimalNumberY, decimalNumberScale, multiplySpriteWidth,
// multiplySpriteY, multiplySpriteScale, layoutSpacingX, blurScale, spriteColor,
// enablePrefixNumber, node, numberContainer, numberSprite

const { ccclass, property } = cc._decorator;

@ccclass('label_body_4')
export default class LabelBody4 extends cc.Component {
    @property
    maxContainerSize: number = 140;

    @property
    enableComma: boolean = false;

    @property
    enableDecimal: boolean = false;

    @property(cc.SpriteFrame)
    kSprite: cc.SpriteFrame = null;

    @property
    nodeNumberWidth: number = 31;

    @property
    nodeNumberY: number = 0;

    @property
    nodeNumberScale: number = 0.7;

    @property
    commaWidth: number = 0;

    @property
    commaScale: number = 0;

    @property
    decimalWidth: number = 0;

    @property
    decimalScale: number = 0;

    @property
    decimalNumberWidth: number = 0;

    @property
    decimalNumberY: number = 0;

    @property
    decimalNumberScale: number = 0;

    @property
    multiplySpriteWidth: number = 0;

    @property
    multiplySpriteY: number = 0;

    @property
    multiplySpriteScale: number = 0;

    @property
    layoutSpacingX: number = -10;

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
