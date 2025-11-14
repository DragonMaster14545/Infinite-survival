import { startRound } from "../games/bullet_heaven/bullet_heaven_main.js";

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
        game.innerHTML = "";
        startRound();
    };
    menuContent.appendChild(startButton);
}