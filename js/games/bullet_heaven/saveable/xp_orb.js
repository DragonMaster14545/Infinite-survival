import SaveableObject from "../../../saveable/saveable_object.js";
import Collisions from "../../../utils/collisions.js";
import BulletHeavenGlobals from "../bullet_heaven_globals.js";
import CanvasRendering from "../../../utils/canvas_rendering.js";
import OmegaNum from "../../../lib/OmegaNum.js";

export default class XpOrb extends SaveableObject {
    static sizes = [
        {size: 3, color: "yellow", minXp: OmegaNum(0)},
        {size: 3.5, color: "gold", minXp: OmegaNum("1e1")},
        {size: 4, color: "orange", minXp: OmegaNum("1e3")},
        {size: 4.5, color: "darkorange", minXp: OmegaNum("1e6")},
        {size: 5, color: "red", minXp: OmegaNum("1e10")},
        {size: 5.5, color: "darkred", minXp: OmegaNum("1e25")},
        {size: 6, color: "purple", minXp: OmegaNum("1e100")},
        {size: 6.5, color: "blue", minXp: OmegaNum("1e1000")},
    ]

    position = {x: 0, y: 0};
    xp = OmegaNum(0);

    load(data) {
        this.position = data.position || {x: 0, y: 0};
        this.xp = data.xp ? OmegaNum.fromObject(data.xp) : OmegaNum(0);
        return this;
    }

    save() {
        return {
            position: this.position,
            xp: this.xp.toJSON(),
        }
    }

    tick(delta) {
        let player = BulletHeavenGlobals.instance.player;
        if (Collisions.isInRange({x: player.position.x, y: player.position.y, range: player.attributes.getValue(["attractionRange"])}, this.position)) {
            const dx = player.position.x - this.position.x
            const dy = player.position.y - this.position.y
            const distance = Math.hypot(dx, dy)
            if (distance > 0 && distance < player.attributes.getValue(["attractionRange"])) {
                const force = player.attributes.getValue(["attractionForce"]) * delta/1000
                this.position.x += (dx / distance) * force
                this.position.y += (dy / distance) * force
            }
        }
        
        const design = this.getDesign();
        if (Collisions.doesCollide({x: this.position.x, y: this.position.y, size: design.size, shape: "circle"}, {x: player.position.x, y: player.position.y, size: player.attributes.getValue(["size"]), shape: "circle"})) {
            this.collected();
        }
    }

    collected() {
        const player = BulletHeavenGlobals.instance.player;
        player.gainXp(this.xp);
        this.died();        
    }

    died() {
        let player = BulletHeavenGlobals.instance.player;
        player.xpOrbs.splice(player.xpOrbs.indexOf(this), 1);
    }

    getDesign() {
        return XpOrb.sizes.find(size => this.xp.gte(size.minXp));
    }

    render(ctx) {
        const design = this.getDesign();
        const size = design.size;
        const color = design.color;
        CanvasRendering.renderCircle(ctx, BulletHeavenGlobals.instance.player.getPositionOnScreen(this.position), size, color);
    }
}
