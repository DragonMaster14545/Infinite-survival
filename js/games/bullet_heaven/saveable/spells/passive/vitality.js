import PassiveSpell from "../passive_spell.js";
import { AttributeImprovement, AttributeModifier } from "../../../../../logic/attributes.js";

export default class Vitality extends PassiveSpell {
    name = "Vitality";
    description = "Increases max health";

    getBaseAttributeImprovements() {
        return [
            new AttributeImprovement().loadAdvanced(["maxHealth"], AttributeModifier.TYPE.ADD, 10)
        ]
    }
    getAttributeImprovementsPerLevel() {
        return this.getBaseAttributeImprovements();
    }
}
