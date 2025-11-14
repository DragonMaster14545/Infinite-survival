import ActiveSpell from "../active_spell.js";
import { AttributeImprovement, AttributeModifier } from "../../../../../logic/attributes.js";
import OmegaNum from "../../../../../lib/OmegaNum.js";
import BulletHeavenGlobals from "../../../bullet_heaven_globals.js";

export default class DragonsBreath extends ActiveSpell {
    name = "Dragons Breath";
    description = "Shoots fire projectiles into the players view direction";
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
                        name: "Faster breath",
                        attributeImprovements: [
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "cooldown"], AttributeModifier.TYPE.MULTIPLY, 0.75),
                        ]
                    },{
                        name: "Longer breath",
                        attributeImprovements: [
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "projectileCount"], AttributeModifier.TYPE.ADD, 5),
                        ]
                    },{
                        name: "Heavier fire",
                        attributeImprovements: [
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "projectileSize"], AttributeModifier.TYPE.MULTIPLY, 1.2),
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "damage"], AttributeModifier.TYPE.MULTIPLY, OmegaNum(1.4)),
                        ]
                    }
                ]
            },
            "7": {
                attributeImprovements: [
                    new AttributeImprovement().loadAdvanced(["spellStats", this.id, "projectileCount"], AttributeModifier.TYPE.ADD, 3),
                ]
            },
            "10": {
                options: [
                    {
                        name: "Faster breath",
                        attributeImprovements: [
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "cooldown"], AttributeModifier.TYPE.MULTIPLY, 0.75),
                        ]
                    },{
                        name: "Longer breath",
                        attributeImprovements: [
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "projectileCount"], AttributeModifier.TYPE.ADD, 5),
                        ]
                    },{
                        name: "Heavier fire",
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
        return {...super.getBaseStats(), damage: OmegaNum(0.5), cooldown: 1, projectileCount: 5, projectileDurability: 0.5, range: 0.5}
    }

    getRandomPositionInCone() {
        const playerPos = BulletHeavenGlobals.instance.player.position;
        const playerDir = { ...BulletHeavenGlobals.instance.player.lastDirection };

        const len = Math.hypot(playerDir.x, playerDir.y) || 1;
        playerDir.x /= len;
        playerDir.y /= len;

        const coneRadius = 10;
        const coneAngle = 50;

        const randomOffset = (Math.random() * coneAngle - coneAngle / 2) * Math.PI / 180;

        const baseAngle = Math.atan2(playerDir.y, playerDir.x);
        const finalAngle = baseAngle + randomOffset;

        const x = playerPos.x + Math.cos(finalAngle) * coneRadius;
        const y = playerPos.y + Math.sin(finalAngle) * coneRadius;

        return { x, y };
    }

    shoot() {
        const count = BulletHeavenGlobals.instance.player.attributes.getValue(["spellStats", this.id, "projectileCount"])
        for (let i = 0; i < count; i++) {
            BulletHeavenGlobals.instance.player.stats.projectilesShot++;
            const position = this.getRandomPositionInCone();
            this.spawnProjectile(BulletHeavenGlobals.instance.player.position, null, position);
        }
    }
}
