import { renderMainMenu } from "./ui/ui.js";
import Globals from "./globals.js";

export function start() {
    load();
    renderMainMenu();
}

export function load() {
    let rawData = localStorage.getItem("data");
    if (!rawData) {
        console.log("No save data found, creating new save")
        rawData = "{}"
    }

    let data = {}
    try {
        data = JSON.parse(rawData);
    } catch (e) {
        console.log("Invalid save data, creating new save")
        console.log(e)
        data = {}
    }
    
    Globals.instance.load(data);
}

export function save() {
    localStorage.setItem("data", JSON.stringify(Globals.instance.save()));
}

export function reset() {
    console.log("Resetting game")
    localStorage.clear();
    load();
}