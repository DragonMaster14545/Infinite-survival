import ActiveSpell from "../active_spell.js";
import { AttributeImprovement, AttributeModifier } from "../../../../../logic/attributes.js";
import OmegaNum from "../../../../../lib/OmegaNum.js";
import CanvasRendering from "../../../../../utils/canvas_rendering.js";
import BulletHeavenGlobals from "../../../bullet_heaven_globals.js";

export default class LightningStrike extends ActiveSpell {
    name = "Lightning Strike";
    description = "Strikes the enemy with lightning, is able to bounce";

    projectileShape = "circle";
    projectileCollisionShape = "circle";
    projectileColor = "blue";
    elements = ["electric"];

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
                        name: "Better arching",
                        attributeImprovements: [
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "projectileBounceCount"], AttributeModifier.TYPE.ADD, 1),
                        ]
                    },{
                        name: "More lightning",
                        attributeImprovements: [
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "projectileCount"], AttributeModifier.TYPE.ADD, 1),
                        ]
                    },{
                        name: "Aggressive lightning",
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
                    new AttributeImprovement().loadAdvanced(["spellStats", this.id, "cooldown"], AttributeModifier.TYPE.MULTIPLY, 0.95),
                    new AttributeImprovement().loadAdvanced(["spellStats", this.id, "range"], AttributeModifier.TYPE.MULTIPLY, 1.25),
                    new AttributeImprovement().loadAdvanced(["spellStats", this.id, "projectileDurability"], AttributeModifier.TYPE.MULTIPLY, 1.25),
                ]
            },
            "10": {
                options: [
                    {
                        name: "Even better arching",
                        attributeImprovements: [
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "projectileBounceCount"], AttributeModifier.TYPE.ADD, 2),
                        ]
                    },{
                        name: "Long range lightning",
                        attributeImprovements: [
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "range"], AttributeModifier.TYPE.MULTIPLY, 1.4),
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "projectileDurability"], AttributeModifier.TYPE.MULTIPLY, 1.4),
                        ]
                    },{
                        name: "Even more lightning",
                        attributeImprovements: [
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "projectileCount"], AttributeModifier.TYPE.ADD, 2),
                        ]
                    }
                ]
            }
        }
    }

    getBaseStats() {
        return {...super.getBaseStats(), projectileBounceCount: 2, projectileSpeed:10, projectileDurability: 3, canMultitarget: true}
        return {...super.getBaseStats(), projectileBounceCount: 2, projectileSpeed:10, projectileDurability: 3, canMultitarget: true}
    }

    renderProjectile(ctx, projectile) {
        if (projectile.previousPositions.length > 1) {
            ctx.lineWidth = 2;
            CanvasRendering.renderLine(ctx, projectile.previousPositions.map(position => BulletHeavenGlobals.instance.player.getPositionOnScreen(position)), "lightblue")
            ctx.lineWidth = 1;
        }
        super.renderProjectile(ctx, projectile)
    }
}
