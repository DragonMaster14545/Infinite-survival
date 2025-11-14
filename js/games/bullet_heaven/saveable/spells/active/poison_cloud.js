import ActiveSpell from "../active_spell.js";
import { AttributeImprovement, AttributeModifier } from "../../../../../logic/attributes.js";
import OmegaNum from "../../../../../lib/OmegaNum.js";
import BulletHeavenGlobals from "../../../bullet_heaven_globals.js";

export default class PoisonCloud extends ActiveSpell {
    name = "Poison Cloud";
    description = "Launches a cloud of poison at the enemy, poisoning it";
    elements = ["dark"];

    projectileShape = "pentagon";
    projectileCollisionShape = "circle";
    projectileColor = "darkgreen";

    getBaseAttributeImprovements() {
        return []
    }
    getAttributeImprovementsPerLevel() {
        return [
            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "effectMultiplier"], AttributeModifier.TYPE.MULTIPLY, 1.2),
        ];
    }
    getSpecialLevels() {
        return {
            "3": {
                attributeImprovements: [
                    new AttributeImprovement().loadAdvanced(["spellStats", this.id, "effectDuration"], AttributeModifier.TYPE.MULTIPLY, 1.2),
                ]
            },
            "5": {
                options: [
                    {
                        name: "Beter poison",
                        attributeImprovements: [
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "effectMultiplier"], AttributeModifier.TYPE.MULTIPLY, 1.5),
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "effectDuration"], AttributeModifier.TYPE.MULTIPLY, 1.5),
                        ]
                    },{
                        name: "More clouds",
                        attributeImprovements: [
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "projectileCount"], AttributeModifier.TYPE.ADD, 1),
                        ]
                    },{
                        name: "Bigger clouds",
                        attributeImprovements: [
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "projectileSize"], AttributeModifier.TYPE.MULTIPLY, 1.5),
                        ]
                    },{
                        name: "Damaging clouds",
                        attributeImprovements: [
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "damage"], AttributeModifier.TYPE.ADD, 0.15),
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
                        name: "Beter poison",
                        attributeImprovements: [
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "effectMultiplier"], AttributeModifier.TYPE.MULTIPLY, 1.5),
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "effectDuration"], AttributeModifier.TYPE.MULTIPLY, 1.5),
                        ]
                    },{
                        name: "More clouds",
                        attributeImprovements: [
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "projectileCount"], AttributeModifier.TYPE.ADD, 1),
                        ]
                    },{
                        name: "Bigger clouds",
                        attributeImprovements: [
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "projectileSize"], AttributeModifier.TYPE.MULTIPLY, 1.5),
                        ]
                    },{
                        name: "Long range clouds",
                        attributeImprovements: [
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "range"], AttributeModifier.TYPE.MULTIPLY, 1.5),
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "projectileDurability"], AttributeModifier.TYPE.MULTIPLY, 1.5),
                        ]
                    }
                ]
            }
        }
    }

    getBaseStats() {
        return {...super.getBaseStats(), damage: OmegaNum(0), projectilePiercing: 100, cooldown: 3, range: 2.5, projectileSpeed: 0.2, projectileSize: 15, projectileDurability: 0.25, canMultitarget: true}
    }

    hitEnemy(enemy) {
        super.hitEnemy(enemy);
        enemy.addEffect("poisoned", BulletHeavenGlobals.instance.player.attributes.getValue(["spellStats", this.id, "effectDuration"]), BulletHeavenGlobals.instance.player.attributes.getValue(["spellStats", this.id, "effectMultiplier"]));
    }

    renderProjectile(ctx, projectile) {
        ctx.globalAlpha = 0.4;
        super.renderProjectile(ctx, projectile);
        ctx.globalAlpha = 1;
    }
}
