import Effect from "./effect.js";
import OmegaNum from "../../../../lib/OmegaNum.js";

export default class Poisoned extends Effect {
    name = "Poisoned";
    description = "Poisoned deals damage over time";
    color = "darkgreen";

    tick(delta, enemy) {
        enemy.takeDamage(OmegaNum(this.multiplier).mul(delta/1000));
        return super.tick(delta, enemy);
    }
}
