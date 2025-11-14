import PriceCurrency from "./games/global/prices/price_currency.js"
import OmegaNum from "./lib/OmegaNum.js"
import Prices from "./logic/prices/prices.js"
import { AttributeImprovement, AttributeModifier } from "./logic/attributes.js"
import Requirements from "./logic/requirements/requirements.js"

export default class Constants {
    static CURRENCIES = {
        bulletHeavenTokens: {name: "Bullet Heaven Tokens", symbol: "BHT", requirements: new Requirements([]), bgColor: "#0000FF", color: "#FFFFFF"}
    }
    static UPGRADE_CATEGORIES = {
        bulletHeaven: {
            name: "Bullet heaven", 
            color: "#FFFFFF", 
            bgColor: "#0000FF", 
            relevantCurrencies: ["bulletHeavenTokens"], 
            upgrades: {
                higherRiskHigherReward: {
                    name: "Higher Risk, Higher Reward", 
                    everyLevel: {
                        description: "Unlocks new milestones, normally every 5 minutes after 20 minutes. Each milestone increases the amount of currency gained by x2.", 
                        cost: new Prices([new PriceCurrency("bulletHeavenTokens", OmegaNum(2))]), 
                        costMultiplierPerLevel: OmegaNum(3),
                        attributeImprovements: [new AttributeImprovement().loadAdvanced(["bulletHeavenAttributes", "victoryMilestonesAmount"], AttributeModifier.TYPE.ADD, 1)],
                    },
                    maxLevel:-1
                },
                startLevel: {
                    name: "Start Level", 
                    everyLevel: {
                        description: "", 
                        cost: new Prices([new PriceCurrency("bulletHeavenTokens", OmegaNum(2))]), 
                        costMultiplierPerLevel: OmegaNum(10),
                        attributeImprovements: [new AttributeImprovement().loadAdvanced(["bulletHeavenAttributes", "startLevel"], AttributeModifier.TYPE.ADD, 1)],
                    },
                    maxLevel:3
                },
                artifactLuck: {
                    name: "Artifact Luck", 
                    everyLevel: {
                        description: "", 
                        cost: new Prices([new PriceCurrency("bulletHeavenTokens", OmegaNum(2))]), 
                        costMultiplierPerLevel: OmegaNum(10),
                        attributeImprovements: [new AttributeImprovement().loadAdvanced(["bulletHeavenAttributes", "artifactLuck"], AttributeModifier.TYPE.ADD, 0.5)],
                    },
                    maxLevel:3
                },
            }
        },
    }
}

const BulletHeavenAttributesToUpgradeTiers = [
    {id:"basic", name:"Basic", amountMultiplier: 1, basePriceMultiplierPerLevel: OmegaNum(1), priceMultiplierPerLevelMultiplier: OmegaNum(1)},
    {id:"advanced", name:"Advanced", amountMultiplier: 2.5, basePriceMultiplierPerLevel: OmegaNum(2), priceMultiplierPerLevelMultiplier: OmegaNum(1.5)},
    {id:"expert", name:"Expert", amountMultiplier: 5, basePriceMultiplierPerLevel: OmegaNum(5), priceMultiplierPerLevelMultiplier: OmegaNum(2)},
]
const bulletHeavenAttributesToUpgrade = [
    {id:"maxHealth", path:["bulletHeavenAttributes", "maxHealth"], name: "Max Health", amount: 0.1, basePrice: OmegaNum(1), priceMultiplierPerLevel: OmegaNum(2)},
    {id:"speed", path:["bulletHeavenAttributes", "speed"], name: "Speed", amount: 0.1, basePrice: OmegaNum(1), priceMultiplierPerLevel: OmegaNum(2)},
    {id:"xpMultiplier", path:["bulletHeavenAttributes", "xpMultiplier"], name: "XP Multiplier", amount: 0.1, basePrice: OmegaNum(1), priceMultiplierPerLevel: OmegaNum(2)},
    {id:"attractionRange", path:["bulletHeavenAttributes", "attractionRange"], name: "Attraction Range", amount: 0.1, basePrice: OmegaNum(1), priceMultiplierPerLevel: OmegaNum(2)},
    {id:"attractionForce", path:["bulletHeavenAttributes", "attractionForce"], name: "Attraction Force", amount: 0.1, basePrice: OmegaNum(1), priceMultiplierPerLevel: OmegaNum(2)},
    {id:"spellDamage", path:["bulletHeavenAttributes", "generalSpellStats", "damage"], name: "Spell Damage", amount: 0.1, basePrice: OmegaNum(1), priceMultiplierPerLevel: OmegaNum(2)},
    {id:"spellRange", path:["bulletHeavenAttributes", "generalSpellStats", "range"], name: "Spell Range", amount: 0.1, basePrice: OmegaNum(1), priceMultiplierPerLevel: OmegaNum(2)},
]
for (let attribute of bulletHeavenAttributesToUpgrade) {
    for (let tier of BulletHeavenAttributesToUpgradeTiers) {
        Constants.UPGRADE_CATEGORIES.bulletHeaven.upgrades[tier.id+attribute.id.substring(0,1).toUpperCase()+attribute.id.substring(1)] = {
            name: tier.name+" " + attribute.name,
            everyLevel: {
                description: "",
                cost: new Prices([new PriceCurrency("bulletHeavenTokens", attribute.basePrice.mul(tier.basePriceMultiplierPerLevel))]),
                costMultiplierPerLevel: attribute.priceMultiplierPerLevel.mul(tier.priceMultiplierPerLevelMultiplier),
                attributeImprovements: [new AttributeImprovement().loadAdvanced(attribute.path, AttributeModifier.TYPE.MULTIPLY, attribute.amount instanceof OmegaNum ? attribute.amount.mul(tier.amountMultiplier).add(1) : 1 + attribute.amount * tier.amountMultiplier)],
            },
            maxLevel:-1
        }
    }
}
