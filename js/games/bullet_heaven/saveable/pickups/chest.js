import BulletHeavenGlobals from "../../bullet_heaven_globals.js";
import Artifact from "../artifacts/artifact.js";
import Pickup from "./pickup.js";

export default class Chest extends Pickup {
    shape = "chest";
    color = "#8B4513";
    defaultSpawnTime = -1;
    name = "Chest";
    size = 25;

    minRarity = Artifact.Rarity.COMMON;
    maxRarity = Artifact.Rarity.UNCOMMON;
    extraLuck = 0;
    luckMultiplier = 1;

    collected() {
        BulletHeavenGlobals.instance.player.openArtifactPickMenu(this.minRarity, this.maxRarity, this.extraLuck, this.luckMultiplier);
    }
}