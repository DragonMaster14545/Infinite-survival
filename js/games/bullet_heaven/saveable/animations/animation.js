import SaveableObject from "../../../../saveable/saveable_object.js";

export default class Animation extends SaveableObject {
    duration = 0;
    startDuration = 0;
    position = { x: 0, y: 0 };

    load(data) {
        this.duration = data.duration || 0;
        this.startDuration = data.startDuration || 0;
        this.position = data.position || { x: 0, y: 0 };
        return this;
    }

    save() {
        return {
            duration: this.duration,
            startDuration: this.startDuration,
            position: this.position,
        }
    }

    tick(delta) {
        this.duration -= delta/1000;
        return this.isDone();
    }

    isDone() {
        return this.duration <= 0;
    }

    render(ctx) {}
}
