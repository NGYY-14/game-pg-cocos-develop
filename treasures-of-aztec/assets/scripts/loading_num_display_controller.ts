// Matches serialized component id in build: e13cc9FLShL66GevrFVSv5p
// From assets/json/resources/056091ef0.b2eaf.json (bonus_loading_controller prefab)
// Host node: loading_num_display_controller
// Properties: maxContainerSize, enableComma, enableDecimal, kSprite, nodeNumberWidth,
// nodeNumberScale, commaWidth, commaScale, decimalWidth, decimalScale,
// decimalNumberWidth, decimalNumberY, decimalNumberScale, multiplySpriteWidth,
// multiplySpriteScale, blurScale, spriteColor, node, numberContainer, numberSprite

const { ccclass, property } = cc._decorator;

@ccclass('loading_num_display_controller')
export default class LoadingNumDisplayController extends cc.Component {
    @property
    maxContainerSize: number = 200;

    @property
    enableComma: boolean = false;

    @property
    enableDecimal: boolean = false;

    @property(cc.SpriteFrame)
    kSprite: cc.SpriteFrame = null;

    @property
    nodeNumberWidth: number = 1.43;

    @property
    nodeNumberScale: number = 1;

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

    @property(cc.Sprite)
    numberSprite: cc.Sprite = null;
}
