import Effect from "./effect.js";
import { AttributeImprovement, AttributeModifier } from "../../../../logic/attributes.js";

export default class Frozen extends Effect {
    name = "Frozen";
    description = "The enemy is frozen, and moves slower";
    color = "blue";

    getAttributeImprovements(enemy) {
        return [
            new AttributeImprovement().loadAdvanced(["speed"], AttributeModifier.TYPE.MULTIPLY, 0.9/this.multiplier),
        ];
    }
}
