import SaveableObject from "../../../saveable/saveable_object.js";
import { Attributes } from "../../../logic/attributes.js";
import Constants from "../../../constants.js";
import OmegaNum from "../../../lib/OmegaNum.js";
import UpgradeCategories from "./upgrade_categories.js";
import BulletHeavenPlayer from "../../bullet_heaven/saveable/bullet_heaven_player.js";

export default class GlobalPlayer extends SaveableObject {
    /** @type {Object<string, OmegaNum>} */
    currencies = {}
    beatBulletHeaven = false
    /** @type {UpgradeCategories} */
    upgradeCategories = null

    /** @type {Attributes} */
    attributes = null
    selectedUpgradesCategory = Object.keys(Constants.UPGRADE_CATEGORIES)[0]
    
    load(data) {
        this.currencies = {}
        for (let currency of Object.keys(Constants.CURRENCIES)) {
            const currencyData = data.currencies?.[currency]
            this.currencies[currency] = currencyData ? OmegaNum.fromObject(currencyData) : OmegaNum(0)
        }
        this.upgradeCategories = new UpgradeCategories().load(data.upgrades || {})
        this.beatBulletHeaven = data.beatBulletHeaven || false

        this.attributes = new Attributes(this)
        this.attributes.recreate()


        return this
    }
    save() {
        let currencies = {}
        for (let currency of Object.keys(Constants.CURRENCIES)) {
            currencies[currency] = this.currencies[currency].toJSON()
        }

        return {
            currencies: currencies,
            beatBulletHeaven: this.beatBulletHeaven,
            upgrades: this.upgradeCategories.save(),
        }
    }

    getAttributesToAdd() {
        let currencyAttributes = {}
        for (let currency of Object.keys(Constants.CURRENCIES)) {
            currencyAttributes[currency] = {subAttributes: {
                multiplier: {baseValue: 1, name: Constants.CURRENCIES[currency].name + " Multiplier"},
            }, name: Constants.CURRENCIES[currency].name}
        }

        let bulletHeavenAttributes = new BulletHeavenPlayer().load({}).getAttributesToAdd()
        function adjustBulletHeavenAttributesRecurse(attribute) {
            if (attribute.subAttributes) {
                for (let subAttribute of Object.values(attribute.subAttributes)) {
                    adjustBulletHeavenAttributesRecurse(subAttribute)
                }
            }
            attribute.name = "Bullet Heaven " + (attribute.name || "Unnamed Attribute")
        }
        adjustBulletHeavenAttributesRecurse({subAttributes: bulletHeavenAttributes, name: ""})

        return {
            currencyAttributes: {subAttributes: currencyAttributes, name: "Currencies"},
            bulletHeavenAttributes: {subAttributes: bulletHeavenAttributes, name: "Bullet Heaven"},
        }
    }

    getAttributeCategories() {
        return [
            "upgrades"
        ]
    }

    addAttributeModifiers(category) {
        switch (category) {
            case "upgrades":
                this.upgradeCategories.addAttributeModifiers(this.attributes, category)
        }
    }
}
