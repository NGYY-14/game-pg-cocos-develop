// Matches serialized component id in build: 05b6c8yPn1LZIH3AnSTBq8U
// From assets/json/resources/09e1d97b6.0ec59.json (symbol_payout_controller prefab)
// Host node: description_text
// Properties: followFont, domainKey, fontKey, _N$colorKey, node

const { ccclass, property } = cc._decorator;

@ccclass('description_text')
export default class DescriptionText extends cc.Component {
    @property
    followFont: boolean = true;

    @property
    domainKey: string = 'setting';

    @property
    fontKey: string = 'font_style';

    @property
    _N$colorKey: string = 'desc_colo';
}
