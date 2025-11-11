import Player from "./saveable/player.js";
import Keyboard from "./input/keyboard.js";

export default class Globals {
    /** @type {Globals} */
    static instance = null

    /** @type {HTMLCanvasElement} */
    canvas = null;
    /** @type {Player} */
    player = null;
    /** @type {HTMLElement} */
    uiDiv = null;
    /** @type {Keyboard} */
    keyboard = null;
    /** @type {{width: number, height: number}} */
    virtualSize = null;
    joystickData = {x: 0, y: 0, leveledX: 0, leveledY: 0, distance: 0, angle: 0};
}

if (!Globals.instance) {
    Globals.instance = new Globals();
    window.tmpGlobals = Globals.instance;

    Globals.instance.keyboard = new Keyboard().begin();
}
