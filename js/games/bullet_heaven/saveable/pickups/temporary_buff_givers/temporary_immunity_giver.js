import TemporaryBuffGiver from "../temporary_buff_giver.js";

export default class TemporaryImmunityGiver extends TemporaryBuffGiver {
    color = "blue";
    defaultSpawnTime = 60*3;
    spawnOffsetPercentage = 0.25;
    
    type = "immunity";
}