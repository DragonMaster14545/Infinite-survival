import SaveableObject from "../../../saveable/saveable_object.js";
import { Attributes,AttributeModifier } from "../../../logic/attributes.js";
import BulletHeavenGlobals from "../bullet_heaven_globals.js";
import CanvasRendering from "../../../utils/canvas_rendering.js";
import Collisions from "../../../utils/collisions.js";
import XpOrb from "./xp_orb.js";
import OmegaNum from "../../../lib/OmegaNum.js";
import BulletHeavenConstants from "../bullet_heaven_constants.js";

export default class Enemy extends SaveableObject {
    static Type = {
        BASIC: "basic",
        TANK: "tank",
        SPEEDER: "speeder",
        HUGE: "huge",
        TANK_MINIBOSS: "tankMiniboss",
        SPEEDER_MINIBOSS: "speederMiniboss",
        TANK_BOSS: "tankBoss",
        SPEEDER_BOSS: "speederBoss",
    }
    static Tier = {
        NORMAL: "normal",
        MEDIUM: "medium",
        HARD: "hard",
        VERY_HARD: "veryHard",
        MINIBOSS: "miniboss",
        BOSS: "boss",
    }
    static normalSpawnTiers = [Enemy.Tier.NORMAL, Enemy.Tier.MEDIUM, Enemy.Tier.HARD, Enemy.Tier.VERY_HARD];
    static minibossSpawnTiers = [Enemy.Tier.MINIBOSS];
    static bossSpawnTiers = [Enemy.Tier.BOSS];
    static types = {
        //Basic enemies (Red)
        [Enemy.Type.BASIC]: {
            weight: 1000,
            minSecondsToSpawn: 0,
            maxSecondsToSpawn: -1,
            shape: "circle",
            collisionShape: "circle",
            color: "red",
            glowStrength: 0,
            glowColor: "red",
            maxHealth: OmegaNum(1),
            size: 1,
            speed: 1,
            damage: OmegaNum(1),
            xp: OmegaNum(1),
            damageMultiplier: 1,
            tier: Enemy.Tier.NORMAL,
        },
        [Enemy.Type.TANK]: {
            weight: 100,
            minSecondsToSpawn: 60*2,
            maxSecondsToSpawn: -1,
            shape: "hexagon",
            collisionShape: "circle",
            color: "red",
            glowStrength: 0,
            glowColor: "red",
            maxHealth: OmegaNum(2.5),
            size: 1.5,
            speed: 0.5,
            damage: OmegaNum(1),
            xp: OmegaNum(2),
            damageMultiplier: 1,
            tier: Enemy.Tier.MEDIUM,
        },
        [Enemy.Type.SPEEDER]: {
            weight: 100,
            minSecondsToSpawn: 60*2,
            maxSecondsToSpawn: -1,
            shape: "triangle",
            collisionShape: "circle",
            color: "red",
            glowStrength: 0,
            glowColor: "red",
            maxHealth: OmegaNum(0.5),
            size: 1,
            speed: 1.5,
            damage: OmegaNum(1),
            xp: OmegaNum(2),
            damageMultiplier: 1,
            tier: Enemy.Tier.MEDIUM,
        },
        [Enemy.Type.HUGE]: {
            weight: 50,
            minSecondsToSpawn: 60*5,
            maxSecondsToSpawn: -1,
            shape: "circle",
            collisionShape: "circle",
            color: "red",
            glowStrength: 0,
            glowColor: "red",
            maxHealth: OmegaNum(5),
            size: 3,
            speed: 0.5,
            damage: OmegaNum(1),
            xp: OmegaNum(3),
            damageMultiplier: 1,
            tier: Enemy.Tier.HARD,
        },
        //Minibosses (Orange)
        [Enemy.Type.TANK_MINIBOSS]: {
            weight: 1000,
            minSecondsToSpawn: 0,
            maxSecondsToSpawn: -1,
            shape: "hexagon",
            collisionShape: "circle",
            color: "orange",
            glowStrength: 5,
            glowColor: "red",
            maxHealth: OmegaNum(10),
            size: 2,
            speed: 0.5,
            damage: OmegaNum(2),
            xp: OmegaNum(5),
            damageMultiplier: 1,
            tier: Enemy.Tier.MINIBOSS,
            onDeath: (self) => {
                BulletHeavenGlobals.instance.player.spawnPickup("reinforcedChest", self.position);
            },
        },
        [Enemy.Type.SPEEDER_MINIBOSS]: {
            weight: 1000,
            minSecondsToSpawn: 0,
            maxSecondsToSpawn: -1,
            shape: "triangle",
            collisionShape: "circle",
            color: "orange",
            glowStrength: 5,
            glowColor: "yellow",
            maxHealth: OmegaNum(5),
            size: 2,
            speed: 1.5,
            damage: OmegaNum(2),
            xp: OmegaNum(5),
            damageMultiplier: 1,
            tier: Enemy.Tier.MINIBOSS,
            onDeath: (self) => {
                BulletHeavenGlobals.instance.player.spawnPickup("reinforcedChest", self.position);
            },
        },
        //Bosses (Yellow)
        [Enemy.Type.TANK_BOSS]: {
            weight: 1000,
            minSecondsToSpawn: 0,
            maxSecondsToSpawn: -1,
            shape: "hexagon",
            collisionShape: "circle",
            color: "yellow",
            glowStrength: 10,
            glowColor: "red",
            maxHealth: OmegaNum(20),
            size: 3,
            speed: 0.5,
            damage: OmegaNum(3),
            xp: OmegaNum(10),
            damageMultiplier: 1,
            tier: Enemy.Tier.BOSS,
            onDeath: (self) => {
                BulletHeavenGlobals.instance.player.spawnPickup("legendaryChest", self.position);
            },
        },
        [Enemy.Type.SPEEDER_BOSS]: {
            weight: 1000,
            minSecondsToSpawn: 0,
            maxSecondsToSpawn: -1,
            shape: "triangle",
            collisionShape: "circle",
            color: "yellow",
            glowStrength: 10,
            glowColor: "orange",
            maxHealth: OmegaNum(10),
            size: 2,
            speed: 1.75,
            damage: OmegaNum(3),
            xp: OmegaNum(10),
            damageMultiplier: 1,
            tier: Enemy.Tier.BOSS,
            onDeath: (self) => {
                BulletHeavenGlobals.instance.player.spawnPickup("legendaryChest", self.position);
            },
        },
    }

    type = Enemy.Type.BASIC;
    hp = OmegaNum(0);
    position = {x: 0, y: 0};
    statsMultiplier = 1;
    effects = [];

    attributes = null;

    load(data) {
        this.type = data.type || Enemy.Type.BASIC;
        this.hp = data.hp ? OmegaNum.fromObject(data.hp) : OmegaNum(0);
        this.position = data.position || {x: 0, y: 0};
        this.statsMultiplier = data.statsMultiplier || 1;
        this.effects = (data.effects || []).map((effect) => BulletHeavenConstants.EFFECTS[effect.id].load(effect, effect.id));

        this.attributes = new Attributes(this);
        this.attributes.recreate();
        return this;
    }

    save() {
        return {
            type: this.type,
            hp: this.hp.toJSON(),
            position: this.position,
            statsMultiplier: this.statsMultiplier,
            effects: this.effects.map((effect) => effect.save()),
        }
    }

    getAttributesToAdd() {
        return {
            maxHealth: {baseValue: OmegaNum(1)},
            size: {baseValue: 1},
            speed: {baseValue: 1},
            damage: {baseValue: OmegaNum(1)},
            xp: {baseValue: OmegaNum(1)},
            damageMultiplier: {baseValue: 1},
        }
    }

    getStatsMultiplierAttributes() {
        return [
            "maxHealth",
            "damage",
            "xp",
        ]
    }

    addAttributeModifiers(source) {
        switch (source) {
            case "typeStats":
                for (let key of Object.keys(this.getAttributesToAdd())) {
                    this.attributes.addModifier([key], new AttributeModifier().load(AttributeModifier.TYPE.MULTIPLY, Enemy.types[this.type][key] || this.getAttributesToAdd()[key].baseValue), source);
                }
                break;
            case "playerStats":
                for (let key of Object.keys(this.getAttributesToAdd())) {
                    this.attributes.addModifier([key], new AttributeModifier().load(AttributeModifier.TYPE.MULTIPLY, BulletHeavenGlobals.instance.player.attributes.getValue(["enemyStats", key])), source);
                }
                break;
            case "statsMultiplier":
                for (let key of this.getStatsMultiplierAttributes()) {
                    this.attributes.addModifier([key], new AttributeModifier().load(AttributeModifier.TYPE.MULTIPLY, this.statsMultiplier), source);
                }
                break;
            case "effects":
                for (let effect of this.effects) {
                    this.attributes.addImprovements(effect.getAttributeImprovements(this), source);
                }
                break;
        }
    }

    getAttributeCategories() {
        return [
            //The stat modifiers from the type
            "typeStats",
            //The stat modifiers from the player, main source for enemy stat values
            "playerStats",
            //The stats multiplier
            "statsMultiplier",
            //Effects
            "effects",
        ]
    }

    fillHp() {
        this.hp = this.attributes.getValue(["maxHealth"]);
        return this;
    }

    takeDamage(amount, spellId) {
        amount = amount.mul(this.attributes.getValue(["damageMultiplier"]));
        this.hp = this.hp.sub(amount);
        BulletHeavenGlobals.instance.player.stats.damageDealt = BulletHeavenGlobals.instance.player.stats.damageDealt.add(amount);

        if (Enemy.types[this.type].onTakeDamage) {
            Enemy.types[this.type].onTakeDamage(this,amount,spellId);
        }

        if (this.hp.lte(0)) {
            this.died();
        }
    }

    died() {
        BulletHeavenGlobals.instance.player.stats.enemiesKilled++;
        BulletHeavenGlobals.instance.player.xpOrbs.push(new XpOrb().load({
            position: this.position,
            xp: this.attributes.getValue(["xp"]).toJSON(),
        }));
        BulletHeavenGlobals.instance.player.enemies.splice(BulletHeavenGlobals.instance.player.enemies.indexOf(this), 1);
        if (Enemy.types[this.type].onDeath) {
            Enemy.types[this.type].onDeath(this);
        }
    }

    addEffect(id, durationSeconds, multiplier = 1) {
        const instance = new BulletHeavenConstants.EFFECTS[id]().load({duration: durationSeconds, multiplier: multiplier}, id);
        this.effects.push(instance);
        this.attributes.recollect();
        return instance;
    }

    getMovement() {
        let player = BulletHeavenGlobals.instance.player;
        const dx = player.position.x - this.position.x
        const dy = player.position.y - this.position.y

        const distance = Math.hypot(dx, dy)
        if (distance > 0) {
            return {
                x: (dx / distance),
                y: (dy / distance),
            }
        }
        return {
            x: 0,
            y: 0,
        }
    }

    tick(delta) {
        let player = BulletHeavenGlobals.instance.player;
        const speed = this.attributes.getValue(["speed"])
        const movement = this.getMovement();
        this.position.x += movement.x * speed * delta/1000
        this.position.y += movement.y * speed * delta/1000

        let effectsToRemove = [];
        for (let effect of this.effects) {
            if (effect.tick(delta, this)) {
                effectsToRemove.push(effect);
            }
        }
        for (let effect of effectsToRemove) {
            this.effects.splice(this.effects.indexOf(effect), 1);
        }
        if (effectsToRemove.length > 0) {
            this.attributes.recollect();
        }

        if (Collisions.doesCollide({
            shape:Enemy.types[this.type].collisionShape, 
            x:this.position.x, 
            y:this.position.y, 
            size:this.attributes.getValue(["size"])
        },{
            shape:"circle",
            x:player.position.x,
            y:player.position.y,
            size:player.attributes.getValue(["size"]),
        })) {
            player.takeDamage(OmegaNum(this.attributes.getValue(["damage"]) * delta/1000),this,delta,true);
            if (Enemy.types[this.type].onPlayerCollision) {
                Enemy.types[this.type].onPlayerCollision(this,player,delta);
            }
        }

        if (Enemy.types[this.type].onTick) {
            Enemy.types[this.type].onTick(this,delta);
        }
    }

    render(ctx) {
        const size = this.attributes.getValue(["size"]);
        const color = Enemy.types[this.type].color;
        const screenPos = BulletHeavenGlobals.instance.player.getPositionOnScreen(this.position);
        const glowAlpha = 0.5;
        switch (Enemy.types[this.type].shape) {
            case "circle":
                if (Enemy.types[this.type].glowStrength > 0) {
                    ctx.globalAlpha = glowAlpha;
                    CanvasRendering.renderCircle(ctx, screenPos, size + Enemy.types[this.type].glowStrength, Enemy.types[this.type].glowColor)
                    ctx.globalAlpha = 1;
                }
                CanvasRendering.renderCircle(ctx, screenPos, size, color);
                break;
            case "rect":
                if (Enemy.types[this.type].glowStrength > 0) {
                    ctx.globalAlpha = glowAlpha;
                    CanvasRendering.renderSquare(ctx, screenPos, size + Enemy.types[this.type].glowStrength, Enemy.types[this.type].glowColor)
                    ctx.globalAlpha = 1;
                }
                CanvasRendering.renderSquare(ctx, screenPos, size, color);
                break;
            case "triangle":
                if (Enemy.types[this.type].glowStrength > 0) {
                    ctx.globalAlpha = glowAlpha;
                    CanvasRendering.renderTriangle(ctx, screenPos, size + Enemy.types[this.type].glowStrength, Enemy.types[this.type].glowColor)
                    ctx.globalAlpha = 1;
                }
                CanvasRendering.renderTriangle(ctx, screenPos, size, color);
                break;
            case "pentagon":
                if (Enemy.types[this.type].glowStrength > 0) {
                    ctx.globalAlpha = glowAlpha;
                    CanvasRendering.renderPentagon(ctx, screenPos, size + Enemy.types[this.type].glowStrength, Enemy.types[this.type].glowColor)
                    ctx.globalAlpha = 1;
                }
                CanvasRendering.renderPentagon(ctx, screenPos, size, color);
                break;
            case "hexagon":
                if (Enemy.types[this.type].glowStrength > 0) {
                    ctx.globalAlpha = glowAlpha;
                    CanvasRendering.renderHexagon(ctx, screenPos, size + Enemy.types[this.type].glowStrength, Enemy.types[this.type].glowColor)
                    ctx.globalAlpha = 1;
                }
                CanvasRendering.renderHexagon(ctx, screenPos, size, color);
                break;
        }
        // Render health bar
        const healthBarWidthMultiplier = this.hp.div(this.attributes.getValue(["maxHealth"])).toNumber();
        const healthBarWidth = size * healthBarWidthMultiplier;
        const healthBarHeight = 2;
        const healthBarPos = {
            x: screenPos.x - healthBarWidth / 2,
            y: screenPos.y + size / 2 + healthBarHeight
        };
        CanvasRendering.renderRectangle(ctx, {x: healthBarPos.x + healthBarWidth / 2, y: healthBarPos.y}, healthBarWidth, healthBarHeight, "red");
        // Render effects as small cubes below health bar
        const effectSize = 4; // size of each cube
        const effectY = healthBarPos.y + healthBarHeight; // just below health bar
        for (let i = 0; i < this.effects.length; i++) {
            const effectX = healthBarPos.x + i * effectSize + effectSize / 2; // start from left
            CanvasRendering.renderRectangle(ctx, {x: effectX, y: effectY + effectSize / 2}, effectSize, effectSize, this.effects[i].color);
        }

        if (Enemy.types[this.type].onRender) {
            Enemy.types[this.type].onRender(this, ctx);
        }
    }

    static pickNormalEnemy() {
        let type = "";
        let totalWeight = 0;
        let spawningEnemies = [];

        for (let [enemyKey,enemyType] of Object.entries(Enemy.types)) {
            if (!(enemyType.minSecondsToSpawn <= BulletHeavenGlobals.instance.player.timeRunning/1000 && (enemyType.maxSecondsToSpawn === -1 || enemyType.maxSecondsToSpawn >= BulletHeavenGlobals.instance.player.timeRunning/1000))) continue;
            if (!Enemy.normalSpawnTiers.includes(enemyType.tier)) continue;
            totalWeight += enemyType.weight;
            spawningEnemies.push(enemyKey);
        }

        if (spawningEnemies.length === 0) return "";

        let random = Math.random() * totalWeight;
        let currentWeight = 0;
        for (let enemyKey of spawningEnemies) {
            currentWeight += Enemy.types[enemyKey].weight;
            if (random < currentWeight) {
                type = enemyKey;
                break;
            }
        }
        return type;
    }

    static pickMinibossEnemy() {
        let type = "";
        let totalWeight = 0;
        let spawningEnemies = [];

        for (let [enemyKey,enemyType] of Object.entries(Enemy.types)) {
            if (!(enemyType.minSecondsToSpawn <= BulletHeavenGlobals.instance.player.timeRunning/1000 && (enemyType.maxSecondsToSpawn === -1 || enemyType.maxSecondsToSpawn >= BulletHeavenGlobals.instance.player.timeRunning/1000))) continue;
            if (!Enemy.minibossSpawnTiers.includes(enemyType.tier)) continue;
            totalWeight += enemyType.weight;
            spawningEnemies.push(enemyKey);
        }

        if (spawningEnemies.length === 0) return "";

        let random = Math.random() * totalWeight;
        let currentWeight = 0;
        for (let enemyKey of spawningEnemies) {
            currentWeight += Enemy.types[enemyKey].weight;
            if (random < currentWeight) {
                type = enemyKey;
                break;
            }
        }
        return type;
    }

    static pickBossEnemy() {
        let type = "";
        let totalWeight = 0;
        let spawningEnemies = [];

        for (let [enemyKey,enemyType] of Object.entries(Enemy.types)) {
            if (!(enemyType.minSecondsToSpawn <= BulletHeavenGlobals.instance.player.timeRunning/1000 && (enemyType.maxSecondsToSpawn === -1 || enemyType.maxSecondsToSpawn >= BulletHeavenGlobals.instance.player.timeRunning/1000))) continue;
            if (!Enemy.bossSpawnTiers.includes(enemyType.tier)) continue;
            totalWeight += enemyType.weight;
            spawningEnemies.push(enemyKey);
        }

        if (spawningEnemies.length === 0) return "";

        let random = Math.random() * totalWeight;
        let currentWeight = 0;
        for (let enemyKey of spawningEnemies) {
            currentWeight += Enemy.types[enemyKey].weight;
            if (random < currentWeight) {
                type = enemyKey;
                break;
            }
        }
        return type;
    }
}
