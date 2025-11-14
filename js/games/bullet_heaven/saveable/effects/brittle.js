import Effect from "./effect.js";
import { AttributeImprovement, AttributeModifier } from "../../../../logic/attributes.js";

export default class Brittle extends Effect {
    name = "Brittle";
    description = "The enemy is brittle, and takes more damage";
    color = "orange";

    getAttributeImprovements(enemy) {
        return [
            new AttributeImprovement().loadAdvanced(["damageMultiplier"], AttributeModifier.TYPE.MULTIPLY, 2*this.multiplier),
        ];
    }
}
