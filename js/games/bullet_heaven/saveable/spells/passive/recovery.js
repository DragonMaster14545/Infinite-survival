import PassiveSpell from "../passive_spell.js";
import { AttributeImprovement, AttributeModifier } from "../../../../../logic/attributes.js";

export default class Recovery extends PassiveSpell {
    name = "Recovery";
    description = "Increases hp regen";

    getBaseAttributeImprovements() {
        return [
            new AttributeImprovement().loadAdvanced(["healthRegeneration"], AttributeModifier.TYPE.ADD, 0.05)
        ]
    }
    getAttributeImprovementsPerLevel() {
        return this.getBaseAttributeImprovements();
    }
}
