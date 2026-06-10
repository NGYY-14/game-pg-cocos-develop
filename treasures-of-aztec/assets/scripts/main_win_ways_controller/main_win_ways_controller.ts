// Matches serialized component id in build: 5f012mROe5KUZGvm9HBfm5c
// From assets/json/resources/03405c01f.b4900.json (main_win_ways_controller prefab)
// Host node: main_win_ways_controller
// Properties: node, numDisplayController, numRollController, emptyWayNode,
// titleSprite, winWaysLayout

const { ccclass, property } = cc._decorator;

@ccclass('main_win_ways_controller')
export default class MainWinWaysController extends cc.Component {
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
