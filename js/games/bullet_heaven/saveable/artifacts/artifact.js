import BulletHeavenGlobals from "../../bullet_heaven_globals.js";
import SaveableObject from "../../../../saveable/saveable_object.js";

export default class Artifact extends SaveableObject {
    static Rarity = {
        COMMON: 1,
        UNCOMMON: 2,
        RARE: 3,
        EPIC: 4,
        LEGENDARY: 5,
    }
    static rarities = {
        [Artifact.Rarity.COMMON]: {name: "Common", color: "white"},
        [Artifact.Rarity.UNCOMMON]: {name: "Uncommon", color: "green"},
        [Artifact.Rarity.RARE]: {name: "Rare", color: "blue"},
        [Artifact.Rarity.EPIC]: {name: "Epic", color: "purple"},
        [Artifact.Rarity.LEGENDARY]: {name: "Legendary", color: "orange"},
    }

    name = "";
    description = "";
    effectDescription = "";
    rarity = Artifact.Rarity.COMMON;
    weight = 0;
    maxAmount = 1;

    //Actual instance data
    amount = 0;
    id = "";

    getAttributeImprovements() {
        return [];
    }

    getAttributeImprovementsFormated() {
        let output = this.getAttributeImprovements().map(attributeImprovement => attributeImprovement.format(BulletHeavenGlobals.instance.player.attributes,true)).join("\n");
        if (this.effectDescription) {
            output += "\n"+this.effectDescription;
        }
        if (output.startsWith("\n")) {
            output = output.slice(1);
        }
        return output;
    }

    collect() {
        this.amount++;
        if (this.amount > this.maxAmount && this.maxAmount != -1) {
            this.amount = this.maxAmount;
        }
    }

    load(data, id) {
        this.id = id;
        this.amount = data.amount || 0;
        return this;
    }

    save() {
        return {
            amount: this.amount,
        }
    }

    tick(delta) {}
    render(ctx) {}
}
