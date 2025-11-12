import Spell from "./spell.js";
import Globals from "../../globals.js";
import Collisions from "../../utils/collisions.js";
import Projectile from "../projectile.js";
import Rendering from "../../utils/rendering.js";

export default class ActiveSpell extends Spell {
    projectileShape = "circle";
    projectileCollisionShape = "circle";
    projectileColor = "black";
    projectileAoeColor = "orange";
    elements = ["neutral"];

    getEnemiesInRange(position = Globals.instance.player.position) {
        return Globals.instance.player.enemies.filter(enemy => Collisions.isInRange({
            x: position.x,
            y: position.y,
            range: Globals.instance.player.attributes.getValue(["spellStats", this.id, "range"]),
        }, {
            x: enemy.position.x,
            y: enemy.position.y,
        }));
    }

    getSortedEnemiesInRange(position = Globals.instance.player.position) {
        const playerPos = {
            x: position.x,
            y: position.y,
        };

        return this.getEnemiesInRange().sort((a, b) => {
            const distA = Collisions.getDistance(playerPos, { x: a.position.x, y: a.position.y });
            const distB = Collisions.getDistance(playerPos, { x: b.position.x, y: b.position.y });
            return distA - distB; // closest first
        });
    }

    getNearestEnemiesInRange(count, position = Globals.instance.player.position) {
        return this.getSortedEnemiesInRange(position).slice(0, count);
    }

    getNearestEnemy(position = Globals.instance.player.position) {
        return this.getNearestEnemiesInRange(1, position)[0];
    }

    tick(delta) {
        this.cooldown += delta/1000;
        if (this.cooldown >= Globals.instance.player.attributes.getValue(["spellStats", this.id, "cooldown"])) {
            this.cooldown = 0;
            this.trigger();
        };
    }

    trigger() {
        this.shoot()
    }

    shoot() {

        const count = Globals.instance.player.attributes.getValue(["spellStats", this.id, "projectileCount"])
        const canMultitarget = Globals.instance.player.attributes.getValue(["spellStats", this.id, "canMultitarget"])
        let enemies = this.getNearestEnemiesInRange(canMultitarget ? count : 1)
        if (enemies.length === 0) return

        if (canMultitarget) {
            const base = Math.floor(count / enemies.length)
            let remainder = count % enemies.length

            enemies = enemies.map(enemy => ({
                enemy,
                projectiles: base + (remainder-- > 0 ? 1 : 0)
            }))
        } else {
            enemies = enemies.map(enemy => ({
                enemy,
                projectiles: count
            }))
        }

        for (let enemy of enemies) {
            for (let i = 0; i < enemy.projectiles; i++) {
                Globals.instance.player.stats.projectilesShot++;
                this.spawnProjectile(Globals.instance.player.position, enemy.enemy)
            }
        }
    }

    spawnProjectile(position,targetEnemy = null, targetPosition = null) {
        let projectile = new Projectile().load({
            position: {
                x: position.x,
                y: position.y,
            },
            spellId: this.id,
        })
        if (targetEnemy) {
            projectile.target(targetEnemy)
        } else if (targetPosition) {
            projectile.targetPosition(targetPosition)
        } else {
            console.error("No target for projectile")
        }
        Globals.instance.player.projectiles.push(projectile)
    }

    getDamage() {
        let damage = Globals.instance.player.attributes.getValue(["spellStats", this.id, "damage"])

        for (let element of this.elements) {
            damage = damage.mul(Globals.instance.player.attributes.getValue(["elementStats", element, "damageMultiplier"]))
        }

        let critChance = Globals.instance.player.attributes.getValue(["spellStats", this.id, "critChance"])
        if (Math.random() < critChance) {
            damage = damage.mul(Globals.instance.player.attributes.getValue(["spellStats", this.id, "critMultiplier"]))
        }
        return damage
    }

    hitEnemy(enemy) {
        const damage = this.getDamage();
        enemy.takeDamage(damage);

        const knockback = Globals.instance.player.attributes.getValue(["spellStats", this.id, "projectileKnockback"])
        if (knockback > 0) {
            const enemyMovement = enemy.getMovement();
            enemy.position.x -= enemyMovement.x * knockback;
            enemy.position.y -= enemyMovement.y * knockback;
        }

        const lifeSteal = Globals.instance.player.attributes.getValue(["spellStats", this.id, "projectileLifeSteal"])
        if (lifeSteal > 0) {
            Globals.instance.player.heal(damage.mul(lifeSteal));
        }
    }

    renderProjectile(ctx, projectile) {
        switch (this.projectileShape) {
            case "circle":
                Rendering.renderCircle(ctx, Globals.instance.player.getPositionOnScreen(projectile.position), Globals.instance.player.attributes.getValue(["spellStats", this.id, "projectileSize"]), this.projectileColor);
                break;
            case "rect":
                Rendering.renderSquare(ctx, Globals.instance.player.getPositionOnScreen(projectile.position), Globals.instance.player.attributes.getValue(["spellStats", this.id, "projectileSize"]), this.projectileColor);
                break;
            case "triangle":
                Rendering.renderTriangle(ctx, Globals.instance.player.getPositionOnScreen(projectile.position), Globals.instance.player.attributes.getValue(["spellStats", this.id, "projectileSize"]), this.projectileColor);
                break;
            case "pentagon":
                Rendering.renderPentagon(ctx, Globals.instance.player.getPositionOnScreen(projectile.position), Globals.instance.player.attributes.getValue(["spellStats", this.id, "projectileSize"]), this.projectileColor);
                break;
            case "hexagon":
                Rendering.renderHexagon(ctx, Globals.instance.player.getPositionOnScreen(projectile.position), Globals.instance.player.attributes.getValue(["spellStats", this.id, "projectileSize"]), this.projectileColor);
                break;
        }
    }
}