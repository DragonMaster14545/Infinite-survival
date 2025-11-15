import BulletHeavenGlobals from "../bullet_heaven_globals.js";
import { startRound, victory } from "../bullet_heaven_main.js";
import { renderMainMenu } from "../../../ui/ui.js";
import Strings from "../../../utils/strings.js";
import BulletHeavenConstants from "../bullet_heaven_constants.js";
import OS from "../../../utils/os.js";
import JoystickController from 'https://cdn.jsdelivr.net/npm/joystick-controller@1.1.1/+esm';

let uiElements = {};

export function renderUi() {
    const uiDiv = BulletHeavenGlobals.instance.uiDiv;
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
    const topLeftContainer = document.createElement("div");
    topLeftContainer.id = "top-left-container";
    uiDiv.appendChild(topLeftContainer);
    uiElements.topLeftContainer = topLeftContainer;

    const gameSpeedContainer = document.createElement("div");
    gameSpeedContainer.id = "game-speed-container";
    topLeftContainer.appendChild(gameSpeedContainer);
    uiElements.gameSpeedContainer = gameSpeedContainer;

    const pauseIcon = document.createElement("span");
    pauseIcon.textContent = "pause";
    pauseIcon.className = "game-speed-icon";
    if (OS.isMobile()) {
        pauseIcon.className += " big";
    }
    gameSpeedContainer.appendChild(pauseIcon);
    pauseIcon.onclick = () => {
        BulletHeavenConstants.gameSpeedMultiplier = 0;
    };
    uiElements.pauseIcon = pauseIcon;

    const playIcon = document.createElement("span");
    playIcon.textContent = "play_arrow";
    playIcon.className = "game-speed-icon";
    if (OS.isMobile()) {
        playIcon.className += " big";
    }
    gameSpeedContainer.appendChild(playIcon);
    playIcon.onclick = () => {
        BulletHeavenConstants.gameSpeedMultiplier = 1;
    };
    uiElements.playIcon = playIcon;

    const fastForwardIcon = document.createElement("span");
    fastForwardIcon.textContent = "fast_forward";
    fastForwardIcon.className = "game-speed-icon";
    if (OS.isMobile()) {
        fastForwardIcon.className += " big";
    }
    gameSpeedContainer.appendChild(fastForwardIcon);
    fastForwardIcon.onclick = () => {
        BulletHeavenConstants.gameSpeedMultiplier = 2;
    };
    uiElements.fastForwardIcon = fastForwardIcon;

    //Temporary buffs overview below speed control
    const temporaryBuffsContainer = document.createElement("div");
    temporaryBuffsContainer.id = "temporary-buffs-container";
    topLeftContainer.appendChild(temporaryBuffsContainer);
    uiElements.temporaryBuffsContainer = temporaryBuffsContainer;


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
                BulletHeavenGlobals.instance.joystickData = {x, y, leveledX, leveledY, distance, angle};
            }
        );

        joystickContainer.addEventListener("touchcancel", () => {
            BulletHeavenGlobals.instance.joystickData = { x: 0, y: 0, leveledX: 0, leveledY: 0, distance: 0, angle: 0 };
        });
    }
}

export function updateUi() {
    const player = BulletHeavenGlobals.instance.player;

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
    if (BulletHeavenConstants.gameSpeedMultiplier == 0) {
        uiElements.pauseIcon.classList.add("active");
    } else if (BulletHeavenConstants.gameSpeedMultiplier > 0 && BulletHeavenConstants.gameSpeedMultiplier <= 1) {
        uiElements.playIcon.classList.add("active");
    } else {
        uiElements.fastForwardIcon.classList.add("active");
    }

    //Temporary buffs
    uiElements.temporaryBuffsContainer.innerHTML = "";
    uiElements.temporaryBuffsContainer.style.display = player.temporaryBuffs.length > 0 ? "" : "none";
    for (let temporaryBuff of player.temporaryBuffs) {
        const temporaryBuffContainer = document.createElement("div");
        temporaryBuffContainer.id = "temporary-buff";
        temporaryBuffContainer.textContent = Strings.formatTime(temporaryBuff.duration*1000) + " " + temporaryBuff.getData().name;
        uiElements.temporaryBuffsContainer.appendChild(temporaryBuffContainer);
    }
}

export function renderChoiceMenu(options,stopGame = true) {
    return new Promise((resolve) => {
        let currentGameSpeedMultiplier = BulletHeavenConstants.gameSpeedMultiplier;
        if (stopGame) {
            BulletHeavenConstants.gameSpeedMultiplier = 0;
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
                BulletHeavenConstants.gameSpeedMultiplier = currentGameSpeedMultiplier;
                await option.onClick();
                resolve(option);
            });

            container.appendChild(card);
        });

        document.body.appendChild(container);
    });
}

export function renderGameOverScreen() {
    const uiDiv = BulletHeavenGlobals.instance.uiDiv;
    uiDiv.innerHTML = "";
    uiElements = {};

    const player = BulletHeavenGlobals.instance.player;
    const didWin = player.timeRunning >= BulletHeavenGlobals.instance.player.attributes.getValue(["firstVictoryMilestoneSeconds"])*1000;

    const overlay = document.createElement("div");
    overlay.id = "game-over-overlay";
    uiDiv.appendChild(overlay);

    const title = document.createElement("div");
    title.id = "game-over-title";
    title.textContent = "Game Over";
    overlay.appendChild(title);
    if (didWin) {
        title.textContent = "Victory!";
        title.classList.add("victory");
        victory();
    }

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
        renderMainMenu();
    };
    buttonsContainer.appendChild(mainMenuBtn);
}

