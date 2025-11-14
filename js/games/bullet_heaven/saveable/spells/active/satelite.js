import ActiveSpell from "../active_spell.js";
import { AttributeImprovement, AttributeModifier } from "../../../../../logic/attributes.js";
import OmegaNum from "../../../../../lib/OmegaNum.js";
import BulletHeavenGlobals from "../../../bullet_heaven_globals.js";
import CanvasRendering from "../../../../../utils/canvas_rendering.js";
import Collisions from "../../../../../utils/collisions.js";
import Enemy from "../../enemy.js";

export default class Satelite extends ActiveSpell {
    name = "Satelite";
    description = "BIg orbs orbiting the player that deal damage over time";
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
            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "projectileSpeed"], AttributeModifier.TYPE.MULTIPLY, 1.05),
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
                        name: "Bigger orbit",
                        attributeImprovements: [
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "range"], AttributeModifier.TYPE.MULTIPLY, 1.25),
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "projectileSpeed"], AttributeModifier.TYPE.MULTIPLY, 1.25),
                        ]
                    },{
                        name: "Smaller orbit",
                        attributeImprovements: [
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "range"], AttributeModifier.TYPE.MULTIPLY, 0.75),
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "projectileSpeed"], AttributeModifier.TYPE.MULTIPLY, 0.75),
                        ]
                    },{
                        name: "More satellites",
                        attributeImprovements: [
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "projectileCount"], AttributeModifier.TYPE.ADD, 2),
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
                        name: "More satellites",
                        attributeImprovements: [
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "projectileCount"], AttributeModifier.TYPE.ADD, 2),
                        ]
                    },{
                        name: "Heavier satellites",
                        attributeImprovements: [
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "projectileSize"], AttributeModifier.TYPE.MULTIPLY, 1.2),
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "damage"], AttributeModifier.TYPE.MULTIPLY, OmegaNum(1.4)),
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "projectileKnockback"], AttributeModifier.TYPE.ADD, 4),
                        ]
                    },{
                        name: "Faster satellites",
                        attributeImprovements: [
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "projectileSpeed"], AttributeModifier.TYPE.MULTIPLY, 1.3),
                        ]
                    }
                ]
            }
        }
    }

    getBaseStats() {
        return {...super.getBaseStats(), damage: OmegaNum(5), projectileSize: 3, projectileSpeed: 1, cooldown: 0.1, range: 0.5}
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
        this.currentRotation += delta/1000*BulletHeavenGlobals.instance.player.attributes.getValue(["spellStats", this.id, "projectileSpeed"]);
        if (this.currentRotation >= 360) {
            this.currentRotation -= 360;
        }
    }

    getOrbPositions() {
        const positions = [];
        const playerPos = BulletHeavenGlobals.instance.player.position;
        const orbs = BulletHeavenGlobals.instance.player.attributes.getValue(["spellStats", this.id, "projectileCount"]);
        const radius = BulletHeavenGlobals.instance.player.attributes.getValue(["spellStats", this.id, "range"]);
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
        const size = BulletHeavenGlobals.instance.player.attributes.getValue(["spellStats", this.id, "projectileSize"]);
        for (const position of this.getOrbPositions()) {
            CanvasRendering.renderCircle(ctx, BulletHeavenGlobals.instance.player.getPositionOnScreen(position), size, this.projectileColor);
        }
    }

    trigger() {
        for (const position of this.getOrbPositions()) {
            BulletHeavenGlobals.instance.player.enemies.forEach(enemy => {
                if (Collisions.doesCollide({
                    shape: this.projectileCollisionShape,
                    x: position.x,
                    y: position.y,
                    size: BulletHeavenGlobals.instance.player.attributes.getValue(["spellStats", this.id, "projectileSize"]),
                }, {
                    shape: Enemy.types[enemy.type].collisionShape,
                    x: enemy.position.x,
                    y: enemy.position.y,
                    size: enemy.attributes.getValue(["size"]),
                })) {
                    this.hitEnemy(enemy)
                }
            })
        }
    }
}
