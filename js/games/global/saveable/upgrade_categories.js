import SaveableObject from "../../../saveable/saveable_object.js";
import Constants from "../../../constants.js";
import UpgradeCategory from "./upgrade_category.js";

export default class UpgradeCategories extends SaveableObject {
    /** @type {Object<string, UpgradeCategory>} */
    upgradeCategories = {}

    load(data) {
        this.upgradeCategories = {}
        for (let upgradeCategory of Object.keys(Constants.UPGRADE_CATEGORIES)) {
            const upgradeCategoryData = data[upgradeCategory] || {}
            this.upgradeCategories[upgradeCategory] = new UpgradeCategory().load(upgradeCategoryData, upgradeCategory)
        }
        return this
    }
    save() {
        let upgradeCategories = {}
        for (let upgradeCategory of Object.keys(Constants.UPGRADE_CATEGORIES)) {
            upgradeCategories[upgradeCategory] = this.upgradeCategories[upgradeCategory].save()
        }
        return upgradeCategories
    }

    addAttributeModifiers(attributes, category) {
        for (let upgradeCategory of Object.values(this.upgradeCategories)) {
            upgradeCategory.addAttributeModifiers(attributes, category)
        }
    }
}
