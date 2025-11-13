import SaveableObject from "../saveable_object.js";
import Collisions from "../../utils/collisions.js";
import Rendering from "../../utils/rendering.js";
import Globals from "../../globals.js";

export default class Pickup extends SaveableObject {
    shape = "circle";
    collisionShape = "circle";
    size = 10;
    color = "black";
    defaultSpawnTime = 60*2;
    name = "Pickup";

    //Actual instance data
    position = {x: 0, y: 0};
    id = ""

    load(data,id) {
        this.position = data.position || {x: 0, y: 0};
        this.id = id;
        return this;
    }

    save() {
        return {
            position: this.position,
            type: this.id,
        }
    }

    tick(delta) {
        let player = Globals.instance.player;
        
        if (Collisions.doesCollide({x: this.position.x, y: this.position.y, size: this.size, shape: this.collisionShape}, {x: player.position.x, y: player.position.y, size: player.attributes.getValue(["size"]), shape: "circle"})) {
            this.collected()
            this.died();
        }
    }

    died() {
        let player = Globals.instance.player;
        player.pickups.splice(player.pickups.indexOf(this), 1);
    }

    collected() {}

    render(ctx) {
        const screenPos = Globals.instance.player.getPositionOnScreen(this.position);
        switch (this.shape) {
            case "circle":
                Rendering.renderCircle(ctx, screenPos, this.size, this.color);
                break;
            case "rect":
                Rendering.renderSquare(ctx, screenPos, this.size, this.color);
                break;
            case "triangle":
                Rendering.renderTriangle(ctx, screenPos, this.size, this.color);
                break;
            case "pentagon":
                Rendering.renderPentagon(ctx, screenPos, this.size, this.color);
                break;
            case "hexagon":
                Rendering.renderHexagon(ctx, screenPos, this.size, this.color);
                break;
            case "heart":
                Rendering.renderHeart(ctx, screenPos, this.size, this.color);
                break;
            case "orb":
                Rendering.renderOrb(ctx, screenPos, this.size, this.color);
                break;
            case "chest":
                Rendering.renderChest(ctx, screenPos, this.size, this.color);
                break;
        }
    }
}