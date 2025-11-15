import SaveableObject from "../../../../saveable/saveable_object.js";
import Collisions from "../../../../utils/collisions.js";
import CanvasRendering from "../../../../utils/canvas_rendering.js";
import BulletHeavenGlobals from "../../bullet_heaven_globals.js";

export default class Pickup extends SaveableObject {
    shape = "circle";
    collisionShape = "circle";
    size = 10;
    color = "black";
    defaultSpawnTime = 60*2;
    spawnOffsetPercentage = 0;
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
        let player = BulletHeavenGlobals.instance.player;
        
        if (Collisions.doesCollide({x: this.position.x, y: this.position.y, size: this.size, shape: this.collisionShape}, {x: player.position.x, y: player.position.y, size: player.attributes.getValue(["size"]), shape: "circle"})) {
            this.collected()
            this.died();
        }
    }

    died() {
        let player = BulletHeavenGlobals.instance.player;
        player.pickups.splice(player.pickups.indexOf(this), 1);
    }

    collected() {}

    render(ctx) {
        const screenPos = BulletHeavenGlobals.instance.player.getPositionOnScreen(this.position);
        switch (this.shape) {
            case "circle":
                CanvasRendering.renderCircle(ctx, screenPos, this.size, this.color);
                break;
            case "rect":
                CanvasRendering.renderSquare(ctx, screenPos, this.size, this.color);
                break;
            case "triangle":
                CanvasRendering.renderTriangle(ctx, screenPos, this.size, this.color);
                break;
            case "pentagon":
                CanvasRendering.renderPentagon(ctx, screenPos, this.size, this.color);
                break;
            case "hexagon":
                CanvasRendering.renderHexagon(ctx, screenPos, this.size, this.color);
                break;
            case "heart":
                CanvasRendering.renderHeart(ctx, screenPos, this.size, this.color);
                break;
            case "orb":
                CanvasRendering.renderOrb(ctx, screenPos, this.size, this.color);
                break;
            case "chest":   
                CanvasRendering.renderChest(ctx, screenPos, this.size, this.color);
                break;
            case "star":
                CanvasRendering.renderStar(ctx, screenPos, this.size, this.color);
                break;
            default:
                console.warn("Unknown pickup shape: " + this.shape);
                break;
        }
    }
}