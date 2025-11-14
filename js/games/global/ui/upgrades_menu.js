import Globals from "../../../globals.js";
import Constants from "../../../constants.js";
import OS from "../../../utils/os.js";
import { renderMainMenu } from "../../../ui/ui.js";
import Requirements from "../../../logic/requirements/requirements.js";
import Strings from "../../../utils/strings.js";

let uiElements = {};

export function renderUpgradesMenu() {
    const game = document.getElementById("game");
    game.innerHTML = "";
    uiElements = {};
    
    const mainDiv = document.createElement("div");
    mainDiv.id = "upgradesMenuDiv"
    game.appendChild(mainDiv)
    uiElements.mainDiv = mainDiv
    
    if (!OS.isMobile()) {
        mainDiv.classList.add("computer")

        const categorySelection = document.createElement("div");
        categorySelection.id = "categorySelection"
        categorySelection.className = "computer"
        mainDiv.appendChild(categorySelection)
        uiElements.categorySelection = categorySelection

        const upgradeMenu = document.createElement("div");
        upgradeMenu.id = "upgradeMenu"
        upgradeMenu.className = "computer"
        mainDiv.appendChild(upgradeMenu)
        uiElements.upgradeMenu = upgradeMenu

        const currencies = document.createElement("div");
        currencies.id = "currencies"
        currencies.className = "computer"
        mainDiv.appendChild(currencies)
        uiElements.currencies = currencies

        const backButton = document.createElement("button");
        backButton.id = "backButton"
        backButton.innerHTML = "Back"
        backButton.onclick = () => {
            renderMainMenu()
        }
        categorySelection.appendChild(backButton)
        uiElements.backButton = backButton

        uiElements.categoryButtons = {}
        for (let [upgradeCategoryKey,upgradeCategory] of Object.entries(Constants.UPGRADE_CATEGORIES)) {
            if (!(upgradeCategory.requirements || new Requirements([])).test()) continue;

            const button = document.createElement("button");
            button.innerHTML = upgradeCategory.name || upgradeCategoryKey
            button.className = "categoryButton"
            button.style.backgroundColor = upgradeCategory.bgColor || "#FFFFFF"
            button.style.color = upgradeCategory.color || "#000000"
            button.onclick = () => {
                Globals.instance.player.selectedUpgradesCategory = upgradeCategoryKey
                renderUpgradesMenu()
            }
            categorySelection.appendChild(button)
            uiElements.categoryButtons[upgradeCategoryKey] = button
        }

        uiElements.currencyDivs = {}
        let currencyKeys = Object.keys(Constants.CURRENCIES)
        const relevantCurrencies = Constants.UPGRADE_CATEGORIES[Globals.instance.player.selectedUpgradesCategory].relevantCurrencies || []
        const relevantCurrencyKeys = currencyKeys.filter(currencyKey => relevantCurrencies.includes(currencyKey))
        currencyKeys = [...relevantCurrencyKeys, ...currencyKeys.filter(currencyKey => !relevantCurrencyKeys.includes(currencyKey))]
        for (let currencyKey of currencyKeys) {
            const currency = Constants.CURRENCIES[currencyKey]
            if (!(currency.requirements || new Requirements([])).test()) continue;

            const currencyDiv = document.createElement("div");
            currencyDiv.className = "currencyButton"
            currencyDiv.style.backgroundColor = currency.bgColor || "#FFFFFF"
            currencyDiv.style.color = currency.color || "#000000"
            currencies.appendChild(currencyDiv)
            uiElements.currencyDivs[currencyKey] = currencyDiv
        }
    } else {
        mainDiv.classList.add("mobile")

        const backButton = document.createElement("button");
        backButton.id = "backButton"
        backButton.innerHTML = "Back"
        backButton.onclick = () => {
            renderMainMenu()
        }
        mainDiv.appendChild(backButton)
        uiElements.backButton = backButton

        const categorySelection = document.createElement("select");
        categorySelection.id = "categorySelection"
        categorySelection.className = "mobile"
        mainDiv.appendChild(categorySelection)
        uiElements.categorySelection = categorySelection

        const upgradeMenu = document.createElement("div");
        upgradeMenu.id = "upgradeMenu"
        upgradeMenu.className = "mobile"
        mainDiv.appendChild(upgradeMenu)
        uiElements.upgradeMenu = upgradeMenu

        const currencies = document.createElement("div");
        currencies.id = "currencies"
        currencies.className = "mobile"
        mainDiv.appendChild(currencies)
        uiElements.currencies = currencies

        for (let upgradeCategoryKey of Object.keys(Constants.UPGRADE_CATEGORIES)) {
            const upgradeCategory = Constants.UPGRADE_CATEGORIES[upgradeCategoryKey]
            if (!(upgradeCategory.requirements || new Requirements([])).test()) continue;

            const option = document.createElement("option");
            option.value = upgradeCategoryKey
            option.innerHTML = upgradeCategory.name || upgradeCategoryKey
            categorySelection.appendChild(option)
        }

        const relevantCurrencies = Constants.UPGRADE_CATEGORIES[Globals.instance.player.selectedUpgradesCategory].relevantCurrencies || []
        uiElements.currencyDivs = {}
        for (let currencyKey of relevantCurrencies) {
            const currency = Constants.CURRENCIES[currencyKey]
            if (!(currency.requirements || new Requirements([])).test()) continue;

            const currencyDiv = document.createElement("div");
            currencyDiv.className = "currencyButton"
            currencyDiv.style.backgroundColor = currency.bgColor || "#FFFFFF"
            currencyDiv.style.color = currency.color || "#000000"
            currencies.appendChild(currencyDiv)
            uiElements.currencyDivs[currencyKey] = currencyDiv
        }
    }

    const selectedUpgradesCategory = Constants.UPGRADE_CATEGORIES[Globals.instance.player.selectedUpgradesCategory]
    uiElements.upgradeButtons = {}
    for (let key of Object.keys(selectedUpgradesCategory.upgrades)) {
        const upgrade = Globals.instance.player.upgradeCategories.upgradeCategories[Globals.instance.player.selectedUpgradesCategory].upgrades[key]
        if (!(upgrade.requirements || new Requirements([])).test()) continue;

        const upgradeDiv = document.createElement("div");
        uiElements.upgradeMenu.appendChild(upgradeDiv)

        const upgradeName = document.createElement("div");
        upgradeName.className = "upgradeName"
        upgradeDiv.appendChild(upgradeName)
        
        const upgradeDescription = document.createElement("div");
        upgradeDescription.className = "upgradeDescription"
        upgradeDiv.appendChild(upgradeDescription)

        const upgradeCost = document.createElement("div");
        upgradeCost.className = "upgradeCost"
        upgradeDiv.appendChild(upgradeCost)

        const upgradeButton = document.createElement("button");
        upgradeButton.innerHTML = "Upgrade"
        upgradeButton.className = "upgradeButton"
        upgradeButton.onclick = () => {
            upgrade.buy()
            updateUpgradesMenu()
        }
        upgradeDiv.appendChild(upgradeButton)
        
        uiElements.upgradeButtons[key] = {
            div: upgradeDiv,
            name: upgradeName,
            description: upgradeDescription,
            cost: upgradeCost,
            button: upgradeButton,
        }
    }

    updateUpgradesMenu()
}

export function updateUpgradesMenu() {
    if (!OS.isMobile()) {
        for (let [upgradeCategoryKey,upgradeCategory] of Object.entries(Constants.UPGRADE_CATEGORIES)) {
            if (!(upgradeCategory.requirements || new Requirements([])).test()) continue;

            const button = uiElements.categoryButtons[upgradeCategoryKey]
            button.classList.remove("selected")
            if (upgradeCategoryKey === Globals.instance.player.selectedUpgradesCategory) {
                button.classList.add("selected")
            }
        }

        for (let currencyKey of Object.keys(Constants.CURRENCIES)) {
            const currency = Constants.CURRENCIES[currencyKey]
            if (!(currency.requirements || new Requirements([])).test()) continue;

            const currencyDiv = uiElements.currencyDivs[currencyKey]
            currencyDiv.innerHTML = (currency.name || currencyKey)+": "+Strings.formatNumber(Globals.instance.player.currencies[currencyKey])
        }
    } else {
        const relevantCurrencies = Constants.UPGRADE_CATEGORIES[Globals.instance.player.selectedUpgradesCategory].relevantCurrencies || []
        for (let currencyKey of relevantCurrencies) {
            const currency = Constants.CURRENCIES[currencyKey]
            if (!(currency.requirements || new Requirements([])).test()) continue;

            const currencyDiv = uiElements.currencyDivs[currencyKey]
            currencyDiv.innerHTML = (currency.name || currencyKey)+": "+Strings.formatNumber(Globals.instance.player.currencies[currencyKey])
        }
    }

    const selectedUpgradesCategory = Constants.UPGRADE_CATEGORIES[Globals.instance.player.selectedUpgradesCategory]
    for (let key of Object.keys(selectedUpgradesCategory.upgrades)) {
        const upgrade = Globals.instance.player.upgradeCategories.upgradeCategories[Globals.instance.player.selectedUpgradesCategory].upgrades[key]
        const upgradeData = upgrade.getData()
        if (!(upgrade.requirements || new Requirements([])).test()) continue;
        const nextLevel = upgrade.level + 1
        const nextLevelData = upgrade.getLevelData(nextLevel)
        const isMaxed = upgradeData.maxLevel !== -1 && upgrade.level >= upgradeData.maxLevel
        const canBuy = nextLevelData.cost.canAfford()

        const upgradeDiv = uiElements.upgradeButtons[key].div
        upgradeDiv.classList.remove("maxed")
        upgradeDiv.classList.remove("started")
        upgradeDiv.classList.remove("canBuy")
        if (isMaxed) {
            upgradeDiv.classList.add("maxed")
        }
        if (nextLevel > 1 && !isMaxed) {
            upgradeDiv.classList.add("started")
        }
        if (canBuy) {
            upgradeDiv.classList.add("canBuy")
        }

        uiElements.upgradeButtons[key].name.innerHTML = (upgradeData.name || key) + " - Level " + upgrade.level + (upgradeData.maxLevel !== -1 ? " / " + upgradeData.maxLevel : "")
        uiElements.upgradeButtons[key].description.innerHTML = "Effect:\n"+upgrade.getLevelDescription(nextLevel)
        uiElements.upgradeButtons[key].cost.innerHTML = "Cost:\n"+nextLevelData.cost.format(Globals.instance.player.currencies)

        uiElements.upgradeButtons[key].button.disabled = !canBuy
        uiElements.upgradeButtons[key].button.style.display = "block"
        if (isMaxed) {
            uiElements.upgradeButtons[key].button.style.display = "none"
        }
    }
}