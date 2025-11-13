import Artifact from "../../artifacts/artifact.js";
import Chest from "../chest.js";

export default class BasicChest extends Chest {
    shape = "chest";
    color = "#8B4513";
    defaultSpawnTime = 60*2.5;
    name = "Basic Chest";

    minRarity = Artifact.Rarity.COMMON;
    maxRarity = Artifact.Rarity.UNCOMMON;
    extraLuck = 0;
    luckMultiplier = 1;
}