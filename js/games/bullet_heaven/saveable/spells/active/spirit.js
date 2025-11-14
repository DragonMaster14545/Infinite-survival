import ActiveSpell from "../active_spell.js";
import { AttributeImprovement, AttributeModifier } from "../../../../../logic/attributes.js";
import OmegaNum from "../../../../../lib/OmegaNum.js";
import BulletHeavenGlobals from "../../../bullet_heaven_globals.js";
import CanvasRendering from "../../../../../utils/canvas_rendering.js";

export default class Spirit extends ActiveSpell {
    name = "Spirit";
    description = "Creates small orbs that circle close around the player and periodically fire basic magic bolt like projectiles";
    elements = ["neutral"];

    projectileShape = "circle";
    projectileCollisionShape = "circle";
    projectileColor = "white";

    currentRotation = 0;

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
                    new AttributeImprovement().loadAdvanced(["spellStats", this.id, "projectileCount"], AttributeModifier.TYPE.ADD, 1),
                ]
            },
            "5": {
                options: [
                    {
                        name: "More spirits",
                        attributeImprovements: [
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "projectileCount"], AttributeModifier.TYPE.ADD, 2),
                        ]
                    },{
                        name: "Faster spirits",
                        attributeImprovements: [
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "projectileSpeed"], AttributeModifier.TYPE.MULTIPLY, 1.25),
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "projectileDurability"], AttributeModifier.TYPE.MULTIPLY, 1.25),
                        ]
                    },{
                        name: "Heavier spirit projectiles",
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
                    new AttributeImprovement().loadAdvanced(["spellStats", this.id, "projectileCount"], AttributeModifier.TYPE.ADD, 1),
                ]
            },
            "10": {
                options: [
                    {
                        name: "More spirits",
                        attributeImprovements: [
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "projectileCount"], AttributeModifier.TYPE.ADD, 2),
                        ]
                    },{
                        name: "Faster spirits",
                        attributeImprovements: [
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "projectileSpeed"], AttributeModifier.TYPE.MULTIPLY, 1.25),
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "projectileDurability"], AttributeModifier.TYPE.MULTIPLY, 1.25),
                        ]
                    },{
                        name: "Heavier spirit projectiles",
                        attributeImprovements: [
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "projectileSize"], AttributeModifier.TYPE.MULTIPLY, 1.2),
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "damage"], AttributeModifier.TYPE.MULTIPLY, OmegaNum(1.4)),
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "projectileKnockback"], AttributeModifier.TYPE.ADD, 10),
                        ]
                    }
                ]
            }
        }
    }

    getBaseStats() {
        return {...super.getBaseStats(), damage: OmegaNum(0.5)}
    }

    load(data,id) {
        super.load(data,id);
        this.currentRotation = data.currentRotation || 0;
        return this;
    }

    save() {
        return {...super.save(), currentRotation: this.currentRotation};
    }


    tick(delta) {
        super.tick(delta);
        this.currentRotation += delta/1000*25;
        if (this.currentRotation >= 360) {
            this.currentRotation -= 360;
        }
    }

    getOrbPositions() {
        const positions = [];
        const playerPos = BulletHeavenGlobals.instance.player.position;
        const orbs = BulletHeavenGlobals.instance.player.attributes.getValue(["spellStats", this.id, "projectileCount"]);
        const radius = 25;
        const rotationOffset = this.currentRotation * Math.PI / 180; // convert to radians

        for (let i = 0; i < orbs; i++) {
            const angle = rotationOffset + (i * 2 * Math.PI / orbs);
            positions.push({
                x: playerPos.x + Math.cos(angle) * radius,
                y: playerPos.y + Math.sin(angle) * radius,
            });
        }

        return positions;
    }

    render(ctx) {
        for (const position of this.getOrbPositions()) {
            CanvasRendering.renderCircle(ctx, BulletHeavenGlobals.instance.player.getPositionOnScreen(position), 5, this.projectileColor);
        }
    }

    trigger() {
        for (const position of this.getOrbPositions()) {
            const nearestEnemy = this.getNearestEnemy(position);
            if (!nearestEnemy) continue;

            this.spawnProjectile(position, nearestEnemy);
        }
    }
}
