import TemporaryBuffGiver from "../temporary_buff_giver.js";

export default class TemporaryMoreSpeedGiver extends TemporaryBuffGiver {
    color = "yellow";
    defaultSpawnTime = 60*3;
    spawnOffsetPercentage = 0.5;
    
    type = "moreSpeed";
}