import OmegaNum from "../lib/OmegaNum.js";
import Strings from "../utils/strings.js";

export class Attributes {
    attributes = {}
    attributeSources = {}
    owner = null

    constructor(owner) {
        this.owner = owner;
    }

    recreate() {
        this.attributes = {};
        //This should return me a dictionary, each value should be a dictionary with either a baseValue key or a subAttributes key, which is another dictionary.
        //It may also optionally include a name key, which is a string.
        const attributesToAdd = this.owner.getAttributesToAdd();
        for (const [key, value] of Object.entries(attributesToAdd)) {
            this.attributes[key] = new Attribute().load(value);
        }
        this.recollect();
    }

    recollect(categories = []) {
        if (categories.length === 0) {
            categories = this.owner.getAttributeCategories();
        }

        for (const category of categories) {
            for (const source of this.attributeSources[category] || []) {
                const attribute = this.getAttribute(source.path);
                attribute.modifiers.splice(attribute.modifiers.indexOf(source.modifier), 1);
            }
            this.attributeSources[category] = [];

            this.owner.addAttributeModifiers(category);
        }
    }

    getAttribute(path) {
        let attribute = this.attributes[path[0]];
        if (!attribute) {
            console.error("Attribute not found: " + path.join("."));
            console.log(this.attributes)
            return null;
        }
        for (let i = 1; i < path.length; i++) {
            attribute = attribute.subAttributes[path[i]];
            if (!attribute) {
                console.error("Attribute not found: " + path.join("."));
                console.log(this.attributes)
                return null;
            }
        }
        return attribute;
    }

    getValue(path) {
        let attribute = this.getAttribute(path);
        return attribute.getValue();
    }

    addModifier(path, modifier, source) {
        let attribute = this.getAttribute(path);
        attribute.modifiers.push(modifier);
        if (!this.attributeSources[source]) {
            this.attributeSources[source] = [];
        }
        this.attributeSources[source].push({ path: path, modifier: modifier });
    }

    addImprovement(improvement, source) {
        this.addModifier(improvement.path, improvement.modifier, source);
    }

    addImprovements(improvements, source) {
        for (const improvement of improvements) {
            this.addImprovement(improvement, source);
        }
    }
}

export class Attribute {
    name = "";
    
    baseValue = 0;
    modifiers = [];

    subAttributes = {};
    hasSubAttributes = false;

    load(data) {
        if (data.subAttributes) {
            this.hasSubAttributes = true;
            for (const [key, value] of Object.entries(data.subAttributes)) {
                this.subAttributes[key] = new Attribute().load(value);
            }
        } else {
            this.baseValue = data.baseValue === undefined ? 0 : data.baseValue;
            if (this.baseValue !== data.baseValue) {
                console.warn("Attribute base value of '" + this.name + "' changed from " + data.baseValue + " to " + this.baseValue);
            }
            if (this.baseValue instanceof OmegaNum) {
                this.baseValue = this.baseValue.clone();
            }
        }
        this.name = data.name || "Unnamed Attribute";
        return this;
    }

    getValue() {
        let value = this.baseValue instanceof OmegaNum ? this.baseValue.clone() : this.baseValue;
        for (const modifier of this.modifiers) {
            value = modifier.apply(value);
        }
        return value;
    }
}

export class AttributeModifier {
    static TYPE = {
        ADD:0,
        SUBTRACT:1,
        MULTIPLY:2,
        DIVIDE:3,
        POWER:4,
        ROOT:5,
        SET:6,
    }
    type = AttributeModifier.TYPE.ADD;
    value = 0;

    load(type, value) {
        this.type = type;
        this.value = value;
        return this;
    }

    apply(value) {
        const modifierValue = this.value instanceof Function ? this.value() : this.value;

        switch (this.type) {
            case AttributeModifier.TYPE.ADD:
                if (value instanceof OmegaNum) {
                    return value.add(modifierValue);
                }
                if (modifierValue instanceof OmegaNum) {
                    return value + modifierValue.toNumber();
                }
                if (typeof value === "boolean" && typeof modifierValue === "boolean") {
                    return value || modifierValue;
                }
                return value + modifierValue;
            case AttributeModifier.TYPE.SUBTRACT:
                if (value instanceof OmegaNum) {
                    return value.sub(modifierValue);
                }
                if (modifierValue instanceof OmegaNum) {
                    return value - modifierValue.toNumber();
                }
                if (typeof value === "boolean" && typeof modifierValue === "boolean") {
                    return value && modifierValue;
                }
                return value - modifierValue;
            case AttributeModifier.TYPE.MULTIPLY:
                if (value instanceof OmegaNum) {
                    return value.mul(modifierValue);
                }
                if (modifierValue instanceof OmegaNum) {
                    return value * modifierValue.toNumber();
                }
                if (typeof value === "boolean" && typeof modifierValue === "boolean") {
                    return value || modifierValue;
                }
                return value * modifierValue;
            case AttributeModifier.TYPE.DIVIDE:
                if (value instanceof OmegaNum) {
                    return value.div(modifierValue);
                }
                if (modifierValue instanceof OmegaNum) {
                    return value / modifierValue.toNumber();
                }
                if (typeof value === "boolean" && typeof modifierValue === "boolean") {
                    return value && modifierValue;
                }
                return value / modifierValue;
            case AttributeModifier.TYPE.POWER:
                if (value instanceof OmegaNum) {
                    return value.pow(modifierValue);
                }
                if (modifierValue instanceof OmegaNum) {
                    return value ** modifierValue.toNumber();
                }
                if (typeof value === "boolean" && typeof modifierValue === "boolean") {
                    return value || modifierValue;
                }
                return value ** modifierValue;
            case AttributeModifier.TYPE.ROOT:
                if (value instanceof OmegaNum) {
                    return value.root(modifierValue);
                }
                if (modifierValue instanceof OmegaNum) {
                    return value ** (1 / modifierValue.toNumber());
                }
                if (typeof value === "boolean" && typeof modifierValue === "boolean") {
                    return value && modifierValue;
                }
                return value ** (1 / modifierValue);
            case AttributeModifier.TYPE.SET:
                if (value instanceof OmegaNum) {
                    return modifierValue.clone();
                }
                return modifierValue;
        }
    }
}

export class AttributeImprovement {
    path = [];
    modifier = null;

    load(path, modifier) {
        this.path = path;
        this.modifier = modifier;
        return this;
    }

    loadAdvanced(path, type, value) {
        this.path = path;
        this.modifier = new AttributeModifier().load(type, value);
        return this;
    }

    format(attributes, html = false) {
        const attribute = attributes.getAttribute(this.path);
        const name = attribute.name;
        const formatedValue = this.modifier.value instanceof OmegaNum || this.modifier.value instanceof Number ? Strings.formatNumber(this.modifier.value) : this.modifier.value;
        let formatedOperation = "idk"

        const Type = {
            POSITIVE: 0,
            NEGATIVE: 1,
            NEUTRAL: 2,
        }
        let type = Type.NEUTRAL;

        switch (this.modifier.type) {
            case AttributeModifier.TYPE.ADD:
                formatedOperation = "+";
                type = Type.POSITIVE;
                break;
            case AttributeModifier.TYPE.SUBTRACT:
                formatedOperation = "-";
                type = Type.NEGATIVE;
                break;
            case AttributeModifier.TYPE.MULTIPLY:
                formatedOperation = "*";
                type = Type.POSITIVE;
                break;
            case AttributeModifier.TYPE.DIVIDE:
                formatedOperation = "/";
                type = Type.NEGATIVE;
                break;
            case AttributeModifier.TYPE.POWER:
                formatedOperation = "^";
                type = Type.POSITIVE;
                break;
            case AttributeModifier.TYPE.ROOT:
                formatedOperation = "root";
                type = Type.NEGATIVE;
                break;
            case AttributeModifier.TYPE.SET:
                formatedOperation = "=";
                type = Type.NEUTRAL;
                break;
        }

        if (!html) {
            return name + " " + formatedOperation + " " + formatedValue;
        }

        let color = "#000000";
        switch (type) {
            case Type.POSITIVE:
                color = "darkgreen";
                break;
            case Type.NEGATIVE:
                color = "red";
                break;
            case Type.NEUTRAL:
                color = "orange";
                break;
        }
        return `${name} ${formatedOperation} <span style="color: ${color}">${formatedValue}</span>`;
    }
}
