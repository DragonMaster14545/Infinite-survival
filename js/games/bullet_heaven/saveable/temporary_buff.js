import OmegaNum from "../../../lib/OmegaNum.js";
import { AttributeImprovement, AttributeModifier } from "../../../logic/attributes.js";
import SaveableObject from "../../../saveable/saveable_object.js";

export default class TemporaryBuff extends SaveableObject {
    static temporaryBuffs = {
        moreSpeed: {
            name: "More Speed",
            attributeImprovements: (multiplier) => [new AttributeImprovement().loadAdvanced(["speed"], AttributeModifier.TYPE.MULTIPLY, multiplier)],
            baseMultiplier: 2,
            defaultDuration: 5,
        },
        moreDamage: {
            name: "More Damage",
            attributeImprovements: (multiplier) => [new AttributeImprovement().loadAdvanced(["generalSpellStats","damage"], AttributeModifier.TYPE.MULTIPLY, multiplier)],
            baseMultiplier: OmegaNum(2),
            defaultDuration: 5,
        },
        immunity: {
            name: "Immunity",
            attributeImprovements: (multiplier) => [new AttributeImprovement().loadAdvanced(["damageMultiplier"], AttributeModifier.TYPE.SET, 0)],
            baseMultiplier: 0,
            defaultDuration: 2,
        }
    }

    //Actual instance data
    duration = 0;
    type = "";
    multiplier = 1;

    load(data) {
        this.duration = data.duration || 0;
        this.type = data.type || "";
        this.multiplier = data.multiplier || 1;
        return this
    }

    save() {
        return {
            duration: this.duration,
            type: this.type,
            multiplier: this.multiplier
        }
    }

    getAttributeImprovements() {
        return this.getData().attributeImprovements(this.multiplier);
    }

    getData() {
        return TemporaryBuff.temporaryBuffs[this.type];
    }

    tick(delta) {
        this.duration -= delta/1000;
        return this.duration <= 0;
    }
}
