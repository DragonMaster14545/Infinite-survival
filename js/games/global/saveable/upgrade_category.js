import SaveableObject from "../../../saveable/saveable_object.js";
import Constants from "../../../constants.js";
import Upgrade from "./upgrade.js";

export default class UpgradeCategory extends SaveableObject {
    /** @type {Object<string, Upgrade>} */
    upgrades = {}
    id = ""

    load(data,id) {
        this.id = id
        this.upgrades = {}
        for (let upgrade of Object.keys(Constants.UPGRADE_CATEGORIES[this.id].upgrades)) {
            const upgradeData = data[upgrade] || {}
            this.upgrades[upgrade] = new Upgrade().load(upgradeData, this.id, upgrade)
        }
        return this
    }
    save() {
        let upgrades = {}
        for (let upgrade of Object.keys(Constants.UPGRADE_CATEGORIES[this.id].upgrades)) {
            upgrades[upgrade] = this.upgrades[upgrade].save()
        }
        return upgrades
    }

    getData() {
        return Constants.UPGRADE_CATEGORIES[this.id]
    }

    addAttributeModifiers(attributes, category) {
        for (let upgrade of Object.values(this.upgrades)) {
            upgrade.addAttributeModifiers(attributes, category)
        }
    }
}
