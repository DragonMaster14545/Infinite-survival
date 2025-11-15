import { startRound } from "../games/bullet_heaven/bullet_heaven_main.js";
import { reset } from "../main.js";
import { renderUpgradesMenu } from "../games/global/ui/upgrades_menu.js";
import Globals from "../globals.js";
import { renderChangelog, version } from "./changelog.js";

let uiElements = {};

export function renderMainMenu() {
    const game = document.getElementById("game");
    game.innerHTML = "";
    uiElements = {};

    const menuWrapper = document.createElement("div");
    menuWrapper.id = "start-menu";
    game.appendChild(menuWrapper);

    const menuContent = document.createElement("div");
    menuContent.className = "menu-content";
    menuWrapper.appendChild(menuContent);

    const title = document.createElement("h1");
    title.textContent = "Infinite  Survival";
    title.className = "start-title";
    menuContent.appendChild(title);

    const subtitle = document.createElement("p");
    subtitle.textContent = "Survive. Evolve. Ascend.";
    subtitle.className = "start-subtitle";
    menuContent.appendChild(subtitle);

    const startButton = document.createElement("button");
    startButton.id = "start-button";
    startButton.textContent = "Start Game";
    startButton.onclick = () => {
        startRound();
    };
    menuContent.appendChild(startButton);

    if (Globals.instance.player.beatBulletHeaven) {
        const upgradesButton = document.createElement("button");
        upgradesButton.id = "upgrades-button";
        upgradesButton.textContent = "Upgrades";
        upgradesButton.onclick = () => {
            renderUpgradesMenu();
        };
        menuContent.appendChild(upgradesButton);
    }

    const resetButton = document.createElement("button");
    resetButton.id = "reset-button";
    resetButton.textContent = "Reset Game";
    resetButton.onclick = () => {
        if (confirm("Are you sure you want to reset your game?")) {
            reset();
            renderMainMenu();
        }
    };
    game.appendChild(resetButton);

    const versionLabel = document.createElement("p");
    versionLabel.textContent = `Version ${version} (Click to view changelog)`;
    versionLabel.className = "version-label";
    versionLabel.onclick = () => {
        renderChangelog();
    };
    game.appendChild(versionLabel);
}