import SaveableObject from "../../../../saveable/saveable_object.js";

export default class Effect extends SaveableObject {
    name = "Effect";
    description = "This is a placeholder effect";
    color = "white";
    id = "";
    
    //Actual instance data
    duration = 0;
    multiplier = 1;

    load(data,id) {
        this.id = id;
        this.duration = data.duration || 0;
        this.multiplier = data.multiplier || 1;
        return this;
    }

    save() {
        return {
            duration: this.duration,
            multiplier: this.multiplier,
            id: this.id,
        }
    }

    tick(delta, enemy) {
        this.duration -= delta/1000;
        return this.isDone();
    }

    getAttributeImprovements(enemy) {
        return [];
    }

    isDone() {
        return this.duration <= 0;
    }
}
