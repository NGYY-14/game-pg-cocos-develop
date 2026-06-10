// Matches serialized component id in build: d3e59IcCjZJX4DWLSKAk0C5
// From assets/json/resources/08aae3800.c32fc.json (free_spin_multiplier_controller prefab)
// Host node: free_spin_multiplier_controller
// Properties: node, topNumDisplayController, numDisplayController, multiplierHolder,
// vfxDNode, vfxAAnim, particle, movingHolder

const { ccclass, property } = cc._decorator;

@ccclass('free_spin_multiplier_controller')
export default class FreeSpinMultiplierController extends cc.Component {
    @property(cc.Component)
    topNumDisplayController: cc.Component = null;

    @property(cc.Component)
    numDisplayController: cc.Component = null;

    @property(cc.Node)
    multiplierHolder: cc.Node = null;

    @property(cc.Node)
    vfxDNode: cc.Node = null;

    @property(cc.Animation)
    vfxAAnim: cc.Animation = null;

    @property(cc.Node)
    particle: cc.Node = null;

    @property(cc.Node)
    movingHolder: cc.Node = null;
}
