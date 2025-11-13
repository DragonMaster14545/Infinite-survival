import Artifact from "../../artifacts/artifact.js";
import Chest from "../chest.js";

export default class ReinforcedChest extends Chest {
    shape = "chest";
    color = "#888888";
    defaultSpawnTime = -1;
    name = "Reinforced Chest";

    minRarity = Artifact.Rarity.COMMON;
    maxRarity = Artifact.Rarity.RARE;
    extraLuck = 1;
    luckMultiplier = 1.5;
}