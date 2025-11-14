import BulletHeavenGlobals from "../../bullet_heaven_globals.js";
import Pickup from "./pickup.js";

export default class Heart extends Pickup {
    shape = "heart";
    color = "red";
    defaultSpawnTime = 60*2;
    name = "Heart";

    collected() {
        BulletHeavenGlobals.instance.player.heal(BulletHeavenGlobals.instance.player.attributes.getValue(["heartHealingAmount"]))
    }
}