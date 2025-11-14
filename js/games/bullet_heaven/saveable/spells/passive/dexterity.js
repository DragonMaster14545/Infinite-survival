import PassiveSpell from "../passive_spell.js";
import { AttributeImprovement, AttributeModifier } from "../../../../../logic/attributes.js";

export default class Dexterity extends PassiveSpell {
    name = "Dexterity";
    description = "Decreases cooldown";

    getBaseAttributeImprovements() {
        return [
            new AttributeImprovement().loadAdvanced(["generalSpellStats","cooldown"], AttributeModifier.TYPE.MULTIPLY, 0.95)
        ]
    }
    getAttributeImprovementsPerLevel() {
        return this.getBaseAttributeImprovements();
    }
}
