import SaveableObject from "../../../saveable/saveable_object.js";
import Constants from "../../../constants.js";
import Prices from "../../../logic/prices/prices.js";
import Globals from "../../../globals.js";

export default class Upgrade extends SaveableObject {
    level = 0
    categoryId = ""
    id = ""

    load(data,categoryId,id) {
        this.categoryId = categoryId
        this.id = id
        this.level = data.level || 0
        return this
    }
    save() {
        return {
            level: this.level
        }
    }

    getData() {
        return Constants.UPGRADE_CATEGORIES[this.categoryId].upgrades[this.id]
    }

    getLevelData(level) {
        const data = this.getData()
        let levelDataRaw = {}
        if (data.specialLevels?.[level.toString()]) {
            levelDataRaw = data.specialLevels[level.toString()]
        } else {
            levelDataRaw = data.everyLevel
        }

        let cost = levelDataRaw.cost || new Prices([])
        if (levelDataRaw.costMultiplierPerLevel) {
            cost = cost.multiplied(levelDataRaw.costMultiplierPerLevel.pow(level-1))
        }
        const levelData = {
            description: levelDataRaw.description || "",
            cost,
            attributeImprovements: levelDataRaw.attributeImprovements || [],
        }
        return levelData
    }

    getLevelDescription(level) {
        const levelData = this.getLevelData(level)
        let output = levelData.description
        output += "\n"+levelData.attributeImprovements.map(attributeImprovement => attributeImprovement.format(Globals.instance.player.attributes)).join("\n")
        return output
    }

    buy() {
        const nextLevelData = this.getLevelData(this.level + 1)
        if (!nextLevelData.cost.canAfford()) return;

        this.level++
        //Pay already automatically saves
        nextLevelData.cost.pay()
        Globals.instance.player.attributes.recollect()
    }

    addAttributeModifiers(attributes, category) {
        if (this.level === 0) return
        for (let i = 1; i <= this.level; i++) {
            const levelData = this.getLevelData(i)
            attributes.addImprovements(levelData.attributeImprovements || [], category)
        }
    }
}
