// Matches serialized component id in build: e13cc9FLShL66GevrFVSv5p
// From assets/json/resources/070a7d347.da504.json (infoboard_controller prefab)
// Host node: effect_num_holder
// Properties: maxContainerSize, enableComma, kSprite, dstBlendFactor, nodeNumberWidth,
// nodeNumberScale, commaWidth, commaScale, decimalWidth, decimalScale, decimalNumberWidth,
// decimalNumberY, decimalNumberScale, multiplySpriteScale, blurScale, spriteColor,
// enablePrefixNumber, node, numberContainer, numberSprite

const { ccclass, property } = cc._decorator;

@ccclass('effect_num_holder')
export default class EffectNumHolder extends cc.Component {
    @property
    maxContainerSize: number = 500;

    @property
    enableComma: boolean = false;

    @property
    enableDecimal: boolean = false;

    @property(cc.SpriteFrame)
    kSprite: cc.SpriteFrame = null;

    @property
    dstBlendFactor: number = 771;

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

    @property
    layoutSpacingX: number = 10;

    @property(cc.Node)
    numberContainer: cc.Node = null;

    @property(cc.Sprite)
    numberSprite: cc.Sprite = null;
}
