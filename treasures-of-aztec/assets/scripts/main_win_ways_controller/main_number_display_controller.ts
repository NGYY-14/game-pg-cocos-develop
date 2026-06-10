// Matches serialized component id in build: e13cc9FLShL66GevrFVSv5p
// From assets/json/resources/03405c01f.b4900.json (main_win_ways_controller prefab)
// Host node: number_display_controller
// Properties: maxContainerSize, enableComma, enableDecimal, kSprite, nodeNumberWidth,
// nodeNumberScale, commaWidth, commaScale, decimalWidth, decimalScale, decimalNumberWidth,
// decimalNumberY, decimalNumberScale, multiplySpriteWidth, multiplySpriteScale, blurScale,
// spriteColor, node, numberContainer, numberSprite

const { ccclass, property } = cc._decorator;

@ccclass('number_display_controller')
export default class NumberDisplayController extends cc.Component {
    @property
    maxContainerSize: number = 155;

    @property
    enableComma: boolean = false;

    @property
    enableDecimal: boolean = false;

    @property(cc.SpriteFrame)
    kSprite: cc.SpriteFrame = null;

    @property
    nodeNumberWidth: number = 35;

    @property
    nodeNumberY: number = 0;

    @property
    nodeNumberScale: number = 1.1;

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
    multiplySpriteWidth: number = 0;

    @property
    multiplySpriteScale: number = 1;

    @property
    blurScale: number = 0;

    @property
    spriteColor: string = '#FFFFFF';

    @property(cc.Node)
    numberContainer: cc.Node = null;

    @property([cc.SpriteFrame])
    numberSprite: cc.SpriteFrame[] = [];
}
