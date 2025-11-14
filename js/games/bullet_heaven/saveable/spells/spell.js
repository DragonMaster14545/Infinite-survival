import SaveableObject from "../../../../saveable/saveable_object.js";
import OmegaNum from "../../../../lib/OmegaNum.js";
import BulletHeavenGlobals from "../../bullet_heaven_globals.js";

export default class Spell extends SaveableObject {
    name = "";
    description = "";
    optionsPicked = {};
    id = "";
    
    //These get applied to the players attributes. In the case of passive spells, these just apply the buffs they should apply. In the case of active spells, these determine the actual spells stats
    getBaseAttributeImprovements() {
        return []
    }
    getAttributeImprovementsPerLevel() {
        return []
    }
    //Levels are keys, values are objects with addBaseImprovements (boolean) either:
    //- attributeImprovements (array of attribute improvements)
    //- options (An array of dictionaries with a name key and an attributeImprovements key)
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
            effectMultiplier: 1,
            effectDuration: 1,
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
            projectileCanHitSameEnemy: false,
        }
    }

    load(data,id) {
        this.id = id;

        this.level = data.level || 0;
        this.cooldown = data.cooldown || 0;
        this.optionsPicked = data.optionsPicked || {};
        return this;
    }

    save() {
        return {
            level: this.level,
            cooldown: this.cooldown,
            optionsPicked: this.optionsPicked,
        }
    }

    getLevelAttributeImprovements(level) {
        if (level <= 0) return [];
        if (level == 1) {
            return this.getBaseAttributeImprovements();
        }

        let improvements = [];
        const specialLevel = this.getSpecialLevels()[level.toString()];
        if (specialLevel) {
            if (specialLevel.addBaseImprovements) {
                improvements.push(...this.getAttributeImprovementsPerLevel());
            }

            if (specialLevel.options) {
                if (this.optionsPicked[level.toString()] !== undefined) {
                    improvements.push(...specialLevel.options[this.optionsPicked[level.toString()]].attributeImprovements);
                }
            } 
            if (specialLevel.attributeImprovements) {
                improvements.push(...specialLevel.attributeImprovements);
            }
        } else {
            improvements.push(...this.getAttributeImprovementsPerLevel());
        }
        return improvements;
    }

    getLevelAttributeImprovementsFormated(level,optionToPick = null) {
        let output = this.getLevelAttributeImprovements(level).map(attributeImprovement => attributeImprovement.format(BulletHeavenGlobals.instance.player.attributes,true)).join("\n");
        const specialLevel = this.getSpecialLevels()[level.toString()];
        if (specialLevel && specialLevel.options) {
            if (optionToPick !== null) {
                output += "\n"+specialLevel.options[optionToPick].attributeImprovements.map(attributeImprovement => attributeImprovement.format(BulletHeavenGlobals.instance.player.attributes,true)).join("\n");
            } else {
                output += "\nAllows you to pick evolutions"
            }
        }

        if (output.startsWith("\n")) {
            output = output.slice(1);
        }
        if (level == 1) {
            output = this.description+"\n\n"+output;
        }
        return output;
    }

    tick(delta) {}

    render(ctx) {}
}
