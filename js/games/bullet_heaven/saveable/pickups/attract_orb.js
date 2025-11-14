import BulletHeavenGlobals from "../../bullet_heaven_globals.js";
import Pickup from "./pickup.js";

export default class AttractOrb extends Pickup {
    shape = "orb";
    color = "#0000FF";
    defaultSpawnTime = 60*5;
    name = "Attract Orb";
    size = 20;
    
    async collected() {
        const timeToCollectAll = 1*1000;
        const timePerXpOrb = timeToCollectAll / BulletHeavenGlobals.instance.player.xpOrbs.length;
        for (let xpOrb of [...BulletHeavenGlobals.instance.player.xpOrbs]) {
            xpOrb.collected();
            await new Promise(resolve => setTimeout(resolve, timePerXpOrb));
        }
    }
}
