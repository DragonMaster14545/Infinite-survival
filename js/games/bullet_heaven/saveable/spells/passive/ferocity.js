import PassiveSpell from "../passive_spell.js";
import { AttributeImprovement, AttributeModifier } from "../../../../../logic/attributes.js";

export default class Ferocity extends PassiveSpell {
    name = "Ferocity";
    description = "Increases crit multiplier";

    getBaseAttributeImprovements() {
        return [
            new AttributeImprovement().loadAdvanced(["generalSpellStats","critMultiplier"], AttributeModifier.TYPE.ADD, 0.2)
        ]
    }
    getAttributeImprovementsPerLevel() {
        return this.getBaseAttributeImprovements();
    }
}
