import ActiveSpell from "../active_spell.js";
import { AttributeImprovement, AttributeModifier } from "../../../../../logic/attributes.js";
import OmegaNum from "../../../../../lib/OmegaNum.js";
import BulletHeavenGlobals from "../../../bullet_heaven_globals.js";
import Explosion from "../../animations/explosion.js";

export default class Earthquake extends ActiveSpell {
    name = "Earthquake";
    description = "Pushes back enemies around the player";
    elements = ["earth"];

    projectileColor = "#643c0a82";

    getBaseAttributeImprovements() {
        return []
    }
    getAttributeImprovementsPerLevel() {
        return [
            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "damage"], AttributeModifier.TYPE.MULTIPLY, OmegaNum(1.1)),
            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "projectileKnockback"], AttributeModifier.TYPE.MULTIPLY, 1.05),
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
                        name: "Faster earthquakes",
                        attributeImprovements: [
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "cooldown"], AttributeModifier.TYPE.MULTIPLY, 0.75),
                        ]
                    },{
                        name: "Bigger earthquakes",
                        attributeImprovements: [
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "range"], AttributeModifier.TYPE.MULTIPLY, 1.5),
                        ]
                    },{
                        name: "Stronger earthquakes",
                        attributeImprovements: [
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "damage"], AttributeModifier.TYPE.MULTIPLY, OmegaNum(1.4)),
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "projectileKnockback"], AttributeModifier.TYPE.MULTIPLY, 1.2),
                        ]
                    }
                ]
            },
            "7": {
                attributeImprovements: [
                    new AttributeImprovement().loadAdvanced(["spellStats", this.id, "cooldown"], AttributeModifier.TYPE.MULTIPLY, 0.95),
                ]
            },
            "10": {
                options: [
                    {
                        name: "Faster earthquakes",
                        attributeImprovements: [
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "cooldown"], AttributeModifier.TYPE.MULTIPLY, 0.75),
                        ]
                    },{
                        name: "Bigger earthquakes",
                        attributeImprovements: [
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "range"], AttributeModifier.TYPE.MULTIPLY, 1.5),
                        ]
                    },{
                        name: "Stronger earthquakes",
                        attributeImprovements: [
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "damage"], AttributeModifier.TYPE.MULTIPLY, OmegaNum(1.4)),
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "projectileKnockback"], AttributeModifier.TYPE.MULTIPLY, 1.2),
                        ]
                    }
                ]
            }
        }
    }

    getBaseStats() {
        return {...super.getBaseStats(),cooldown: 2,damage: OmegaNum(2),range:0.5,projectileKnockback: 5}
    }

    trigger() {
        this.getEnemiesInRange().forEach(enemy => {
            this.hitEnemy(enemy)
        })
        const range = BulletHeavenGlobals.instance.player.attributes.getValue(["spellStats", this.id, "range"]) * 2
        BulletHeavenGlobals.instance.player.startAnimation(new Explosion().load({
            startDuration: 0.5,
            duration: 0.5,
            position: BulletHeavenGlobals.instance.player.position,
            maxRadius: range,
            color: this.projectileColor,
        }))
    }
}
