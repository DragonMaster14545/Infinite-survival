import PassiveSpell from "../passive_spell.js";
import { AttributeImprovement, AttributeModifier } from "../../../../../logic/attributes.js";

export default class Intelligence extends PassiveSpell {
    name = "Intelligence";
    description = "Increases damage";

    getBaseAttributeImprovements() {
        return [
            new AttributeImprovement().loadAdvanced(["generalSpellStats","damage"], AttributeModifier.TYPE.MULTIPLY, 1.15)
        ]
    }
    getAttributeImprovementsPerLevel() {
        return this.getBaseAttributeImprovements();
    }
}
