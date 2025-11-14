import PassiveSpell from "../passive_spell.js";
import { AttributeImprovement, AttributeModifier } from "../../../../../logic/attributes.js";

export default class Wisdom extends PassiveSpell {
    name = "Wisdom";
    description = "Increases xp gain";

    getBaseAttributeImprovements() {
        return [
            new AttributeImprovement().loadAdvanced(["xpMultiplier"], AttributeModifier.TYPE.MULTIPLY, 1.1)
        ]
    }
    getAttributeImprovementsPerLevel() {
        return this.getBaseAttributeImprovements();
    }
}
