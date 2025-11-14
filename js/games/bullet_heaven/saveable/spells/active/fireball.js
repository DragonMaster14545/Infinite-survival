import ActiveSpell from "../active_spell.js";
import { AttributeImprovement, AttributeModifier } from "../../../../../logic/attributes.js";
import OmegaNum from "../../../../../lib/OmegaNum.js";

export default class Fireball extends ActiveSpell {
    name = "Fireball";
    description = "Launches a fireball at the enemy";
    elements = ["fire"];

    projectileShape = "circle";
    projectileCollisionShape = "circle";
    projectileColor = "red";

    getBaseAttributeImprovements() {
        return []
    }
    getAttributeImprovementsPerLevel() {
        return [
            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "damage"], AttributeModifier.TYPE.MULTIPLY, OmegaNum(1.1)),
            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "projectileAoeRange"], AttributeModifier.TYPE.MULTIPLY, 1.1),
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
                        name: "Better aoe",
                        attributeImprovements: [
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "projectileAoeRange"], AttributeModifier.TYPE.MULTIPLY, 1.25),
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "projectileAoeDamageMultiplier"], AttributeModifier.TYPE.ADD, 0.1),
                        ]
                    },{
                        name: "More fireballs",
                        attributeImprovements: [
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "projectileCount"], AttributeModifier.TYPE.ADD, 1),
                        ]
                    },{
                        name: "Bigger fireballs",
                        attributeImprovements: [
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "projectileSize"], AttributeModifier.TYPE.MULTIPLY, 1.2),
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "damage"], AttributeModifier.TYPE.MULTIPLY, OmegaNum(1.4)),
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
                        name: "Better aoe",
                        attributeImprovements: [
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "projectileAoeRange"], AttributeModifier.TYPE.MULTIPLY, 1.25),
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "projectileAoeDamageMultiplier"], AttributeModifier.TYPE.ADD, 0.2),
                        ]
                    },{
                        name: "More fireballs",
                        attributeImprovements: [
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "projectileCount"], AttributeModifier.TYPE.ADD, 2),
                        ]
                    },{
                        name: "Bigger fireballs",
                        attributeImprovements: [
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "projectileSize"], AttributeModifier.TYPE.MULTIPLY, 1.2),
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "damage"], AttributeModifier.TYPE.MULTIPLY, OmegaNum(1.4)),
                        ]
                    }
                ]
            }
        }
    }

    getBaseStats() {
        return {...super.getBaseStats(), damage: OmegaNum(2), cooldown: 2, projectileSize: 2, projectileAoeRange: 5, projectileAoeDamageMultiplier: 2, projectileSpeed: 0.5}
    }
}
