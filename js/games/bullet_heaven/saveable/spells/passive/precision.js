import PassiveSpell from "../passive_spell.js";
import { AttributeImprovement, AttributeModifier } from "../../../../../logic/attributes.js";

export default class Precision extends PassiveSpell {
    name = "Precision";
    description = "Increases crit chance";

    getBaseAttributeImprovements() {
        return [
            new AttributeImprovement().loadAdvanced(["generalSpellStats","critChance"], AttributeModifier.TYPE.ADD, 0.05)
        ]
    }
    getAttributeImprovementsPerLevel() {
        return this.getBaseAttributeImprovements();
    }
}
