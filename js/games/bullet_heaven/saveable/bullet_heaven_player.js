import SaveableObject from "../../../saveable/saveable_object.js";
import {Attributes, AttributeModifier} from "../../../logic/attributes.js";
import Enemy from "./enemy.js";
import Projectile from "./projectile.js";
import BulletHeavenConstants from "../bullet_heaven_constants.js";
import Spell from "./spells/spell.js";
import XpOrb from "./xp_orb.js";
import CanvasRendering from "../../../utils/canvas_rendering.js";
import BulletHeavenGlobals from "../bullet_heaven_globals.js";
import OmegaNum from "../../../lib/OmegaNum.js";
import {renderChoiceMenu} from "../ui/ui.js";
import Artifact from "./artifacts/artifact.js";
import Globals from "../../../globals.js";
import TemporaryBuff from "./temporary_buff.js";

export default class BulletHeavenPlayer extends SaveableObject {
    /** @type Attributes */
    attributes = null;

    health = OmegaNum(0);
    level = 0;
    xp = OmegaNum(0);
    maxXP = OmegaNum(10);
    position = {x: 0, y: 0};
    lastDirection = {x: 0, y: 0};
    /** @type {Object<string, Spell>} */
    spells = {}
    timeRunning = 0;
    stats = {
        damageDealt: OmegaNum(0),
        damageTaken: OmegaNum(0),
        xpCollected: OmegaNum(0),
        levelUpsReceived: 0,
        enemiesKilled: 0,
        projectilesShot: 0,
    }
    pickupsTimeSinceLastSpawn = {}
    secondsSinceLastBoss = 0;
    secondsSinceLastMiniboss = 0;
    /** @type {Object<string, Artifact>} */
    artifacts = {}
    /** @type {TemporaryBuff[]} */
    temporaryBuffs = []

    enemies = []
    projectiles = []
    xpOrbs = []
    pickups = []

    animations = []

    load(data) {
        this.health = data.health ? OmegaNum.fromObject(data.health) : OmegaNum(0);
        this.level = data.level || 0;
        this.xp = data.xp ? OmegaNum.fromObject(data.xp) : OmegaNum(0);
        this.maxXP = data.maxXP ? OmegaNum.fromObject(data.maxXP) : OmegaNum(10);
        this.position = data.position || {x: 0, y: 0};
        this.lastDirection = data.lastDirection || {x: 0, y: 0};
        for (let key of Object.keys(BulletHeavenConstants.SPELLS)) {
            this.spells[key] = new BulletHeavenConstants.SPELLS[key]().load((data.spells || {})[key] || {}, key);
            if (!this.spells[key]) {
                console.error("Failed to load spell",key);
            }
        }
        for (let key of Object.keys(BulletHeavenConstants.ARTIFACTS)) {
            this.artifacts[key] = new BulletHeavenConstants.ARTIFACTS[key]().load((data.artifacts || {})[key] || {}, key);
            if (!this.artifacts[key]) {
                console.error("Failed to load artifact",key);
            }
        }
        this.enemies = (data.enemies || []).map(enemy => new Enemy().load(enemy));
        this.projectiles = (data.projectiles || []).map(projectile => new Projectile().load(projectile));
        this.xpOrbs = (data.xpOrbs || []).map(xpOrb => new XpOrb().load(xpOrb));
        this.pickups = (data.pickups || []).map(pickup => new BulletHeavenConstants.PICKUPS[pickup.type]().load(pickup, pickup.type));
        this.timeRunning = data.timeRunning || 0;
        this.stats = {
            damageDealt: data.stats?.damageDealt ? OmegaNum.fromObject(data.stats.damageDealt) : OmegaNum(0),
            damageTaken: data.stats?.damageTaken ? OmegaNum.fromObject(data.stats.damageTaken) : OmegaNum(0),
            xpCollected: data.stats?.xpCollected ? OmegaNum.fromObject(data.stats.xpCollected) : OmegaNum(0),
            levelUpsReceived: data.stats?.levelUpsReceived || 0,
            enemiesKilled: data.stats?.enemiesKilled || 0,
            projectilesShot: data.stats?.projectilesShot || 0,
        }
        this.secondsSinceLastBoss = data.secondsSinceLastBoss || 0;
        this.secondsSinceLastMiniboss = data.secondsSinceLastMiniboss || 0;
        this.temporaryBuffs = (data.temporaryBuffs || []).map(temporaryBuff => new TemporaryBuff().load(temporaryBuff));


        this.attributes = new Attributes(this);
        this.attributes.recreate();


        for (let key of Object.keys(BulletHeavenConstants.PICKUPS)) {
            this.pickupsTimeSinceLastSpawn[key] = data.pickupsTimeSinceLastSpawn?.[key] || (new BulletHeavenConstants.PICKUPS[key]().spawnOffsetPercentage * this.attributes.getValue(["pickupStats", key, "spawnTime"]));
        }

        return this;
    }

    save() {
        let spellsToSave = {}
        for (let key of Object.keys(BulletHeavenConstants.SPELLS)) {
            spellsToSave[key] = this.spells[key].save();
        }
        let artifactsToSave = {}
        for (let key of Object.keys(BulletHeavenConstants.ARTIFACTS)) {
            artifactsToSave[key] = this.artifacts[key].save();
        }

        return {
            health: this.health.toJSON(),
            level: this.level,
            xp: this.xp.toJSON(),
            maxXP: this.maxXP.toJSON(),
            position: this.position,
            lastDirection: this.lastDirection,
            spells: spellsToSave,
            artifacts: artifactsToSave,
            enemies: this.enemies.map(enemy => enemy.save()),
            projectiles: this.projectiles.map(projectile => projectile.save()),
            xpOrbs: this.xpOrbs.map(xpOrb => xpOrb.save()),
            pickups: this.pickups.map(pickup => pickup.save()),
            timeRunning: this.timeRunning,
            stats: {
                damageDealt: this.stats.damageDealt.toJSON(),
                damageTaken: this.stats.damageTaken.toJSON(),
                xpCollected: this.stats.xpCollected.toJSON(),
                levelUpsReceived: this.stats.levelUpsReceived,
                enemiesKilled: this.stats.enemiesKilled,
                projectilesShot: this.stats.projectilesShot,
            },
            pickupsTimeSinceLastSpawn: this.pickupsTimeSinceLastSpawn,
            secondsSinceLastBoss: this.secondsSinceLastBoss,
            secondsSinceLastMiniboss: this.secondsSinceLastMiniboss,
            temporaryBuffs: this.temporaryBuffs.map(temporaryBuff => temporaryBuff.save()),
        }
    }

    getAttributesToAdd() {
        let generalSpellStats = {
            damage: {baseValue: OmegaNum(1), name: "Damage"},
            cooldown: {baseValue: 2, name: "Cooldown"},
            range: {baseValue: 100, name: "Range"},
            critChance: {baseValue: 0.01, name: "Crit Chance"},
            critMultiplier: {baseValue: 2, name: "Crit Multiplier"},
            canMultitarget: {baseValue: false, name: "Can Multitarget"},
            effectMultiplier: {baseValue: 1, name: "Effect Multiplier"},
            effectDuration: {baseValue: 1, name: "Effect Duration in Seconds"},
            projectileSpeed: {baseValue: 50, name: "Projectile Speed"},
            projectileSize: {baseValue: 5, name: "Projectile Size"},
            projectileCount: {baseValue: 1, name: "Projectile Count"},
            projectilePiercing: {baseValue: 1, name: "Projectile Piercing"},
            projectileBounceCount: {baseValue: 1, name: "Projectile Bounce Count"},
            projectileDurability: {baseValue: 100, name: "Projectile Durability"},
            projectileIsHoming: {baseValue: false, name: "Projectile Is Homing"},
            projectileHomingForce: {baseValue: 1, name: "Projectile Homing Force"},
            projectileAoeRange: {baseValue: 5, name: "Projectile Aoe Range"},
            projectileAoeDamageMultiplier: {baseValue: 0.1, name: "Projectile Aoe Damage Multiplier"},
            projectileCanAoeOnPierce: {baseValue: false, name: "Projectile Can Aoe On Pierce"},
            projectileCanAoeOnBounce: {baseValue: false, name: "Projectile Can Aoe On Bounce"},
            projectileKnockback: {baseValue: 5, name: "Projectile Knockback"},
            projectileLifeSteal: {baseValue: 0.01, name: "Projectile Life Steal"},
            projectileCanHitSameEnemy: {baseValue: false, name: "Projectile Can Hit Same Enemy"},
        }

        let spellBaseStats = {}
        let spellStats = {}
        for (let key of Object.keys(BulletHeavenConstants.SPELLS)) {
            spellStats[key] = {subAttributes: {}, name: key}
            let baseStats = this.spells[key].getBaseStats();
            let attributesToAdd = {}
            for (let stat of Object.keys(baseStats)) {
                attributesToAdd[stat] = {baseValue: baseStats[stat], name: this.spells[key].name + " " + generalSpellStats[stat].name}
                spellStats[key].subAttributes[stat] = {baseValue: 0, name: this.spells[key].name + " " + generalSpellStats[stat].name}
            }
            spellBaseStats[key] = {subAttributes: attributesToAdd, name: this.spells[key].name + " Base Stats"};
        }

        let elementStats = {}
        for (let element of Object.keys(BulletHeavenConstants.ELEMENTS)) {
            elementStats[element] = {subAttributes: {
                damageMultiplier: {baseValue: 1, name: BulletHeavenConstants.ELEMENTS[element].name + " Damage Multiplier"},
            }, name: BulletHeavenConstants.ELEMENTS[element].name}
        }

        let pickupStats = {}
        for (let pickup of Object.keys(BulletHeavenConstants.PICKUPS)) {
            const instance = new BulletHeavenConstants.PICKUPS[pickup]();
            pickupStats[pickup] = {subAttributes: {
                spawnTime: {baseValue: instance.defaultSpawnTime, name: instance.name + " Spawn Time"},
            }, name: instance.name}
        }

        let temporaryBuffsStats = {}
        for (let type of Object.keys(TemporaryBuff.temporaryBuffs)) {
            temporaryBuffsStats[type] = {subAttributes: {
                duration: {baseValue: TemporaryBuff.temporaryBuffs[type].defaultDuration, name: TemporaryBuff.temporaryBuffs[type].name + " Duration"},
                multiplier: {baseValue: TemporaryBuff.temporaryBuffs[type].baseMultiplier, name: TemporaryBuff.temporaryBuffs[type].name + " Multiplier"},
            }, name: TemporaryBuff.temporaryBuffs[type].name}
        }

        return {
            maxHealth: {baseValue: OmegaNum(10), name: "Max Health"},
            size: {baseValue: 20, name: "Size"},
            speed: {baseValue: 50, name: "Speed"},
            xpMultiplier: {baseValue: 1, name: "XP Multiplier"},
            attractionRange: {baseValue: 25, name: "Attraction Range"},
            attractionForce: {baseValue: 25, name: "Attraction Force"},
            levelUpOptionsChance: {baseValue: 3, name: "Level Up Options Chance"},
            levelUpOptionsChanceForOwned: {baseValue: 0.4, name: "Level Up Options Chance For Owned"},
            healthRegeneration: {baseValue: OmegaNum(0), name: "Health Regeneration"},
            healingEfficiency: {baseValue: 1, name: "Healing Efficiency"},
            armor: {baseValue: OmegaNum(0), name: "Armor"},
            damageMultiplier: {baseValue: 1, name: "Damage Multiplier"},
            evasion: {baseValue: 0, name: "Evasion"},
            damageReflection: {baseValue: 0, name: "Damage Reflection"},
            visionRange: {baseValue: 1, name: "Vision Range"},
            speedMultiplier: {baseValue: 1, name: "Speed Multiplier"},
            heartHealingAmount: {baseValue: OmegaNum(5), name: "Heart Healing Amount"},
            artifactLuck: {baseValue: 0, name: "Artifact Luck"},
            artifactOptionsChance: {baseValue: 3, name: "Artifact Options Chance"},

            spellBaseStats: {subAttributes: spellBaseStats, name: "Spell Base Stats"},
            spellStats: {subAttributes: spellStats, name: "Spell Stats"},
            generalSpellStats: {subAttributes: generalSpellStats, name: "General Spell Stats"},

            elementStats: {subAttributes: elementStats, name: "Element Stats"},
            pickupStats: {subAttributes: pickupStats, name: "Pickup Stats"},
            temporaryBuffStats: {subAttributes: temporaryBuffsStats, name: "Temporary Buff Stats"},

            enemyStats: {subAttributes: {
                maxHealth: {baseValue: OmegaNum(1), name: "Enemy Max Health"},
                size: {baseValue: 20, name: "Enemy Size"},
                speed: {baseValue: 40, name: "Enemy Speed"},
                damage: {baseValue: OmegaNum(1), name: "Enemy Damage"},
                xp: {baseValue: OmegaNum(1), name: "Enemy XP"},
                damageMultiplier:{baseValue:1, name: "Enemy Damage Multiplier"},
            }, name: "Enemy Stats"},
            secondsToDoubleEnemyStats: {baseValue: 3*60, name: "Seconds To Double Enemy Stats"},
            secondsToDoubleEnemySpawnChance: {baseValue: 7.5*60, name: "Seconds To Double Enemy Spawn Chance"},
            secondsPerBoss: {baseValue: 5*60, name: "Seconds Per Boss"},
            secondsPerMiniboss: {baseValue: 3*60, name: "Seconds Per Miniboss"},

            victoryMilestonesAmount: {baseValue: 3, name: "Victory Milestones Amount"},
            firstVictoryMilestoneSeconds: {baseValue: 20*60, name: "First Victory Milestone Seconds"},
            victoryMilestoneDurationIncreasePerMilestone: {baseValue: 5*60, name: "Victory Milestone Duration Increase Per Milestone"},
            victoryMilestoneCurrencyMultiplierPerMilestone: {baseValue: OmegaNum(2), name: "Victory Milestone Currency Multiplier Per Milestone"},
            startLevel: {baseValue: 1, name: "Start Level"},
        }
    }

    addAttributeModifiers(source) {
        switch (source) {
            case "generalSpellStats":
                for (let key of Object.keys(BulletHeavenConstants.SPELLS)) {
                    for (let key2 of Object.keys(this.attributes.getAttribute(["spellBaseStats", key]).subAttributes)) {
                        this.attributes.addModifier(["spellStats", key, key2], new AttributeModifier().load(AttributeModifier.TYPE.SET, () => this.attributes.getValue(["generalSpellStats", key2])), source);
                    }
                }
                break;
            case "spellBaseStats":
                for (let key of Object.keys(BulletHeavenConstants.SPELLS)) {
                    for (let key2 of Object.keys(this.attributes.getAttribute(["spellBaseStats", key]).subAttributes)) {
                        this.attributes.addModifier(["spellStats", key, key2], new AttributeModifier().load(AttributeModifier.TYPE.MULTIPLY, () => this.attributes.getValue(["spellBaseStats", key, key2])), source);
                    }
                }
                break;
            case "spells":
                for (let key of Object.keys(BulletHeavenConstants.SPELLS)) {
                    let spell = this.spells[key];
                    if (!(spell.level > 0)) continue;
                    //Start of i at 1 here, because we don't have any attribute improvements at level 0
                    for (let i = 1; i <= spell.level; i++) {
                        this.attributes.addImprovements(spell.getLevelAttributeImprovements(i), source);
                    }
                }
                break;
            case "artifacts":
                for (let key of Object.keys(BulletHeavenConstants.ARTIFACTS)) {
                    let artifact = this.artifacts[key];
                    if (!(artifact.amount > 0)) continue;
                    for (let i = 1; i <= artifact.amount; i++) {
                        this.attributes.addImprovements(artifact.getAttributeImprovements(), source);
                    }
                }
                break;
            case "temporaryBuffs":
                for (let temporaryBuff of this.temporaryBuffs) {
                    this.attributes.addImprovements(temporaryBuff.getAttributeImprovements(), source);
                }
                break;
            case "globalAttributes":
                const addRecursively = (attribute,currentPath = ["bulletHeavenAttributes"]) => {
                    for (let key of Object.keys(attribute)) {
                        const newPath = [...currentPath, key]
                        if (Object.keys(attribute[key].subAttributes).length > 0) {
                            addRecursively(attribute[key].subAttributes, newPath);
                        } else {
                            const sourceModifiers = Globals.instance.player.attributes.getAttribute(newPath).modifiers;
                            for (let sourceModifier of sourceModifiers) {
                                this.attributes.addModifier(newPath.slice(1), sourceModifier, source);
                            }
                        }
                    }
                }
                if (Globals.instance.player) {
                    addRecursively(this.attributes.attributes);
                }
                break;
        }
    }

    getAttributeCategories() {
        return [
            //Stats that are from the player and apply to every spell
            "generalSpellStats",
            //Stats that are per spell, multiplicative to the general stats
            "spellBaseStats",
            //Actual stats added by spell levels and passive spells
            "spells",
            "artifacts",
            "temporaryBuffs",
            //Stats from global attributes. Here we use a hack of just using all modifiers from the global attributes,
            //because its simply the simplest way to get the buffs over reliably without overwriting any values
            "globalAttributes",
        ]
    }

    fillHealth() {
        this.health = this.attributes.getValue(["maxHealth"]);
        return this;
    }

    tick(delta) {
        for (let i = this.enemies.length-1; i >= 0; i--) {
            this.enemies[i].tick(delta);
        }
        for (let i = this.projectiles.length-1; i >= 0; i--) {
            this.projectiles[i].tick(delta);
        }
        for (let i = this.xpOrbs.length-1; i >= 0; i--) {
            this.xpOrbs[i].tick(delta);
        }
        for (let i = this.pickups.length-1; i >= 0; i--) {
            this.pickups[i].tick(delta);
        }
        for (let spell of Object.values(this.spells)) {
            if (!(spell.level > 0)) continue;
            spell.tick(delta);
        }
        for (let artifact of Object.values(this.artifacts)) {
            if (!(artifact.amount > 0)) continue;
            artifact.tick(delta);
        }

        let temporaryBuffsToRemove = [];
        for (let i = this.temporaryBuffs.length-1; i >= 0; i--) {
            if (this.temporaryBuffs[i].tick(delta)) temporaryBuffsToRemove.push(this.temporaryBuffs[i]);
        }
        for (let temporaryBuff of temporaryBuffsToRemove) {
            this.temporaryBuffs.splice(this.temporaryBuffs.indexOf(temporaryBuff), 1);
        }
        if (temporaryBuffsToRemove.length !== 0) {
            this.attributes.recollect();
        }

        let animationsToRemove = [];
        for (let animation of this.animations) {
            if (animation.tick(delta)) animationsToRemove.push(animation);
        }
        for (let animation of animationsToRemove) {
            this.animations.splice(this.animations.indexOf(animation), 1);
        }

        this.spawnTick(delta);
        this.pickupsSpawnTick(delta);
        this.moveTick(delta);

        this.heal(this.attributes.getValue(["healthRegeneration"]).mul(delta/1000));
    }

    spawnTick(delta) {
        this.secondsSinceLastBoss += delta/1000;
        this.secondsSinceLastMiniboss += delta/1000;
        const secondsPerBoss = this.attributes.getValue(["secondsPerBoss"]);
        const secondsPerMiniboss = this.attributes.getValue(["secondsPerMiniboss"]);
        const spawnBoss = this.secondsSinceLastBoss >= secondsPerBoss;
        const spawnMiniboss = this.secondsSinceLastMiniboss >= secondsPerMiniboss;

        if (spawnBoss) {
            this.secondsSinceLastBoss = 0;
            const bossType = Enemy.pickBossEnemy();
            if (bossType !== "") this.spawnEnemy(bossType);
        }
        if (spawnMiniboss) {
            this.secondsSinceLastMiniboss = 0;
            if (!spawnBoss) {
                const minibossType = Enemy.pickMinibossEnemy();
                if (minibossType !== "") this.spawnEnemy(minibossType);
            }
        }

        const spawnChance = BulletHeavenConstants.baseSpawnChance * (2 ** (this.timeRunning/(this.attributes.getValue(["secondsToDoubleEnemySpawnChance"])*1000)));
        if (Math.random() > spawnChance*delta/1000) return;

        const type = Enemy.pickNormalEnemy();
        if (type === "") return;
        this.spawnEnemy(type);
    }

    spawnEnemy(type) {
        const statsMultiplier = 2 ** (this.timeRunning/(this.attributes.getValue(["secondsToDoubleEnemyStats"])*1000));

        const width = BulletHeavenGlobals.instance.virtualSize.width;
        const height = BulletHeavenGlobals.instance.virtualSize.height;
        let x = 0, y = 0;
        const border = Math.random() * 4;

        if (border < 1) {          // top
            x = Math.random() * width;
            y = 0;
        } else if (border < 2) {   // right
            x = width;
            y = Math.random() * height;
        } else if (border < 3) {   // bottom
            x = Math.random() * width;
            y = height;
        } else {                   // left
            x = 0;
            y = Math.random() * height;
        }

        // Convert from screen-relative to world coordinates
        x += this.position.x - width / 2
        y += this.position.y - height / 2

        const enemy = new Enemy().load({
            position: {
                x,
                y,
            },
            type,
            statsMultiplier,
        }).fillHp();

        this.enemies.push(enemy);
        return enemy;
    }

    pickupsSpawnTick(delta) {
        for (let key of Object.keys(BulletHeavenConstants.PICKUPS)) {
            
            this.pickupsTimeSinceLastSpawn[key] += delta/1000;
            const spawnTime = this.attributes.getValue(["pickupStats", key, "spawnTime"]); 
            if (this.pickupsTimeSinceLastSpawn[key] >= spawnTime && spawnTime !== -1) {
                this.pickupsTimeSinceLastSpawn[key] = 0;

                this.spawnPickup(key);
            }
        }
    }

    spawnPickup(key, forcedPosition = {}) {
        const width = BulletHeavenGlobals.instance.virtualSize.width;
        const height = BulletHeavenGlobals.instance.virtualSize.height;

        let x = Math.random() * width;
        let y = Math.random() * height;

        // Convert from screen-relative to world coordinates
        x += this.position.x - width / 2;
        y += this.position.y - height / 2;

        this.pickups.push(new BulletHeavenConstants.PICKUPS[key]().load({
            position: {
                x: forcedPosition.x || x,
                y: forcedPosition.y || y,
            }
        },key));
    }

    moveTick(delta) {
        let speed = this.attributes.getValue(["speed"]) * delta / 1000;
        let dx = 0, dy = 0;

        if (BulletHeavenGlobals.instance.joystickData.leveledX != 0 || BulletHeavenGlobals.instance.joystickData.leveledY != 0) {
            dx = BulletHeavenGlobals.instance.joystickData.leveledX;
            dy = -BulletHeavenGlobals.instance.joystickData.leveledY;
        } else {
            if (Globals.instance.keyboard.isKeyDown("w")) dy -= 1;
            if (Globals.instance.keyboard.isKeyDown("s")) dy += 1;
            if (Globals.instance.keyboard.isKeyDown("a")) dx -= 1;
            if (Globals.instance.keyboard.isKeyDown("d")) dx += 1;
        }

        // Normalize if moving diagonally
        const length = Math.hypot(dx, dy);
        if (length > 0) {
            dx /= length;
            dy /= length;
        }

        if (dx === 0 && dy === 0) return;
        this.lastDirection = {x: dx, y: dy};

        this.position.x += dx * speed;
        this.position.y += dy * speed;
    }

    gainXp(xp) {
        this.xp = this.xp.add(xp.mul(this.attributes.getValue(["xpMultiplier"])));
        this.stats.xpCollected = this.stats.xpCollected.add(xp);
        while (this.xp.gte(this.maxXP)) {
            this.xp = this.xp.sub(this.maxXP);
            this.maxXP = this.maxXP.mul(1.5);
            this.levelUp();
        }
    }

    async levelUp() {
        this.stats.levelUpsReceived++;
        this.level++;
    
        let spellsAvailable = BulletHeavenConstants.firstSpellOptions;
        if (this.level > 1) {
            spellsAvailable = Object.keys(BulletHeavenConstants.SPELLS);
        }
        await this.openSpellPickMenu(spellsAvailable);
    }

    evalChance(chance) {
        let output = 0
        while (chance > 0) {
            if (Math.random() < chance) {
                output++;
            }
            chance--;
        }
        return output;
    }

    getLevelUpOptionsAmount() {
        let levelUpOptionsChance = this.attributes.getValue(["levelUpOptionsChance"]);
        return Math.max(this.evalChance(levelUpOptionsChance), 1);
    }

    async openSpellPickMenu(spellsAvailable = Object.keys(BulletHeavenConstants.SPELLS)) {
        let levelUpOptionsChanceForOwned = this.attributes.getValue(["levelUpOptionsChanceForOwned"]);
        const levelUpOptionsAmount = this.getLevelUpOptionsAmount();

        let ownedSpells = []
        let notOwnedSpells = []
        for (let spellKey of spellsAvailable) {
            if (this.spells[spellKey].level > 0) {
                ownedSpells.push(spellKey);
            } else {
                notOwnedSpells.push(spellKey);
            }
        }

        let pickedSpells = []
        for (let i = 0; i < levelUpOptionsAmount; i++) {
            let poolToUse = []
            if (Math.random() < levelUpOptionsChanceForOwned) {
                poolToUse = ownedSpells;
                if (poolToUse.length === 0) {
                    poolToUse = notOwnedSpells;
                }
            } else {
                poolToUse = notOwnedSpells;
                if (poolToUse.length === 0) {
                    poolToUse = ownedSpells;
                }
            }
            let index = Math.floor(Math.random() * poolToUse.length);
            if (pickedSpells.includes(poolToUse[index])) {
                if (poolToUse.length >= levelUpOptionsAmount) {
                    i--;
                    continue;
                }
            }
            pickedSpells.push(poolToUse[index]);
        }

        await renderChoiceMenu(pickedSpells.map(spellKey => {
            let titleWrapperBegin = ""
            let titleWrapperEnd = ""
            if (this.spells[spellKey].level > 0) {
                titleWrapperBegin = "<span style='color: blue'>";
                titleWrapperEnd = "</span>";
            }
            return {
                title: titleWrapperBegin+this.spells[spellKey].name+" (Lvl. "+this.spells[spellKey].level+" -> "+(this.spells[spellKey].level+1)+")"+titleWrapperEnd,
                description: this.spells[spellKey].getLevelAttributeImprovementsFormated(this.spells[spellKey].level+1),
                onClick: async () => {
                    this.spells[spellKey].level++;
                    const specialLevel = this.spells[spellKey].getSpecialLevels()[this.spells[spellKey].level.toString()];
                    if (specialLevel && specialLevel.options) {
                        const options = []
                        for (let i = 0; i < specialLevel.options.length; i++) {
                            options.push({
                                title: specialLevel.options[i].name,
                                description: this.spells[spellKey].getLevelAttributeImprovementsFormated(this.spells[spellKey].level,i),
                                onClick: () => {
                                    this.spells[spellKey].optionsPicked[this.spells[spellKey].level.toString()] = i;
                                    this.attributes.recollect();
                                }
                            })
                        }
                        await renderChoiceMenu(options);
                    }
                    this.attributes.recollect();
                }
            }
        }));
    }

    getArtifactOptions() {
        let artifactOptionsChance = this.attributes.getValue(["artifactOptionsChance"]);
        return Math.max(this.evalChance(artifactOptionsChance), 1);
    }

    async openArtifactPickMenu(minRarity = Artifact.Rarity.COMMON, maxRarity = Artifact.Rarity.UNCOMMON, extraLuck = 0, luckMultiplier = 1) {
        const luck = extraLuck + this.attributes.getValue(["artifactLuck"]) * luckMultiplier;

        let totalWeight = 0;
        const possibleArtifacts = {};
        for (let artifactKey of Object.keys(BulletHeavenConstants.ARTIFACTS)) {
            if (this.artifacts[artifactKey].amount >= this.artifacts[artifactKey].maxAmount && this.artifacts[artifactKey].maxAmount != -1) continue;
            if (BulletHeavenConstants.ARTIFACTS[artifactKey].rarity < minRarity) continue;
            if (BulletHeavenConstants.ARTIFACTS[artifactKey].rarity > maxRarity) continue;

            possibleArtifacts[artifactKey] = Math.pow(this.artifacts[artifactKey].weight, 1 / (1 + luck));
            totalWeight += possibleArtifacts[artifactKey];
        }

        if (Object.keys(possibleArtifacts).length === 0) return;

        const artifactOptionsAmount = this.getArtifactOptions();
        let pickedArtifacts = []
        for (let i = 0; i < artifactOptionsAmount; i++) {
            const randomWeight = Math.random() * totalWeight;
            let currentWeight = 0;
            for (let artifactKey of Object.keys(possibleArtifacts)) {
                currentWeight += possibleArtifacts[artifactKey];
                if (randomWeight < currentWeight) {
                    if (pickedArtifacts.includes(artifactKey) && Object.keys(possibleArtifacts).length >= artifactOptionsAmount) {
                        i--;
                        continue;
                    }
                    pickedArtifacts.push(artifactKey);
                    break;
                }
            }
        }

        await renderChoiceMenu(pickedArtifacts.map(artifactKey => {
            return {
                title: `<span style='color: ${Artifact.rarities[this.artifacts[artifactKey].rarity].color}'>${this.artifacts[artifactKey].name}</span>`,
                description: this.artifacts[artifactKey].getAttributeImprovementsFormated(),
                onClick: () => {
                    this.artifacts[artifactKey].amount++;
                    this.attributes.recollect();
                }
            }
        }));
    }

    addTemporaryBuff(type,duration,multiplier = 1) {
        this.temporaryBuffs.push(new TemporaryBuff().load({type: type, duration: duration, multiplier: multiplier}));
        this.attributes.recollect();
    }

    takeDamage(damage,source,delta,canEvade = false) {
        if (canEvade && Math.random() < this.attributes.getValue(["evasion"])) {
            return;
        }
        damage = damage.mul(this.attributes.getValue(["damageMultiplier"]))
        damage = damage.sub(this.attributes.getValue(["armor"]).mul(delta/1000))
        if (damage.lte(OmegaNum(0))) {
            return;
        }
        if (this.spells["shield"].immunityDuration > 0) {
            return;
        }
        if (this.spells["shield"].charges > 0 && this.spells["shield"].level > 0) {
            this.spells["shield"].popCharge();
            return;
        }

        const damageReflection = this.attributes.getValue(["damageReflection"])
        if (damageReflection > 0 && source instanceof Enemy) {
            source.takeDamage(damage.mul(damageReflection), "");
        }

        this.health = this.health.sub(damage);
        this.stats.damageTaken = this.stats.damageTaken.add(damage);
        if (this.health.lte(0)) {
            this.died();
        }
    }

    heal(amount) {
        if (amount.eq(OmegaNum(0))) return;
        if (amount.gt(OmegaNum(0))) amount = amount.mul(this.attributes.getValue(["healingEfficiency"]))
        this.health = this.health.add(amount);

        if (this.health.gt(this.attributes.getValue(["maxHealth"]))) this.health = this.attributes.getValue(["maxHealth"])
    }

    died() {}

    isAlive() {
        return this.health.gt(0);
    }

    startAnimation(animation) {
        this.animations.push(animation);
    }

    render(ctx) {
        for (let xpOrb of this.xpOrbs) {
            xpOrb.render(ctx);
        }
        for (let pickup of this.pickups) {
            pickup.render(ctx);
        }
        for (let enemy of this.enemies) {
            enemy.render(ctx);
        }
        for (let projectile of this.projectiles) {
            projectile.render(ctx);
        }
        for (let spell of Object.values(this.spells)) {
            if (spell.level === 0) continue;
            spell.render(ctx);
        }
        for (let artifact of Object.values(this.artifacts)) {
            if (artifact.amount === 0) continue;
            artifact.render(ctx);
        }
        for (let animation of this.animations) {
            animation.render(ctx);
        }

        CanvasRendering.renderCircle(ctx, this.getPositionOnScreen(this.position), this.attributes.getValue(["size"]), BulletHeavenConstants.playerColor);
    }

    getPositionOnScreen(position) {
        return {
            x: position.x - this.position.x + BulletHeavenGlobals.instance.virtualSize.width/2,
            y: position.y - this.position.y + BulletHeavenGlobals.instance.virtualSize.height/2,
        }
    }
}
