import Animation from "./animation.js";
import CanvasRendering from "../../../../utils/canvas_rendering.js";
import BulletHeavenGlobals from "../../bullet_heaven_globals.js";

export default class Explosion extends Animation {
    color = "orange";
    maxRadius = 50;

    load(data) {
        super.load(data);
        this.color = data.color || "orange";
        this.maxRadius = data.maxRadius || 50;
        return this;
    }

    save() {
        return {
            ...super.save(),
            color: this.color,
            maxRadius: this.maxRadius,
        }
    }

    render(ctx) {
        const t = 1 - Math.max(0, this.duration / this.startDuration);

        // Fast start: cubic ease-out
        const eased = 1 - Math.pow(1 - t, 3);

        const radius = this.maxRadius * eased;
        const alpha = 1 - Math.pow(t, 2); // fade out smoothly

        ctx.globalAlpha = alpha;
        CanvasRendering.renderCircle(ctx, BulletHeavenGlobals.instance.player.getPositionOnScreen(this.position), radius, this.color);
        ctx.globalAlpha = 1;
    }
}