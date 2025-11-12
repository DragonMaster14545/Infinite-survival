import ActiveSpell from "../active_spell.js";
import { AttributeImprovement, AttributeModifier } from "../../../logic/attributes.js";
import OmegaNum from "../../../lib/OmegaNum.js";
import Globals from "../../../globals.js";
import Rendering from "../../../utils/rendering.js";

export default class Shield extends ActiveSpell {
    name = "Shield";
    description = "Creates a shield around the player";
    elements = ["neutral"];

    charges = 1;
    immunityDuration = 0;

    getBaseAttributeImprovements() {
        return []
    }
    getAttributeImprovementsPerLevel() {
        return [
            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "cooldown"], AttributeModifier.TYPE.MULTIPLY, 0.95),
        ];
    }
    getSpecialLevels() {
        return {
            "5": {
                options: [
                    {
                        name: "More charges",
                        attributeImprovements: [
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "projectileCount"], AttributeModifier.TYPE.ADD, 1),
                        ]
                    },{
                        name: "Stronger shield",
                        attributeImprovements: [
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "effectDuration"], AttributeModifier.TYPE.ADD, 0.5),
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "cooldown"], AttributeModifier.TYPE.MULTIPLY, 1.35),
                        ]
                    }
                ]
            },
            "10": {
                options: [
                    {
                        name: "More charges",
                        attributeImprovements: [
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "projectileCount"], AttributeModifier.TYPE.ADD, 1),
                        ]
                    },{
                        name: "Stronger shield",
                        attributeImprovements: [
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "effectDuration"], AttributeModifier.TYPE.ADD, 0.5),
                            new AttributeImprovement().loadAdvanced(["spellStats", this.id, "cooldown"], AttributeModifier.TYPE.MULTIPLY, 1.35),
                        ]
                    }
                ]
            }
        }
    }

    getBaseStats() {
        return {...super.getBaseStats(), cooldown: 5}
    }

    load(data,id) {
        super.load(data,id);
        this.charges = data.charges || 1;
        this.immunityDuration = data.immunityDuration || 0;
        return this;
    }

    save() {
        return {
            ...super.save(),
            charges: this.charges,
            immunityDuration: this.immunityDuration,
        };
    }

    tick(delta) {
        super.tick(delta);
        this.immunityDuration -= delta/1000;
    }

    trigger() {
        this.charges = Math.min(this.charges+1, Globals.instance.player.attributes.getValue(["spellStats", this.id, "projectileCount"]));
    }

    popCharge() {
        this.charges--;
        this.immunityDuration = Globals.instance.player.attributes.getValue(["spellStats", this.id, "effectDuration"]);
    }

    render(ctx) {
        if (this.charges <= 0) return;

        ctx.globalAlpha = 0.5;
        Rendering.renderCircle(ctx, Globals.instance.player.getPositionOnScreen(Globals.instance.player.position), Globals.instance.player.attributes.getValue(["size"])+7.5, "blue");
        ctx.globalAlpha = 1;
    }
}
