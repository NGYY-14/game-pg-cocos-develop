// Matches serialized component id in build: 9a5267/0tFMyJ+lPa9lqd9F
// From assets/json/resources/0c6b7a28c.56da5.json (scatter_payout_effect_player prefab)
// Host node: scatter_effect_foreground_controller
// Properties: node (inherited from cc.Component), holder, vfxCAnim, vfxFAnim, particle

const { ccclass, property } = cc._decorator;

@ccclass
export default class ScatterEffectForegroundController extends cc.Component {
    @property(cc.Node)
    holder: cc.Node = null;

    @property(cc.Animation)
    vfxCAnim: cc.Animation = null;

    @property(cc.Animation)
    vfxFAnim: cc.Animation = null;

    @property(cc.ParticleSystem)
    particle: cc.ParticleSystem = null;
}
