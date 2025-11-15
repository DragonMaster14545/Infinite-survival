import BulletHeavenGlobals from "../../bullet_heaven_globals.js";
import Pickup from "./pickup.js";

export default class TemporaryBuffGiver extends Pickup {
    shape = "star";
    color = "black";
    defaultSpawnTime = -1;
    name = "Temporary Buff Giver";

    type = "";

    collected() {
        const player = BulletHeavenGlobals.instance.player;
        player.addTemporaryBuff(this.type, player.attributes.getValue(["temporaryBuffStats", this.type, "duration"]), player.attributes.getValue(["temporaryBuffStats", this.type, "multiplier"]))
    }
}
