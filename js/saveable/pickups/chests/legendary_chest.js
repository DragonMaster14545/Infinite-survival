import Artifact from "../../artifacts/artifact.js";
import Chest from "../chest.js";

export default class LegendaryChest extends Chest {
    shape = "chest";
    color = "#FFD700";
    defaultSpawnTime = -1;
    name = "Legendary Chest";

    minRarity = Artifact.Rarity.RARE;
    maxRarity = Artifact.Rarity.LEGENDARY;
    extraLuck = 2;
    luckMultiplier = 2;
}