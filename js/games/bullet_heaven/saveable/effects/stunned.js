import Effect from "./effect.js";
import { AttributeImprovement, AttributeModifier } from "../../../../logic/attributes.js";

export default class Stunned extends Effect {
    name = "Stunned";
    description = "The enemy is stunned, and cannot move";
    color = "gray";

    getAttributeImprovements(enemy) {
        return [
            new AttributeImprovement().loadAdvanced(["speed"], AttributeModifier.TYPE.MULTIPLY, 0),
        ];
    }
}
