import Globals from "./globals.js";
import Player from "./saveable/player.js";
import Constants from "./constants.js";
import { renderUi, updateUi, renderStartMenu, renderGameOverScreen } from "./ui/ui.js";

export function start() {
    const game = document.getElementById("game");
    game.innerHTML = "";

    const gameCanvas = document.createElement("canvas");
    gameCanvas.id = "game-canvas";
    game.appendChild(gameCanvas);
    Globals.instance.canvas = gameCanvas;

    const uiDiv = document.createElement("div");
    uiDiv.id = "ui-div";
    game.appendChild(uiDiv);
    Globals.instance.uiDiv = uiDiv;

    renderStartMenu();
}

export async function startRound() {
    Globals.instance.player = new Player().load({}).fillHealth();
    renderUi();
    for (let i = 0; i < Constants.startLevel; i++) {
        await Globals.instance.player.levelUp();
    }

    let lastTickTime = Date.now();
    while (true) {
        let delta = Date.now() - lastTickTime;
        lastTickTime = Date.now();
        if (Constants.gameSpeedMultiplier > 0) {
            const newDelta = delta*Constants.gameSpeedMultiplier*Globals.instance.player.attributes.getValue(["speedMultiplier"]);
            Globals.instance.player.timeRunning += newDelta;
            tick(newDelta);
        }

        if (!Globals.instance.player.isAlive()) {
            break;
        }

        update();

        await new Promise(resolve => setTimeout(resolve, Constants.baseTickTimeout-delta));
    }

    renderGameOverScreen();
}

export function update() {
    const canvas = Globals.instance.canvas;
    const ctx = canvas.getContext("2d");
    canvas.width = canvas.clientWidth;
    canvas.height = canvas.clientHeight;

    const visionRange = Globals.instance.player.attributes.getValue(["visionRange"]);
    const VIRTUAL_WIDTH = 1000 * visionRange;
    const scale = canvas.width / VIRTUAL_WIDTH
    const virtualHeight = canvas.height / scale
    ctx.setTransform(scale, 0, 0, scale, 0, 0)

    Globals.instance.virtualSize = {width: VIRTUAL_WIDTH, height: virtualHeight}

    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, canvas.width / scale, canvas.height / scale);

    const playerPos = Globals.instance.player.position;
    const gridSnap = 50;

    // Offset grid based on player position so it appears stationary
    const offsetX = (playerPos.x % gridSnap);
    const offsetY = (playerPos.y % gridSnap);

    ctx.strokeStyle = "white";
    ctx.lineWidth = 0.5;

    // Vertical lines
    for (let x = -offsetX; x <= Globals.instance.virtualSize.width; x += gridSnap) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, Globals.instance.virtualSize.height);
        ctx.stroke();
    }

    // Horizontal lines
    for (let y = -offsetY; y <= Globals.instance.virtualSize.height; y += gridSnap) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(Globals.instance.virtualSize.width, y);
        ctx.stroke();
    }

    Globals.instance.player.render(ctx);
    updateUi();
}

export function tick(delta) {
    Globals.instance.player.tick(delta);
}

