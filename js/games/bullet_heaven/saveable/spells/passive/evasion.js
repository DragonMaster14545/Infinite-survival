import PassiveSpell from "../passive_spell.js";
import { AttributeImprovement, AttributeModifier } from "../../../../../logic/attributes.js";

export default class Evasion extends PassiveSpell {
    name = "Evasion";
    description = "Increases evasion";

    getBaseAttributeImprovements() {
        return [
            new AttributeImprovement().loadAdvanced(["evasion"], AttributeModifier.TYPE.ADD, 0.025)
        ]
    }
    getAttributeImprovementsPerLevel() {
        return this.getBaseAttributeImprovements();
    }
}
