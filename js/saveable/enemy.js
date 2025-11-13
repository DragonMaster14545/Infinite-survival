import SaveableObject from "./saveable_object.js";
import { Attributes,AttributeModifier } from "../logic/attributes.js";
import Globals from "../globals.js";
import Rendering from "../utils/rendering.js";
import Collisions from "../utils/collisions.js";
import XpOrb from "./xp_orb.js";
import OmegaNum from "../lib/OmegaNum.js";
import Constants from "../constants.js";

export default class Enemy extends SaveableObject {
    static Type = {
        BASIC: "basic",
        TANK: "tank",
        SPEEDER: "speeder",
        HUGE: "huge",
    }
    static types = {
        [Enemy.Type.BASIC]: {
            weight: 1000,
            minSecondsToSpawn: 0,
            maxSecondsToSpawn: -1,
            shape: "circle",
            collisionShape: "circle",
            color: "red",
            maxHealth: OmegaNum(1),
            size: 1,
            speed: 1,
            damage: OmegaNum(1),
            xp: OmegaNum(2),
            damageMultiplier: 1,
        },
        [Enemy.Type.TANK]: {
            weight: 100,
            minSecondsToSpawn: 60*2,
            maxSecondsToSpawn: -1,
            shape: "hexagon",
            collisionShape: "circle",
            color: "red",
            maxHealth: OmegaNum(2.5),
            size: 1.5,
            speed: 0.5,
            damage: OmegaNum(1),
            xp: OmegaNum(1),
            damageMultiplier: 1,
        },
        [Enemy.Type.SPEEDER]: {
            weight: 100,
            minSecondsToSpawn: 60*2,
            maxSecondsToSpawn: -1,
            shape: "triangle",
            collisionShape: "circle",
            color: "red",
            maxHealth: OmegaNum(0.5),
            size: 1,
            speed: 1.5,
            damage: OmegaNum(1),
            xp: OmegaNum(2),
            damageMultiplier: 1,
        },
        [Enemy.Type.HUGE]: {
            weight: 50,
            minSecondsToSpawn: 60*5,
            maxSecondsToSpawn: -1,
            shape: "circle",
            collisionShape: "circle",
            color: "red",
            maxHealth: OmegaNum(5),
            size: 3,
            speed: 0.5,
            damage: OmegaNum(1),
            xp: OmegaNum(3),
            damageMultiplier: 1,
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
        this.effects = (data.effects || []).map((effect) => Constants.EFFECTS[effect.id].load(effect, effect.id));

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
                    this.attributes.addModifier([key], new AttributeModifier().load(AttributeModifier.TYPE.MULTIPLY, Globals.instance.player.attributes.getValue(["enemyStats", key])), source);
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
        Globals.instance.player.stats.damageDealt = Globals.instance.player.stats.damageDealt.add(amount);
        if (this.hp.lte(0)) {
            this.died();
        }
    }

    died() {
        Globals.instance.player.stats.enemiesKilled++;
        Globals.instance.player.xpOrbs.push(new XpOrb().load({
            position: this.position,
            xp: this.attributes.getValue(["xp"]).toJSON(),
        }));
        Globals.instance.player.enemies.splice(Globals.instance.player.enemies.indexOf(this), 1);
    }

    addEffect(id, durationSeconds, multiplier = 1) {
        const instance = new Constants.EFFECTS[id]().load({duration: durationSeconds, multiplier: multiplier}, id);
        this.effects.push(instance);
        this.attributes.recollect();
        return instance;
    }

    getMovement() {
        let player = Globals.instance.player;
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
        let player = Globals.instance.player;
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
        }
    }

    render(ctx) {
        const size = this.attributes.getValue(["size"]);
        const color = Enemy.types[this.type].color;
        const screenPos = Globals.instance.player.getPositionOnScreen(this.position);
        switch (Enemy.types[this.type].shape) {
            case "circle":
                Rendering.renderCircle(ctx, screenPos, size, color);
                break;
            case "rect":
                Rendering.renderSquare(ctx, screenPos, size, color);
                break;
            case "triangle":
                Rendering.renderTriangle(ctx, screenPos, size, color);
                break;
            case "pentagon":
                Rendering.renderPentagon(ctx, screenPos, size, color);
                break;
            case "hexagon":
                Rendering.renderHexagon(ctx, screenPos, size, color);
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
        Rendering.renderRectangle(ctx, {x: healthBarPos.x + healthBarWidth / 2, y: healthBarPos.y}, healthBarWidth, healthBarHeight, "red");
        // Render effects as small cubes below health bar
        const effectSize = 4; // size of each cube
        const effectY = healthBarPos.y + healthBarHeight; // just below health bar
        for (let i = 0; i < this.effects.length; i++) {
            const effectX = healthBarPos.x + i * effectSize + effectSize / 2; // start from left
            Rendering.renderRectangle(ctx, {x: effectX, y: effectY + effectSize / 2}, effectSize, effectSize, this.effects[i].color);
        }
    }
}
