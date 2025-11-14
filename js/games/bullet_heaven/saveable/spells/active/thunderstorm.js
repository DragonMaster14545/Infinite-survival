import ActiveSpell from "../active_spell.js";
import { AttributeImprovement, AttributeModifier } from "../../../../../logic/attributes.js";
import OmegaNum from "../../../../../lib/OmegaNum.js";
import BulletHeavenGlobals from "../../../bullet_heaven_globals.js";
import Explosion from "../../animations/explosion.js";
import Collisions from "../../../../../utils/collisions.js";

export default class Thunderstorm extends ActiveSpell {
    name = "Thunderstorm";
    description = "Strikes enemies with lightning from the top";
    elements = ["electric"];

    getBaseAttributeImprovements() {
        return []
    }
    getAttributeImprovementsPerLevel() {
        return [
            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "damage"], AttributeModifier.TYPE.MULTIPLY, OmegaNum(1.15)),
        ];
    }
    getSpecialLevels() {
        return {
            "3": {
                attributeImprovements: [
                    new AttributeImprovement().loadAdvanced(["spellStats", this.id, "projectileSize"], AttributeModifier.TYPE.MULTIPLY, 1.2),
                ]
            },
            "5": {
                options: [
                    {
                        name: "Faster strikes",
                        attributeImprovements: [
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "cooldown"], AttributeModifier.TYPE.MULTIPLY, 0.8),
                        ]
                    },{
                        name: "More strikes",
                        attributeImprovements: [
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "projectileCount"], AttributeModifier.TYPE.ADD, 2),
                        ]
                    },{
                        name: "Larger strikes",
                        attributeImprovements: [
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "projectileSize"], AttributeModifier.TYPE.MULTIPLY, 1.4),
                        ]
                    }
                ]
            },
            "7": {
                attributeImprovements: [
                    new AttributeImprovement().loadAdvanced(["spellStats", this.id, "projectileCount"], AttributeModifier.TYPE.ADD, 1),
                ]
            },
            "10": {
                options: [
                    {
                        name: "Faster strikes",
                        attributeImprovements: [
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "cooldown"], AttributeModifier.TYPE.MULTIPLY, 0.8),
                        ]
                    },{
                        name: "More strikes",
                        attributeImprovements: [
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "projectileCount"], AttributeModifier.TYPE.ADD, 2),
                        ]
                    },{
                        name: "Larger strikes",
                        attributeImprovements: [
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "projectileSize"], AttributeModifier.TYPE.MULTIPLY, 1.4),
                        ]
                    },{
                        name: "Critical strikes",
                        attributeImprovements: [
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "critChance"], AttributeModifier.TYPE.ADD, 0.2),
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "critMultiplier"], AttributeModifier.TYPE.MULTIPLY, 1.5),
                        ]
                    }
                ]
            }
        }
    }

    getBaseStats() {
        return {...super.getBaseStats(),damage: OmegaNum(3), projectileSize: 5,range:10,cooldown: 3}
    }

    shoot() {
        const enemies = this.getEnemiesInRange()
        if (enemies.length === 0) return

        const count = BulletHeavenGlobals.instance.player.attributes.getValue(["spellStats", this.id, "projectileCount"])
        for (let i = 0; i < count; i++) {
            const target = enemies[Math.floor(Math.random() * enemies.length)]

            const radius = BulletHeavenGlobals.instance.player.attributes.getValue(["spellStats", this.id, "projectileSize"])
            BulletHeavenGlobals.instance.player.startAnimation(new Explosion().load({
                startDuration: 0.25,
                duration: 0.25,
                position: target.position,
                maxRadius: radius,
                color: "lightblue",
            }))

            BulletHeavenGlobals.instance.player.enemies.forEach(enemy => {
                if (Collisions.isInRange({
                    x: target.position.x,
                    y: target.position.y,
                    range: radius,
                }, {
                    x: enemy.position.x,
                    y: enemy.position.y,
                })) {
                    this.hitEnemy(enemy)
                }
            })
        }
    }
}
