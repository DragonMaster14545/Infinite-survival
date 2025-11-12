import Globals from "../globals.js";
import { startRound } from "../main.js";
import Strings from "../utils/strings.js";
import Constants from "../constants.js";
import OS from "../utils/os.js";
import JoystickController from 'https://cdn.jsdelivr.net/npm/joystick-controller@1.1.1/+esm';

let uiElements = {};

export function renderUi() {
    const uiDiv = Globals.instance.uiDiv;
    uiDiv.innerHTML = "";
    uiElements = {};


    //Bars at the bottom
    const barsContainer = document.createElement("div");
    barsContainer.id = "bars-container";
    uiDiv.appendChild(barsContainer);
    uiElements.barsContainer = barsContainer;

    //Health bar
    const healthBar = document.createElement("div");
    healthBar.className = "bar health-bar";
    barsContainer.appendChild(healthBar);
    uiElements.healthBar = healthBar;

    const healthBarFill = document.createElement("div");
    healthBarFill.className = "bar-fill health-bar-fill";
    healthBar.appendChild(healthBarFill);
    uiElements.healthBarFill = healthBarFill;

    const healthBarText = document.createElement("div");
    healthBarText.className = "bar-text health-bar-text";
    healthBar.appendChild(healthBarText);
    uiElements.healthBarText = healthBarText;

    //XP bar
    const xpBar = document.createElement("div");
    xpBar.className = "bar xp-bar";
    barsContainer.appendChild(xpBar);
    uiElements.xpBar = xpBar;

    const xpBarFill = document.createElement("div");
    xpBarFill.className = "bar-fill xp-bar-fill";
    xpBar.appendChild(xpBarFill);
    uiElements.xpBarFill = xpBarFill;

    const xpBarText = document.createElement("div");
    xpBarText.className = "bar-text xp-bar-text";
    xpBar.appendChild(xpBarText);
    uiElements.xpBarText = xpBarText;


    //Misc information panel top right
    const miscInfoContainer = document.createElement("div");
    miscInfoContainer.id = "misc-info-container";
    uiDiv.appendChild(miscInfoContainer);
    uiElements.miscInfoContainer = miscInfoContainer;

    //Time running
    const timeRunningText = document.createElement("div");
    timeRunningText.id = "time-running-text";
    miscInfoContainer.appendChild(timeRunningText);
    uiElements.timeRunningText = timeRunningText;

    //Level
    const levelText = document.createElement("div");
    levelText.id = "level-text";
    miscInfoContainer.appendChild(levelText);
    uiElements.levelText = levelText;

    //Enemies on screen
    const enemiesOnScreenText = document.createElement("div");
    enemiesOnScreenText.id = "enemies-on-screen-text";
    miscInfoContainer.appendChild(enemiesOnScreenText);
    uiElements.enemiesOnScreenText = enemiesOnScreenText;

    //Projectiles on screen
    const projectilesOnScreenText = document.createElement("div");
    projectilesOnScreenText.id = "projectiles-on-screen-text";
    miscInfoContainer.appendChild(projectilesOnScreenText);
    uiElements.projectilesOnScreenText = projectilesOnScreenText;

    //XP orbs on screen
    const xpOrbsOnScreenText = document.createElement("div");
    xpOrbsOnScreenText.id = "xp-orbs-on-screen-text";
    miscInfoContainer.appendChild(xpOrbsOnScreenText);
    uiElements.xpOrbsOnScreenText = xpOrbsOnScreenText;


    //Game speed control in top left
    const gameSpeedContainer = document.createElement("div");
    gameSpeedContainer.id = "game-speed-container";
    uiDiv.appendChild(gameSpeedContainer);
    uiElements.gameSpeedContainer = gameSpeedContainer;

    const pauseIcon = document.createElement("span");
    pauseIcon.textContent = "pause";
    pauseIcon.className = "game-speed-icon";
    gameSpeedContainer.appendChild(pauseIcon);
    pauseIcon.onclick = () => {
        Constants.gameSpeedMultiplier = 0;
    };
    uiElements.pauseIcon = pauseIcon;

    const playIcon = document.createElement("span");
    playIcon.textContent = "play_arrow";
    playIcon.className = "game-speed-icon";
    gameSpeedContainer.appendChild(playIcon);
    playIcon.onclick = () => {
        Constants.gameSpeedMultiplier = 1;
    };
    uiElements.playIcon = playIcon;

    const fastForwardIcon = document.createElement("span");
    fastForwardIcon.textContent = "fast_forward";
    fastForwardIcon.className = "game-speed-icon";
    gameSpeedContainer.appendChild(fastForwardIcon);
    fastForwardIcon.onclick = () => {
        Constants.gameSpeedMultiplier = 2;
    };
    uiElements.fastForwardIcon = fastForwardIcon;


    //Joystick if on mobile
    if (OS.isMobile()) {
        const joystickContainer = document.createElement("div");
        joystickContainer.id = "joystick-container";
        uiDiv.appendChild(joystickContainer);
        uiElements.joystickContainer = joystickContainer;

        new JoystickController(
            {
                dynamicPosition: true,
                dynamicPositionTarget: joystickContainer,
                radius: 60,
                joystickRadius: 35,
                maxRange: 100
            },
            ({ x, y, leveledX, leveledY, distance, angle }) => {
                Globals.instance.joystickData = {x, y, leveledX, leveledY, distance, angle};
            }
        );
    }
}

export function updateUi() {
    const player = Globals.instance.player;

    //Bars
    uiElements.healthBarFill.style.width = player.health / player.attributes.getValue(["maxHealth"]) * 100 + "%";
    uiElements.healthBarText.textContent = Strings.formatNumber(player.health) + "/" + Strings.formatNumber(player.attributes.getValue(["maxHealth"]));
    uiElements.xpBarFill.style.width = player.xp / player.maxXP * 100 + "%";
    uiElements.xpBarText.textContent = Strings.formatNumber(player.xp) + "/" + Strings.formatNumber(player.maxXP);

    //Misc info
    uiElements.timeRunningText.textContent = "Time running: " + Strings.formatTime(player.timeRunning,true);
    uiElements.levelText.textContent = "Level: " + player.level;
    uiElements.enemiesOnScreenText.textContent = "Enemies: " + player.enemies.length;
    uiElements.projectilesOnScreenText.textContent = "Projectiles: " + player.projectiles.length;
    uiElements.xpOrbsOnScreenText.textContent = "XP orbs: " + player.xpOrbs.length;

    //Game speed
    uiElements.pauseIcon.classList.remove("active");
    uiElements.playIcon.classList.remove("active");
    uiElements.fastForwardIcon.classList.remove("active");
    if (Constants.gameSpeedMultiplier == 0) {
        uiElements.pauseIcon.classList.add("active");
    } else if (Constants.gameSpeedMultiplier > 0 && Constants.gameSpeedMultiplier <= 1) {
        uiElements.playIcon.classList.add("active");
    } else {
        uiElements.fastForwardIcon.classList.add("active");
    }
}

export function renderChoiceMenu(options,stopGame = true) {
    return new Promise((resolve) => {
        let currentGameSpeedMultiplier = Constants.gameSpeedMultiplier;
        if (stopGame) {
            Constants.gameSpeedMultiplier = 0;
        }

        const container = document.createElement('div');
        container.className = 'choice-menu';

        options.forEach(option => {
            const card = document.createElement('div');
            card.className = 'choice-card';

            const title = document.createElement('div');
            title.className = 'choice-title';
            title.innerHTML = option.title;

            const description = document.createElement('div');
            description.className = 'choice-description';
            description.innerHTML = option.description.replace(/\n/g, '<br>');

            card.appendChild(title);
            card.appendChild(description);

            card.addEventListener('click', async () => {
                container.remove();
                Constants.gameSpeedMultiplier = currentGameSpeedMultiplier;
                await option.onClick();
                resolve(option);
            });

            container.appendChild(card);
        });

        document.body.appendChild(container);
    });
}

export function renderStartMenu() {
    const uiDiv = Globals.instance.uiDiv;
    uiDiv.innerHTML = "";
    uiElements = {};

    const menuWrapper = document.createElement("div");
    menuWrapper.id = "start-menu";
    uiDiv.appendChild(menuWrapper);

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
        uiDiv.innerHTML = "";
        startRound();
    };
    menuContent.appendChild(startButton);
}

export function renderGameOverScreen() {
    const uiDiv = Globals.instance.uiDiv;
    uiDiv.innerHTML = "";
    uiElements = {};

    const player = Globals.instance.player;

    const overlay = document.createElement("div");
    overlay.id = "game-over-overlay";
    uiDiv.appendChild(overlay);

    const title = document.createElement("div");
    title.id = "game-over-title";
    title.textContent = "Game Over";
    overlay.appendChild(title);

    // Stats container
    const statsContainer = document.createElement("div");
    statsContainer.id = "game-over-stats";
    overlay.appendChild(statsContainer);

    const stats = [
        { label: "Time Played", value: Strings.formatTime(player.timeRunning) },
        { label: "Damage Dealt", value: Strings.formatNumber(player.stats.damageDealt) },
        { label: "Damage Taken", value: Strings.formatNumber(player.stats.damageTaken) },
        { label: "XP Collected", value: Strings.formatNumber(player.stats.xpCollected) },
        { label: "Level Ups", value: Strings.formatNumber(player.stats.levelUpsReceived) },
        { label: "Enemies Killed", value: Strings.formatNumber(player.stats.enemiesKilled) },
        { label: "Projectiles Shot", value: Strings.formatNumber(player.stats.projectilesShot) },
    ];

    stats.forEach(stat => {
        const row = document.createElement("div");
        row.className = "game-over-stat-row";
        statsContainer.appendChild(row);

        const label = document.createElement("span");
        label.className = "game-over-stat-label";
        label.textContent = stat.label + ":";
        row.appendChild(label);

        const value = document.createElement("span");
        value.className = "game-over-stat-value";
        value.textContent = stat.value;
        row.appendChild(value);
    });

    // Buttons
    const buttonsContainer = document.createElement("div");
    buttonsContainer.id = "game-over-buttons";
    overlay.appendChild(buttonsContainer);

    const restartBtn = document.createElement("button");
    restartBtn.textContent = "Restart";
    restartBtn.onclick = () => startRound();
    buttonsContainer.appendChild(restartBtn);

    const mainMenuBtn = document.createElement("button");
    mainMenuBtn.textContent = "Main Menu";
    mainMenuBtn.onclick = () => {
        renderStartMenu();
    };
    buttonsContainer.appendChild(mainMenuBtn);
}

