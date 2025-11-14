import Effect from "./effect.js";
import { AttributeImprovement, AttributeModifier } from "../../../../logic/attributes.js";

export default class Immune extends Effect {
    name = "Immune";
    description = "The enemy is immune to damage";
    color = "lightblue";

    getAttributeImprovements(enemy) {
        return [
            new AttributeImprovement().loadAdvanced(["damageMultiplier"], AttributeModifier.TYPE.MULTIPLY, 0),
        ];
    }
}
