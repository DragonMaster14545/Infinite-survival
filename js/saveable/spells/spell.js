import SaveableObject from "../saveable_object.js";
import OmegaNum from "../../lib/OmegaNum.js";

export default class Spell extends SaveableObject {
    name = "";
    description = "";
    id = "";
    
    //These get applied to the players attributes. In the case of passive spells, these just apply the buffs they should apply. In the case of active spells, these determine the actual spells stats
    getBaseAttributeImprovements() {
        return []
    }
    getAttributeImprovementsPerLevel() {
        return []
    }
    getSpecialLevels() {
        return {}
    }

    //Actual instance data
    level = 0;
    cooldown = 0;

    getBaseStats() {
        return {
            damage: OmegaNum(1),
            cooldown: 1,
            range: 1,
            critChance: 1,
            critMultiplier: 1,
            canMultitarget: false,
            projectileSpeed: 1,
            projectileSize: 1,
            projectileCount: 1,
            projectilePiercing: 1,
            projectileBounceCount: 0,
            projectileDurability: 1,
            projectileIsHoming: false,
            projectileHomingForce: 1,
            projectileAoeRange: 0,
            projectileAoeDamageMultiplier: 0.1,
            projectileCanAoeOnPierce: false,
            projectileCanAoeOnBounce: false,
            projectileKnockback: 0,
            projectileLifeSteal: 0,
        }
    }

    load(data,id) {
        this.id = id;

        this.level = data.level || 0;
        this.cooldown = data.cooldown || 0;
        return this;
    }

    save() {
        return {
            level: this.level,
            cooldown: this.cooldown,
        }
    }

    getLevelAttributeImprovements(level) {
        let improvements = [];
        const specialLevel = this.getSpecialLevels()[level.toString()];
        if (specialLevel) {
            if (specialLevel.addBaseImprovements) {
                improvements.push(...this.getAttributeImprovementsPerLevel());
            }
            improvements.push(...specialLevel.attributeImprovements);
        } else {
            improvements.push(...this.getAttributeImprovementsPerLevel());
        }
        return improvements;
    }

    tick(delta) {}

    render(ctx) {}
}
