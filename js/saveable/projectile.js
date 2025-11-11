import SaveableObject from "./saveable_object.js";
import Globals from "../globals.js";
import Enemy from "./enemy.js";
import Collisions from "../utils/collisions.js";
import Rendering from "../utils/rendering.js";
import Explosion from "./animations/explosion.js";
import OmegaNum from "../lib/OmegaNum.js";

export default class Projectile extends SaveableObject {
    durabilityUsed = 0;
    piercingUsed = 0;
    bouncesUsed = 0;
    position = {x: 0, y: 0};
    direction = {x: 0, y: 0};
    spellId = "";

    justHit = null;

    load(data) {
        this.durabilityUsed = data.durabilityUsed || 0;
        this.piercingUsed = data.piercingUsed || 0;
        this.bouncesUsed = data.bouncesUsed || 0;
        this.position = data.position || {x: 0, y: 0};
        this.direction = data.direction || {x: 0, y: 0};
        this.spellId = data.spellId || "";
        return this;
    }

    save() {
        return {
            durabilityUsed: this.durabilityUsed,
            piercingUsed: this.piercingUsed,
            bouncesUsed: this.bouncesUsed,
            position: this.position,
            direction: this.direction,
            spellId: this.spellId,
        }
    }

    getCollidingEnemies() {
        return Globals.instance.player.enemies.filter(enemy => Collisions.doesCollide({
            x: this.position.x,
            y: this.position.y,
            size: Globals.instance.player.attributes.getValue(["spellStats", this.spellId, "projectileSize"]),
            shape: Globals.instance.player.spells[this.spellId].projectileCollisionShape,
        }, {
            x: enemy.position.x,
            y: enemy.position.y,
            size: enemy.attributes.getValue(["size"]),
            shape: Enemy.types[enemy.type].collisionShape,
        }));
    }

    target(enemy, maxDirectionChange = 360) {
        const targetPos = enemy.position
        const dx = targetPos.x - this.position.x
        const dy = targetPos.y - this.position.y
        const distance = Math.hypot(dx, dy)
        if (distance === 0) return this

        const desiredDir = { x: dx / distance, y: dy / distance }

        // If current direction is zero, snap instantly
        if (this.direction.x === 0 && this.direction.y === 0) {
            this.direction = desiredDir
            return this
        }

        // Get angles
        const currentAngle = Math.atan2(this.direction.y, this.direction.x)
        const desiredAngle = Math.atan2(desiredDir.y, desiredDir.x)

        // Calculate smallest angle difference
        let angleDiff = desiredAngle - currentAngle
        while (angleDiff > Math.PI) angleDiff -= Math.PI * 2
        while (angleDiff < -Math.PI) angleDiff += Math.PI * 2

        // Limit how much we can rotate
        const maxChangeRad = maxDirectionChange * Math.PI / 180
        const clampedChange = Math.max(-maxChangeRad, Math.min(maxChangeRad, angleDiff))

        // Apply rotation
        const newAngle = currentAngle + clampedChange
        this.direction.x = Math.cos(newAngle)
        this.direction.y = Math.sin(newAngle)

        return this
    }

    tick(delta) {
        const isHoming = Globals.instance.player.attributes.getValue(["spellStats", this.spellId, "projectileIsHoming"])
        if (isHoming) {
            const newTarget = Globals.instance.player.spells[this.spellId].getNearestEnemy();
            if (newTarget) {
                this.target(newTarget, Globals.instance.player.attributes.getValue(["spellStats", this.spellId, "projectileHomingForce"])*delta/1000);
            }
        };

        const speed = Globals.instance.player.attributes.getValue(["spellStats", this.spellId, "projectileSpeed"]) * delta/1000
        this.position.x += this.direction.x * speed
        this.position.y += this.direction.y * speed

        this.durabilityUsed += speed;
        if (this.durabilityUsed >= Globals.instance.player.attributes.getValue(["spellStats", this.spellId, "projectileDurability"])) {
            this.projectileDied();
            return;
        }

        let collidingEnemies = this.getCollidingEnemies();
        if (collidingEnemies.length > 0) {
            for (let enemy of collidingEnemies) {
                if (this.justHit === enemy) continue;
                this.justHit = enemy;

                const damage = Globals.instance.player.spells[this.spellId].getDamage();
                enemy.takeDamage(damage, this.spellId);
                const knockback = Globals.instance.player.attributes.getValue(["spellStats", this.spellId, "projectileKnockback"])
                if (knockback > 0) {
                    const enemyMovement = enemy.getMovement();
                    enemy.position.x += enemyMovement.x * knockback;
                    enemy.position.y += enemyMovement.y * knockback;
                }
                const lifeSteal = Globals.instance.player.attributes.getValue(["spellStats", this.spellId, "projectileLifeSteal"])
                if (lifeSteal > 0) {
                    Globals.instance.player.heal(damage.mul(lifeSteal));
                }

                if (Globals.instance.player.attributes.getValue(["spellStats", this.spellId, "projectileBounceCount"]) > this.bouncesUsed) {
                    this.bouncesUsed++;
                    let nearestEnemies = Globals.instance.player.spells[this.spellId].getNearestEnemiesInRange(2,this.position);
                    nearestEnemies = nearestEnemies.filter(nearestEnemy => nearestEnemy !== enemy);
                    if (nearestEnemies.length > 0) {
                        this.target(nearestEnemies[0]);
                    }

                    if (Globals.instance.player.attributes.getValue(["spellStats", this.spellId, "projectileCanAoeOnBounce"])) {
                        this.triggerAoe([enemy]);
                    }

                    return;
                }

                this.piercingUsed++;
                if (this.piercingUsed >= Globals.instance.player.attributes.getValue(["spellStats", this.spellId, "projectilePiercing"])) {
                    this.triggerAoe([enemy]);
                    this.projectileDied();
                    return;
                } else {
                    if (Globals.instance.player.attributes.getValue(["spellStats", this.spellId, "projectileCanAoeOnPierce"])) {
                        this.triggerAoe([enemy]);
                    }
                }
            }
        }
    }

    projectileDied() {
        Globals.instance.player.projectiles.splice(Globals.instance.player.projectiles.indexOf(this), 1);
    }

    triggerAoe(alreadyHit = []) {
        const aoeRange = Globals.instance.player.attributes.getValue(["spellStats", this.spellId, "projectileAoeRange"])
        if (aoeRange <= 0) return;
        const aoeMultiplier = Globals.instance.player.attributes.getValue(["spellStats", this.spellId, "projectileAoeDamageMultiplier"])
        const damage = Globals.instance.player.spells[this.spellId].getDamage().mul(aoeMultiplier)
        const enemies = Globals.instance.player.enemies.filter(enemy => Collisions.isInRange({
            x: this.position.x,
            y: this.position.y,
            range: aoeRange,
        }, {
            x: enemy.position.x,
            y: enemy.position.y,
        }));
        for (let enemy of enemies) {
            if (alreadyHit.includes(enemy)) continue;
            enemy.takeDamage(damage, this.spellId);
        }
        Globals.instance.player.startAnimation(new Explosion().load({
            startDuration: 0.25,
            duration: 0.25,
            position: this.position,
            maxRadius: aoeRange,
            color: "red",
        }))
    }

    render(ctx) {
        switch (Globals.instance.player.spells[this.spellId].projectileShape) {
            case "circle":
                Rendering.renderCircle(ctx, Globals.instance.player.getPositionOnScreen(this.position), Globals.instance.player.attributes.getValue(["spellStats", this.spellId, "projectileSize"]), Globals.instance.player.spells[this.spellId].projectileColor);
                break;
            case "rect":
                Rendering.renderSquare(ctx, Globals.instance.player.getPositionOnScreen(this.position), Globals.instance.player.attributes.getValue(["spellStats", this.spellId, "projectileSize"]), Globals.instance.player.spells[this.spellId].projectileColor);
                break;
        }
    }
}
