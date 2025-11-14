import SaveableObject from "../../../saveable/saveable_object.js";
import BulletHeavenGlobals from "../bullet_heaven_globals.js";
import Enemy from "./enemy.js";
import Collisions from "../../../utils/collisions.js";
import Explosion from "./animations/explosion.js";
import BulletHeavenConstants from "../bullet_heaven_constants.js";

export default class Projectile extends SaveableObject {
    durabilityUsed = 0;
    piercingUsed = 0;
    bouncesUsed = 0;
    position = {x: 0, y: 0};
    direction = {x: 0, y: 0};
    spellId = "";

    justHit = null;
    previousPositions = [];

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
        return BulletHeavenGlobals.instance.player.enemies.filter(enemy => Collisions.doesCollide({
            x: this.position.x,
            y: this.position.y,
            size: BulletHeavenGlobals.instance.player.attributes.getValue(["spellStats", this.spellId, "projectileSize"]),
            shape: BulletHeavenGlobals.instance.player.spells[this.spellId].projectileCollisionShape,
        }, {
            x: enemy.position.x,
            y: enemy.position.y,
            size: enemy.attributes.getValue(["size"]),
            shape: Enemy.types[enemy.type].collisionShape,
        }));
    }

    target(enemy, maxDirectionChange = 360) {
        this.targetPosition(enemy.position, maxDirectionChange);
    }
    
    targetPosition(targetPos, maxDirectionChange = 360) {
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
        const isHoming = BulletHeavenGlobals.instance.player.attributes.getValue(["spellStats", this.spellId, "projectileIsHoming"])
        if (isHoming) {
            const newTarget = BulletHeavenGlobals.instance.player.spells[this.spellId].getNearestEnemy();
            if (newTarget) {
                this.target(newTarget, BulletHeavenGlobals.instance.player.attributes.getValue(["spellStats", this.spellId, "projectileHomingForce"])*delta/1000);
            }
        };

        const speed = BulletHeavenGlobals.instance.player.attributes.getValue(["spellStats", this.spellId, "projectileSpeed"]) * delta/1000
        this.previousPositions.push({x: this.position.x, y: this.position.y})
        while (this.previousPositions.length > BulletHeavenConstants.maxProjectilePositionsToKeep) {
            this.previousPositions.shift();
        }
        this.position.x += this.direction.x * speed
        this.position.y += this.direction.y * speed

        this.durabilityUsed += speed;
        if (this.durabilityUsed >= BulletHeavenGlobals.instance.player.attributes.getValue(["spellStats", this.spellId, "projectileDurability"])) {
            this.projectileDied();
            return;
        }

        let collidingEnemies = this.getCollidingEnemies();
        if (collidingEnemies.length > 0) {
            for (let enemy of collidingEnemies) {
                if (this.justHit === enemy && !BulletHeavenGlobals.instance.player.attributes.getValue(["spellStats", this.spellId, "projectileCanHitSameEnemy"])) continue;
                this.justHit = enemy;

                BulletHeavenGlobals.instance.player.spells[this.spellId].hitEnemy(enemy);

                if (BulletHeavenGlobals.instance.player.attributes.getValue(["spellStats", this.spellId, "projectileBounceCount"]) > this.bouncesUsed) {
                    this.bouncesUsed++;
                    let nearestEnemies = BulletHeavenGlobals.instance.player.spells[this.spellId].getNearestEnemiesInRange(2,this.position);
                    nearestEnemies = nearestEnemies.filter(nearestEnemy => nearestEnemy !== enemy);
                    if (nearestEnemies.length > 0) {
                        this.target(nearestEnemies[0]);
                    }

                    if (BulletHeavenGlobals.instance.player.attributes.getValue(["spellStats", this.spellId, "projectileCanAoeOnBounce"])) {
                        this.triggerAoe([enemy]);
                    }

                    return;
                }

                this.piercingUsed++;
                if (this.piercingUsed >= BulletHeavenGlobals.instance.player.attributes.getValue(["spellStats", this.spellId, "projectilePiercing"])) {
                    this.triggerAoe([enemy]);
                    this.projectileDied();
                    return;
                } else {
                    if (BulletHeavenGlobals.instance.player.attributes.getValue(["spellStats", this.spellId, "projectileCanAoeOnPierce"])) {
                        this.triggerAoe([enemy]);
                    }
                }
            }
        }
    }

    projectileDied() {
        BulletHeavenGlobals.instance.player.projectiles.splice(BulletHeavenGlobals.instance.player.projectiles.indexOf(this), 1);
    }

    triggerAoe(alreadyHit = []) {
        const aoeRange = BulletHeavenGlobals.instance.player.attributes.getValue(["spellStats", this.spellId, "projectileAoeRange"])
        if (aoeRange <= 0) return;
        const aoeMultiplier = BulletHeavenGlobals.instance.player.attributes.getValue(["spellStats", this.spellId, "projectileAoeDamageMultiplier"])
        const damage = BulletHeavenGlobals.instance.player.spells[this.spellId].getDamage().mul(aoeMultiplier)
        const enemies = BulletHeavenGlobals.instance.player.enemies.filter(enemy => Collisions.isInRange({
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
        BulletHeavenGlobals.instance.player.startAnimation(new Explosion().load({
            startDuration: 0.25,
            duration: 0.25,
            position: this.position,
            maxRadius: aoeRange,
            color: BulletHeavenGlobals.instance.player.spells[this.spellId].projectileAoeColor,
        }))
    }

    render(ctx) {
        BulletHeavenGlobals.instance.player.spells[this.spellId].renderProjectile(ctx, this);
    }
}
