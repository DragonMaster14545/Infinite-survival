import Spell from "./spell.js";
import Globals from "../../globals.js";
import Collisions from "../../utils/collisions.js";
import Projectile from "../projectile.js";

export default class ActiveSpell extends Spell {
    projectileShape = "circle";
    projectileCollisionShape = "circle";
    projectileColor = "black";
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
        Globals.instance.player.stats.projectilesShot++;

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
                let projectile = new Projectile().load({
                    position: {
                        x: Globals.instance.player.position.x,
                        y: Globals.instance.player.position.y,
                    },
                    spellId: this.id,
                }).target(enemy.enemy)
                Globals.instance.player.projectiles.push(projectile)
            }
        }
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
}