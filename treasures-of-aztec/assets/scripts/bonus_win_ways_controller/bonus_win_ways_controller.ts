// Matches serialized component id in build: 5f012mROe5KUZGvm9HBfm5c
// From assets/json/resources/70a3a6f1-9d96-4903-b10a-6f6ee268461c.d874c.json
// Host node: bonus_win_ways_controller
// Properties: node, numDisplayController, numRollController, emptyWayNode,
// titleSprite, winWaysLayout

const { ccclass, property } = cc._decorator;

@ccclass('bonus_win_ways_controller')
export default class BonusWinWaysController extends cc.Component {
    @property(cc.Component)
    numDisplayController: cc.Component = null;

    @property(cc.Component)
    numRollController: cc.Component = null;

    @property(cc.Node)
    emptyWayNode: cc.Node = null;

    @property(cc.Node)
    titleSprite: cc.Node = null;

    @property(cc.Node)
    winWaysLayout: cc.Node = null;
}
