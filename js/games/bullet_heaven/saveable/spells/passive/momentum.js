import PassiveSpell from "../passive_spell.js";
import { AttributeImprovement, AttributeModifier } from "../../../../../logic/attributes.js";

export default class Momentum extends PassiveSpell {
    name = "Momentum";
    description = "Increases movement speed";

    getBaseAttributeImprovements() {
        return [
            new AttributeImprovement().loadAdvanced(["speed"], AttributeModifier.TYPE.ADD, 4)
        ]
    }
    getAttributeImprovementsPerLevel() {
        return this.getBaseAttributeImprovements();
    }
}
