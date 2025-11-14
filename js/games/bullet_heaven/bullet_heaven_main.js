import OmegaNum from "../../lib/OmegaNum.js";
import RewardCurrency from "../global/rewards/reward_currency.js";
import BulletHeavenConstants from "./bullet_heaven_constants.js";
import BulletHeavenGlobals from "./bullet_heaven_globals.js";
import BulletHeavenPlayer from "./saveable/bullet_heaven_player.js";
import { renderUi, updateUi, renderGameOverScreen } from "./ui/ui.js";

export async function startRound() {
    const game = document.getElementById("game");
    game.innerHTML = "";

    const gameCanvas = document.createElement("canvas");
    gameCanvas.id = "game-canvas";
    game.appendChild(gameCanvas);
    BulletHeavenGlobals.instance.canvas = gameCanvas;

    const uiDiv = document.createElement("div");
    uiDiv.id = "ui-div";
    game.appendChild(uiDiv);
    BulletHeavenGlobals.instance.uiDiv = uiDiv;

    BulletHeavenGlobals.instance.player = new BulletHeavenPlayer().load({}).fillHealth();
    renderUi();
    const startLevel = BulletHeavenGlobals.instance.player.attributes.getValue(["startLevel"]);
    for (let i = 0; i < startLevel; i++) {
        await BulletHeavenGlobals.instance.player.levelUp();
    }

    let lastTickTime = Date.now();
    while (true) {
        let delta = Date.now() - lastTickTime;
        lastTickTime = Date.now();
        if (BulletHeavenConstants.gameSpeedMultiplier > 0) {
            const newDelta = delta*BulletHeavenConstants.gameSpeedMultiplier*BulletHeavenGlobals.instance.player.attributes.getValue(["speedMultiplier"]);
            BulletHeavenGlobals.instance.player.timeRunning += newDelta;
            tick(newDelta);
        }

        if (!BulletHeavenGlobals.instance.player.isAlive()) {
            break;
        }

        update();

        await new Promise(resolve => setTimeout(resolve, BulletHeavenConstants.baseTickTimeout-delta));
    }

    renderGameOverScreen();
}

export function update() {
    const canvas = BulletHeavenGlobals.instance.canvas;
    const ctx = canvas.getContext("2d");
    canvas.width = canvas.clientWidth;
    canvas.height = canvas.clientHeight;

    const visionRange = BulletHeavenGlobals.instance.player.attributes.getValue(["visionRange"]);
    const VIRTUAL_WIDTH = 1000 * visionRange;
    const scale = canvas.width / VIRTUAL_WIDTH
    const virtualHeight = canvas.height / scale
    ctx.setTransform(scale, 0, 0, scale, 0, 0)

    BulletHeavenGlobals.instance.virtualSize = {width: VIRTUAL_WIDTH, height: virtualHeight}

    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, canvas.width / scale, canvas.height / scale);

    const playerPos = BulletHeavenGlobals.instance.player.position;
    const gridSnap = 50;

    // Offset grid based on player position so it appears stationary
    const offsetX = (playerPos.x % gridSnap);
    const offsetY = (playerPos.y % gridSnap);

    ctx.strokeStyle = "white";
    ctx.lineWidth = 0.5;

    // Vertical lines
    for (let x = -offsetX; x <= BulletHeavenGlobals.instance.virtualSize.width; x += gridSnap) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, BulletHeavenGlobals.instance.virtualSize.height);
        ctx.stroke();
    }

    // Horizontal lines
    for (let y = -offsetY; y <= BulletHeavenGlobals.instance.virtualSize.height; y += gridSnap) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(BulletHeavenGlobals.instance.virtualSize.width, y);
        ctx.stroke();
    }

    BulletHeavenGlobals.instance.player.render(ctx);
    updateUi();
}

export function tick(delta) {
    BulletHeavenGlobals.instance.player.tick(delta);
}

export function victory() {
    BulletHeavenGlobals.instance.player.beatBulletHeaven = true;
    let currencyAmount = OmegaNum(1);
    for (let i = 1; i < BulletHeavenGlobals.instance.player.attributes.getValue(["victoryMilestonesAmount"]); i++) {
        if (!(BulletHeavenGlobals.instance.player.timeRunning >= (BulletHeavenGlobals.instance.player.attributes.getValue(["firstVictoryMilestoneSeconds"]) + (i)*BulletHeavenGlobals.instance.player.attributes.getValue(["victoryMilestoneDurationIncreasePerMilestone"]))*1000)) break;
        currencyAmount = currencyAmount.add(OmegaNum(1).mul(BulletHeavenGlobals.instance.player.attributes.getValue(["victoryMilestoneCurrencyMultiplierPerMilestone"]).pow(i)));
    }
    new RewardCurrency("bulletHeavenTokens", currencyAmount).claim();
}