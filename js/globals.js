import Keyboard from "./input/keyboard.js";

export default class Globals {
    /** @type {Globals} */
    static instance = null

    /** @type {Keyboard} */
    keyboard = null;
}

if (!Globals.instance) {
    Globals.instance = new Globals();
    window.tmpGlobals = Globals.instance;

    Globals.instance.keyboard = new Keyboard().begin();
}
