import Globals from "../../globals.js";
import Pickup from "./pickup.js";

export default class Heart extends Pickup {
    shape = "heart";
    color = "red";
    defaultSpawnTime = 60*2;
    name = "Heart";

    collected() {
        Globals.instance.player.heal(Globals.instance.player.attributes.getValue(["heartHealingAmount"]))
    }
}