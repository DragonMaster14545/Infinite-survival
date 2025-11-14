import BulletHeavenPlayer from "./saveable/bullet_heaven_player.js";

export default class BulletHeavenGlobals {
    /** @type {BulletHeavenGlobals} */
    static instance = null

    /** @type {HTMLCanvasElement} */
    canvas = null;
    /** @type {BulletHeavenPlayer} */
    player = null;
    /** @type {HTMLElement} */
    uiDiv = null;
    /** @type {{width: number, height: number}} */
    virtualSize = null;
    joystickData = {x: 0, y: 0, leveledX: 0, leveledY: 0, distance: 0, angle: 0};
}

if (!BulletHeavenGlobals.instance) {
    BulletHeavenGlobals.instance = new BulletHeavenGlobals();
    window.tmpBulletHeavenGlobals = BulletHeavenGlobals.instance;
}
