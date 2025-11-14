import Keyboard from "./input/keyboard.js";
import GlobalPlayer from "./games/global/saveable/global_player.js";

export default class Globals {
    /** @type {Globals} */
    static instance = null

    /** @type {Keyboard} */
    keyboard = null;

    /** @type {GlobalPlayer} */
    player = null;

    load(data) {
        this.player = new GlobalPlayer().load(data);
    }
    save() {
        return this.player.save()
    }
}

if (!Globals.instance) {
    Globals.instance = new Globals();
    window.tmpGlobals = Globals.instance;

    Globals.instance.keyboard = new Keyboard().begin();
}
