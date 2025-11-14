import Artifact from "./artifact.js";
import { AttributeImprovement, AttributeModifier } from "../../../../logic/attributes.js";
import BulletHeavenConstants from "../../bullet_heaven_constants.js";
import BulletHeavenGlobals from "../../bullet_heaven_globals.js";

const commonWeight = 10;
const uncommonWeight = 5;
const rareWeight = 2;
const epicWeight = 1;
const legendaryWeight = 0.1;
const config = {
    //Common
    book: {
        name: "Book",
        description: "An old book",
        rarity: Artifact.Rarity.COMMON,
        weight: commonWeight,
        maxAmount: -1,
        attributeImprovements: [new AttributeImprovement().loadAdvanced(["xpMultiplier"], AttributeModifier.TYPE.MULTIPLY, 1.2)],
    },
    attractionOrb: {
        name: "Attraction Orb",
        description: "An attraction orb",
        rarity: Artifact.Rarity.COMMON,
        weight: commonWeight,
        maxAmount: -1,
        attributeImprovements: [new AttributeImprovement().loadAdvanced(["attractionRange"], AttributeModifier.TYPE.MULTIPLY, 1.2)],
    },
    healthCrystal: {
        name: "Health Crystal",
        description: "A health crystal",
        rarity: Artifact.Rarity.COMMON,
        weight: commonWeight,
        maxAmount: -1,
        attributeImprovements: [new AttributeImprovement().loadAdvanced(["maxHealth"], AttributeModifier.TYPE.ADD, 10)],
    },
    healingWater: {
        name: "Healing Water",
        description: "Healing water",
        rarity: Artifact.Rarity.COMMON,
        weight: commonWeight,
        maxAmount: -1,
        attributeImprovements: [new AttributeImprovement().loadAdvanced(["healthRegeneration"], AttributeModifier.TYPE.ADD, 0.1)],
    },
    heartAmplifier: {
        name: "Heart Amplifier",
        description: "Heart amplifier",
        rarity: Artifact.Rarity.COMMON,
        weight: commonWeight,
        maxAmount: -1,
        attributeImprovements: [new AttributeImprovement().loadAdvanced(["heartHealingAmount"], AttributeModifier.TYPE.MULTIPLY, 1.5)],
    },
    marbles: {
        name: "Marbles",
        description: "Marbles",
        rarity: Artifact.Rarity.COMMON,
        weight: commonWeight,
        maxAmount: -1,
        attributeImprovements: [new AttributeImprovement().loadAdvanced(["spellStats", "satelite", "projectileCount"], AttributeModifier.TYPE.ADD, 1)],
    },
    magicWand: {
        name: "Magic Wand",
        description: "Magic wand",
        rarity: Artifact.Rarity.COMMON,
        weight: commonWeight,
        maxAmount: -1,
        attributeImprovements: [new AttributeImprovement().loadAdvanced(["spellStats", "magicMissile", "damage"], AttributeModifier.TYPE.MULTIPLY, 1.2)],
    },
    battery: {
        name: "Battery",
        description: "Battery",
        rarity: Artifact.Rarity.COMMON,
        weight: commonWeight,
        maxAmount: -1,
        attributeImprovements: [new AttributeImprovement().loadAdvanced(["spellStats", "electricZone", "range"], AttributeModifier.TYPE.MULTIPLY, 1.2)],
    },
    tome: {
        name: "Tome",
        description: "Tome",
        rarity: Artifact.Rarity.COMMON,
        weight: commonWeight,
        maxAmount: -1,
        attributeImprovements: [new AttributeImprovement().loadAdvanced(["generalSpellStats", "cooldown"], AttributeModifier.TYPE.MULTIPLY, 0.95)],
    },
    amplifier: {
        name: "Amplifier",
        description: "Amplifier",
        rarity: Artifact.Rarity.COMMON,
        weight: commonWeight,
        maxAmount: -1,
        attributeImprovements: [new AttributeImprovement().loadAdvanced(["generalSpellStats", "damage"], AttributeModifier.TYPE.MULTIPLY, 1.1)],
    },
    //Uncommon
    leatherArmor: {
        name: "Leather Armor",
        description: "Leather armor",
        rarity: Artifact.Rarity.UNCOMMON,
        weight: uncommonWeight,
        maxAmount: -1,
        attributeImprovements: [new AttributeImprovement().loadAdvanced(["armor"], AttributeModifier.TYPE.ADD, 0.2)],
    },
    featherShoes: {
        name: "Feather Shoes",
        description: "Feather shoes",
        rarity: Artifact.Rarity.UNCOMMON,
        weight: uncommonWeight,
        maxAmount: -1,
        attributeImprovements: [new AttributeImprovement().loadAdvanced(["evasion"], AttributeModifier.TYPE.ADD, 0.05)],
    },
    leatherBoots: {
        name: "Leather Boots",
        description: "Leather boots",
        rarity: Artifact.Rarity.UNCOMMON,
        weight: uncommonWeight,
        maxAmount: -1,
        attributeImprovements: [new AttributeImprovement().loadAdvanced(["speed"], AttributeModifier.TYPE.MULTIPLY, 1.15)],
    },
    heartFinder: {
        name: "Heart Finder",
        description: "Heart finder",
        rarity: Artifact.Rarity.UNCOMMON,
        weight: uncommonWeight,
        maxAmount: -1,
        attributeImprovements: [new AttributeImprovement().loadAdvanced(["pickupStats","heart","spawnTime"], AttributeModifier.TYPE.MULTIPLY, 0.8)],
    },
    attractOrbFinder: {
        name: "Attract Orb Finder",
        description: "Attract orb finder",
        rarity: Artifact.Rarity.UNCOMMON,
        weight: uncommonWeight,
        maxAmount: -1,
        attributeImprovements: [new AttributeImprovement().loadAdvanced(["pickupStats","attractOrb","spawnTime"], AttributeModifier.TYPE.MULTIPLY, 0.8)],
    },
    flameCrystals: {
        name: "Flame Crystals",
        description: "Flame crystals",
        rarity: Artifact.Rarity.UNCOMMON,
        weight: uncommonWeight,
        maxAmount: -1,
        attributeImprovements: [new AttributeImprovement().loadAdvanced(["spellStats", "dragonsBreath", "projectileCount"], AttributeModifier.TYPE.ADD, 5)],
    },
    //Rare
    clover: {
        name: "Clover",
        description: "Clover",
        rarity: Artifact.Rarity.RARE,
        weight: rareWeight,
        maxAmount: -1,
        attributeImprovements: [new AttributeImprovement().loadAdvanced(["artifactLuck"], AttributeModifier.TYPE.ADD, 0.5)],
    },
    professorsHat: {
        name: "Professor's Hat",
        description: "Professor's Hat",
        rarity: Artifact.Rarity.RARE,
        weight: rareWeight,
        maxAmount: -1,
        attributeImprovements: [new AttributeImprovement().loadAdvanced(["levelUpOptionsChance"], AttributeModifier.TYPE.ADD, 0.25)],
    },
    magicBook: {
        name: "Magic Book",
        description: "Magic Book",
        rarity: Artifact.Rarity.RARE,
        weight: rareWeight,
        maxAmount: -1,
        attributeImprovements: [new AttributeImprovement().loadAdvanced(["xpMultiplier"], AttributeModifier.TYPE.MULTIPLY, 1.5)],
    },
    magnet: {
        name: "Magnet",
        description: "Magnet",
        rarity: Artifact.Rarity.RARE,
        weight: rareWeight,
        maxAmount: -1,
        attributeImprovements: [
            new AttributeImprovement().loadAdvanced(["attractionRange"], AttributeModifier.TYPE.MULTIPLY, 1.5),
            new AttributeImprovement().loadAdvanced(["attractionForce"], AttributeModifier.TYPE.MULTIPLY, 1.2)
        ],
    },
    healthCore: {
        name: "Health Core",
        description: "Health Core",
        rarity: Artifact.Rarity.RARE,
        weight: rareWeight,
        maxAmount: -1,
        attributeImprovements: [new AttributeImprovement().loadAdvanced(["maxHealth"], AttributeModifier.TYPE.ADD, 30)],
    },
    ironArmor: {
        name: "Iron Armor",
        description: "Iron Armor",
        rarity: Artifact.Rarity.RARE,
        weight: rareWeight,
        maxAmount: -1,
        attributeImprovements: [new AttributeImprovement().loadAdvanced(["armor"], AttributeModifier.TYPE.ADD, 0.5)],
    },
    shrinkRay: {
        name: "Shrink Ray",
        description: "Shrink Ray",
        rarity: Artifact.Rarity.RARE,
        weight: rareWeight,
        maxAmount: -1,
        attributeImprovements: [new AttributeImprovement().loadAdvanced(["size"], AttributeModifier.TYPE.MULTIPLY, 0.75)],
    },
    ironBoots: {
        name: "Iron Boots",
        description: "Iron Boots",
        rarity: Artifact.Rarity.RARE,
        weight: rareWeight,
        maxAmount: -1,
        attributeImprovements: [new AttributeImprovement().loadAdvanced(["speed"], AttributeModifier.TYPE.MULTIPLY, 1.4)],
    },
    slowRay: {
        name: "Slow Ray",
        description: "Slow Ray",
        rarity: Artifact.Rarity.RARE,
        weight: rareWeight,
        maxAmount: -1,
        attributeImprovements: [new AttributeImprovement().loadAdvanced(["enemyStats", "speed"], AttributeModifier.TYPE.MULTIPLY, 0.9)],
    },
    //Epic
    effectAmplifier: {
        name: "Effect Amplifier",
        description: "Effect amplifier",
        rarity: Artifact.Rarity.EPIC,
        weight: epicWeight,
        maxAmount: -1,
        attributeImprovements: [new AttributeImprovement().loadAdvanced(["generalSpellStats", "effectMultiplier"], AttributeModifier.TYPE.MULTIPLY, 1.2)],
    },
    effectLengthener: {
        name: "Effect Lengthener",
        description: "Effect lengthener",
        rarity: Artifact.Rarity.EPIC,
        weight: epicWeight,
        maxAmount: -1,
        attributeImprovements: [new AttributeImprovement().loadAdvanced(["generalSpellStats", "effectDuration"], AttributeModifier.TYPE.MULTIPLY, 1.2)],
    },
    electroMagnet: {
        name: "Electro Magnet",
        description: "Electro magnet",
        rarity: Artifact.Rarity.EPIC,
        weight: epicWeight,
        maxAmount: -1,
        attributeImprovements: [
            new AttributeImprovement().loadAdvanced(["attractionRange"], AttributeModifier.TYPE.MULTIPLY, 1.75),
            new AttributeImprovement().loadAdvanced(["attractionForce"], AttributeModifier.TYPE.MULTIPLY, 1.5)
        ],
    },
    phoenixFeather: {
        name: "Phoenix Feather",
        description: "Phoenix feather",
        rarity: Artifact.Rarity.EPIC,
        weight: epicWeight,
        maxAmount: -1,
        attributeImprovements: [new AttributeImprovement().loadAdvanced(["healthRegeneration"], AttributeModifier.TYPE.ADD, 0.25)],
    },
    healingOrb: {
        name: "Healing Orb",
        description: "Healing orb",
        rarity: Artifact.Rarity.EPIC,
        weight: epicWeight,
        maxAmount: -1,
        attributeImprovements: [new AttributeImprovement().loadAdvanced(["healingEfficiency"], AttributeModifier.TYPE.MULTIPLY, 1.25)],
    },
    thornsArmor: {
        name: "Thorns Armor",
        description: "Thorns armor",
        rarity: Artifact.Rarity.EPIC,
        weight: epicWeight,
        maxAmount: -1,
        attributeImprovements: [new AttributeImprovement().loadAdvanced(["damageReflection"], AttributeModifier.TYPE.ADD, 0.25)],
    },
    //Legendary
    chanceManipulator: {
        name: "Chance Manipulator",
        description: "Chance manipulator",
        rarity: Artifact.Rarity.LEGENDARY,
        weight: legendaryWeight,
        maxAmount: -1,
        attributeImprovements: [new AttributeImprovement().loadAdvanced(["levelUpOptionsChanceForOwned"], AttributeModifier.TYPE.ADD, 0.2)],
    },
    steelArmor: {
        name: "Steel Armor",
        description: "Steel armor",
        rarity: Artifact.Rarity.LEGENDARY,
        weight: legendaryWeight,
        maxAmount: -1,
        attributeImprovements: [new AttributeImprovement().loadAdvanced(["armor"], AttributeModifier.TYPE.ADD, 1)],
    },
    binoculars: {
        name: "Binoculars",
        description: "Binoculars",
        rarity: Artifact.Rarity.LEGENDARY,
        weight: legendaryWeight,
        maxAmount: -1,
        attributeImprovements: [new AttributeImprovement().loadAdvanced(["visionRange"], AttributeModifier.TYPE.ADD, 0.25)],
    },
    steelBoots: {
        name: "Steel Boots",
        description: "Steel boots",
        rarity: Artifact.Rarity.LEGENDARY,
        weight: legendaryWeight,
        maxAmount: -1,
        attributeImprovements: [new AttributeImprovement().loadAdvanced(["speed"], AttributeModifier.TYPE.MULTIPLY, 1.6)],
    },
    luckManipulator: {
        name: "Luck Manipulator",
        description: "Luck manipulator",
        rarity: Artifact.Rarity.LEGENDARY,
        weight: legendaryWeight,
        maxAmount: -1,
        attributeImprovements: [new AttributeImprovement().loadAdvanced(["artifactLuck"], AttributeModifier.TYPE.ADD, 1)],
    },
    enemyRegulator: {
        name: "Enemy Regulator",
        description: "Enemy regulator",
        rarity: Artifact.Rarity.LEGENDARY,
        weight: legendaryWeight,
        maxAmount: -1,
        attributeImprovements: [new AttributeImprovement().loadAdvanced(["secondsToDoubleEnemyStats"], AttributeModifier.TYPE.MULTIPLY, 1.1)],
    },
    enemySpawnPreventer: {
        name: "Enemy Spawn Preventer",
        description: "Enemy spawn preventer",
        rarity: Artifact.Rarity.LEGENDARY,
        weight: legendaryWeight,
        maxAmount: -1,
        attributeImprovements: [new AttributeImprovement().loadAdvanced(["secondsToDoubleEnemySpawnChance"], AttributeModifier.TYPE.MULTIPLY, 1.1)],
    },
}

//Commented out, because of a circular dependency issues with BulletHeavenConstants
//Uncommon
// for (let [elementKey, element] of Object.entries(BulletHeavenConstants.ELEMENTS)) {
//     config[elementKey + "Catalyst"] = {
//         name: element.name + " Catalyst",
//         description: element.name + " Catalyst",
//         rarity: Artifact.Rarity.UNCOMMON,
//         weight: uncommonWeight,
//         attributeImprovements: () => Object.keys(BulletHeavenGlobals.instance.player.spells)
//             .filter((spellKey) => BulletHeavenGlobals.instance.player.spells[spellKey].elements.includes(elementKey))
//             .map((spellKey) => new AttributeImprovement().loadAdvanced(["spellStats", spellKey, "damage"], AttributeModifier.TYPE.MULTIPLY, 1.15)),
//     }
//     config[elementKey + "Resonator"] = {
//         name: element.name + " Resonator",
//         description: element.name + " Resonator",
//         rarity: Artifact.Rarity.UNCOMMON,
//         weight: uncommonWeight,
//         attributeImprovements: () => Object.keys(BulletHeavenGlobals.instance.player.spells)
//             .filter((spellKey) => BulletHeavenGlobals.instance.player.spells[spellKey].elements.includes(elementKey))
//             .map((spellKey) => new AttributeImprovement().loadAdvanced(["spellStats", spellKey, "cooldown"], AttributeModifier.TYPE.MULTIPLY, 0.95)),
//     }
//     config[elementKey + "Lengthener"] = {
//         name: element.name + " Lengthener",
//         description: element.name + " Lengthener",
//         rarity: Artifact.Rarity.UNCOMMON,
//         weight: uncommonWeight,
//         attributeImprovements: () => Object.keys(BulletHeavenGlobals.instance.player.spells)
//             .filter((spellKey) => BulletHeavenGlobals.instance.player.spells[spellKey].elements.includes(elementKey))
//             .map((spellKey) => [
//                 new AttributeImprovement().loadAdvanced(["spellStats", spellKey, "projectileSpeed"], AttributeModifier.TYPE.MULTIPLY, 1.1),
//                 new AttributeImprovement().loadAdvanced(["spellStats", spellKey, "projectileDuration"], AttributeModifier.TYPE.MULTIPLY, 1.1)
//             ])
//             .flat(),
//     }
// }

const BasicArtifacts = {}
export default BasicArtifacts

for (let key of Object.keys(config)) {
    BasicArtifacts[key] = class extends Artifact {
        name = config[key].name || "";
        description = config[key].description || "";
        effectDescription = config[key].effectDescription || "";
        rarity = config[key].rarity || Artifact.Rarity.COMMON;
        weight = config[key].weight || 10;
        maxAmount = config[key].maxAmount || 1;
        
        getAttributeImprovements() {
            return config[key].attributeImprovements instanceof Function ? config[key].attributeImprovements() : config[key].attributeImprovements;
        }
        
        collect() {
            super.collect();
            if (config[key].collect) {
                config[key].collect();
            }
        }

        tick(delta) {
            if (config[key].tick) {
                config[key].tick(delta);
            }
        }

        render(ctx) {
            if (config[key].render) {
                config[key].render(ctx);
            }
        }
    }
    Object.defineProperty(BasicArtifacts[key], "name", { value: key.substring(0,1).toUpperCase() + key.substring(1) });
}
