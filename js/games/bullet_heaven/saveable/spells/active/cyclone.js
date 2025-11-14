import ActiveSpell from "../active_spell.js";
import { AttributeImprovement, AttributeModifier } from "../../../../../logic/attributes.js";
import OmegaNum from "../../../../../lib/OmegaNum.js";

export default class Cyclone extends ActiveSpell {
    name = "Cyclone";
    description = "Launches a cyclone at the enemy, pushing back all enemies in the area";
    elements = ["air"];

    projectileShape = "circle";
    projectileCollisionShape = "circle";
    projectileColor = "darkgreen";

    getBaseAttributeImprovements() {
        return []
    }
    getAttributeImprovementsPerLevel() {
        return [
            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "projectileKnockback"], AttributeModifier.TYPE.MULTIPLY, 1.1),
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
                        name: "Faster cyclones",
                        attributeImprovements: [
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "cooldown"], AttributeModifier.TYPE.MULTIPLY, 0.75),
                        ]
                    },{
                        name: "More cyclones",
                        attributeImprovements: [
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "projectileCount"], AttributeModifier.TYPE.ADD, 1),
                        ]
                    },{
                        name: "Longer range cyclones",
                        attributeImprovements: [
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "range"], AttributeModifier.TYPE.MULTIPLY, 1.25),
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "projectileDurability"], AttributeModifier.TYPE.MULTIPLY, 1.25),
                        ]
                    }
                ]
            },
            "7": {
                attributeImprovements: [
                    new AttributeImprovement().loadAdvanced(["spellStats", this.id, "cooldown"], AttributeModifier.TYPE.MULTIPLY, 0.95),
                    new AttributeImprovement().loadAdvanced(["spellStats", this.id, "range"], AttributeModifier.TYPE.MULTIPLY, 1.25),
                    new AttributeImprovement().loadAdvanced(["spellStats", this.id, "projectileDurability"], AttributeModifier.TYPE.MULTIPLY, 1.25),
                ]
            },
            "10": {
                options: [
                    {
                        name: "Bigger cyclones",
                        attributeImprovements: [
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "projectileSize"], AttributeModifier.TYPE.MULTIPLY, 1.5),
                        ]
                    },{
                        name: "More cyclones",
                        attributeImprovements: [
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "projectileCount"], AttributeModifier.TYPE.ADD, 1),
                        ]
                    },{
                        name: "Longer range cyclones",
                        attributeImprovements: [
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "range"], AttributeModifier.TYPE.MULTIPLY, 1.25),
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "projectileDurability"], AttributeModifier.TYPE.MULTIPLY, 1.25),
                        ]
                    }
                ]
            }
        }
    }

    getBaseStats() {
        return {...super.getBaseStats(), damage: OmegaNum(0), cooldown: 3, projectileSpeed: 0.33, projectileSize: 7.5, projectileDurability: 0.5, projectileKnockback: 1, projectilePiercing: 100, projectileCanHitSameEnemy: true, canMultitarget: true}
    }
}
