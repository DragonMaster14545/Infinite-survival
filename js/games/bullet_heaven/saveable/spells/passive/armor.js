import PassiveSpell from "../passive_spell.js";
import { AttributeImprovement, AttributeModifier } from "../../../../../logic/attributes.js";

export default class Armor extends PassiveSpell {
    name = "Armor";
    description = "Increases armor";

    getBaseAttributeImprovements() {
        return [
            new AttributeImprovement().loadAdvanced(["armor"], AttributeModifier.TYPE.ADD, 0.1)
        ]
    }
    getAttributeImprovementsPerLevel() {
        return this.getBaseAttributeImprovements();
    }
}
    