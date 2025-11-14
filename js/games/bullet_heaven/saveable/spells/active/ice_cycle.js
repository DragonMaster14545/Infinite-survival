import ActiveSpell from "../active_spell.js";
import { AttributeImprovement, AttributeModifier } from "../../../../../logic/attributes.js";
import OmegaNum from "../../../../../lib/OmegaNum.js";
import BulletHeavenGlobals from "../../../bullet_heaven_globals.js";

export default class IceCycle extends ActiveSpell {
    name = "Ice Cycle";
    description = "Launches a ice cycle at the enemy, freezing it";
    elements = ["ice"];

    projectileShape = "triangle";
    projectileCollisionShape = "circle";
    projectileColor = "blue";

    getBaseAttributeImprovements() {
        return []
    }
    getAttributeImprovementsPerLevel() {
        return [
            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "damage"], AttributeModifier.TYPE.MULTIPLY, OmegaNum(1.1)),
        ];
    }
    getSpecialLevels() {
        return {
            "3": {
                attributeImprovements: [
                    new AttributeImprovement().loadAdvanced(["spellStats", this.id, "cooldown"], AttributeModifier.TYPE.MULTIPLY, 0.9),
                ]
            },
            "5": {
                options: [
                    {
                        name: "Colder ice cycles",
                        attributeImprovements: [
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "effectMultiplier"], AttributeModifier.TYPE.MULTIPLY, 1.5),
                        ]
                    },{
                        name: "Permafrost ice cycles",
                        attributeImprovements: [
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "effectDuration"], AttributeModifier.TYPE.MULTIPLY, 2),
                        ]
                    },{
                        name: "Heavier ice cycles",
                        attributeImprovements: [
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "projectileSize"], AttributeModifier.TYPE.MULTIPLY, 1.2),
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "damage"], AttributeModifier.TYPE.MULTIPLY, OmegaNum(1.4)),
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "projectileKnockback"], AttributeModifier.TYPE.ADD, 10),
                        ]
                    }
                ]
            },
            "7": {
                attributeImprovements: [
                    new AttributeImprovement().loadAdvanced(["spellStats", this.id, "effectMultiplier"], AttributeModifier.TYPE.MULTIPLY, 1.25),
                    new AttributeImprovement().loadAdvanced(["spellStats", this.id, "effectDuration"], AttributeModifier.TYPE.MULTIPLY, 1.5),
                ]
            },
            "10": {
                options: [
                    {
                        name: "Piercing ice cycles",
                        attributeImprovements: [
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "projectilePiercing"], AttributeModifier.TYPE.ADD, 1),
                        ]
                    },{
                        name: "Long range ice cycles",
                        attributeImprovements: [
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "range"], AttributeModifier.TYPE.MULTIPLY, 1.4),
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "projectileDurability"], AttributeModifier.TYPE.MULTIPLY, 1.4),
                        ]
                    },{
                        name: "More ice cycles",
                        attributeImprovements: [
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "projectileCount"], AttributeModifier.TYPE.ADD, 1),
                        ]
                    }
                ]
            }
        }
    }

    getBaseStats() {
        return {...super.getBaseStats(), damage: OmegaNum(0.5), cooldown: 1, range: 2.5, canMultitarget: true}
    }

    hitEnemy(enemy) {
        super.hitEnemy(enemy);
        enemy.addEffect("frozen", BulletHeavenGlobals.instance.player.attributes.getValue(["spellStats", this.id, "effectDuration"]), BulletHeavenGlobals.instance.player.attributes.getValue(["spellStats", this.id, "effectMultiplier"]));
    }
}
