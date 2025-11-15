import TemporaryBuffGiver from "../temporary_buff_giver.js";

export default class TemporaryMoreDamageGiver extends TemporaryBuffGiver {
    color = "red";
    defaultSpawnTime = 60*3;
    spawnOffsetPercentage = 0.75;
    
    type = "moreDamage";
}