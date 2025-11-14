import ActiveSpell from "../active_spell.js";
import { AttributeImprovement, AttributeModifier } from "../../../../../logic/attributes.js";
import OmegaNum from "../../../../../lib/OmegaNum.js";
import CanvasRendering from "../../../../../utils/canvas_rendering.js";
import BulletHeavenGlobals from "../../../bullet_heaven_globals.js";

export default class ElectricZone extends ActiveSpell {
    name = "Electric Zone";
    description = "Creates a zone of electricity around the player";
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
            "2": {
                attributeImprovements: [
                    new AttributeImprovement().loadAdvanced(["spellStats", this.id, "range"], AttributeModifier.TYPE.MULTIPLY, 1.2),
                ]
            },
            "4": {
                attributeImprovements: [
                    new AttributeImprovement().loadAdvanced(["spellStats", this.id, "range"], AttributeModifier.TYPE.MULTIPLY, 1.2),
                ]
            },
            "5": {
                options: [
                    {
                        name: "Shocking zone",
                        attributeImprovements: [
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "projectileKnockback"], AttributeModifier.TYPE.ADD, 4),
                        ]
                    },{
                        name: "Bigger zone",
                        attributeImprovements: [
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "range"], AttributeModifier.TYPE.MULTIPLY, 1.5),
                        ]
                    },{
                        name: "Dangerous zone",
                        attributeImprovements: [
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "damage"], AttributeModifier.TYPE.MULTIPLY, OmegaNum(1.5)),
                        ]
                    }
                ]
            },
            "6": {
                attributeImprovements: [
                    new AttributeImprovement().loadAdvanced(["spellStats", this.id, "range"], AttributeModifier.TYPE.MULTIPLY, 1.2),
                ]
            },
            "8": {
                attributeImprovements: [
                    new AttributeImprovement().loadAdvanced(["spellStats", this.id, "range"], AttributeModifier.TYPE.MULTIPLY, 1.2),
                ]
            },
            "10": {
                options: [
                    {
                        name: "Faster zone",
                        attributeImprovements: [
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "cooldown"], AttributeModifier.TYPE.MULTIPLY, 0.8),
                        ]
                    },{
                        name: "Bigger zone",
                        attributeImprovements: [
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "range"], AttributeModifier.TYPE.MULTIPLY, 1.5),
                        ]
                    },{
                        name: "Dangerous zone",
                        attributeImprovements: [
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "damage"], AttributeModifier.TYPE.MULTIPLY, OmegaNum(1.5)),
                        ]
                    }
                ]
            }
        }
    }

    getBaseStats() {
        return {...super.getBaseStats(),cooldown: 0.1,damage: OmegaNum(0.1),range:0.5}
    }

    trigger() {
        this.getEnemiesInRange().forEach(enemy => {
            this.hitEnemy(enemy)
        })
    }

    render(ctx) {
        ctx.globalAlpha = 0.25;
        CanvasRendering.renderCircle(ctx,BulletHeavenGlobals.instance.player.getPositionOnScreen(BulletHeavenGlobals.instance.player.position), BulletHeavenGlobals.instance.player.attributes.getValue(["spellStats", this.id, "range"])*2, "lightblue")
        ctx.globalAlpha = 1;
    }
}
