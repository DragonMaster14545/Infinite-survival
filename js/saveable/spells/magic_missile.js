import ActiveSpell from "./active_spell.js";
import { AttributeImprovement, AttributeModifier } from "../../logic/attributes.js";
import OmegaNum from "../../lib/OmegaNum.js";

export default class MagicMissile extends ActiveSpell {
    name = "Magic Missile";
    description = "Launches a magic missile at the enemy";

    projectileShape = "circle";
    projectileCollisionShape = "circle";
    projectileColor = "purple";
    oneProjectilePerEnemy = true;

    getBaseAttributeImprovements() {
        return []
    }
    getAttributeImprovementsPerLevel() {
        return [
            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "damage"], AttributeModifier.TYPE.MULTIPLY, OmegaNum(1.1)),
        ];
    }

    getBaseStats() {
        return {...super.getBaseStats(), damage: OmegaNum(2), cooldown: 1.5, range: 2.5}
    }
}
