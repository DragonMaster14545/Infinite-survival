import Poisoned from "./saveable/effects/poisoned.js";
import Brittle from "./saveable/effects/brittle.js";
import Immune from "./saveable/effects/immune.js";
import Stunned from "./saveable/effects/stunned.js";
import Frozen from "./saveable/effects/frozen.js";
import MagicMissile from "./saveable/spells/magic_missile.js";
import Vitality from "./saveable/spells/vitality.js";

export default class Constants {
    static SPELLS = {
        magicMissile: MagicMissile,
        vitality: Vitality
    };
    static ELEMENTS = {
        fire: {name: "Fire", color:"red"},
        ice: {name: "Ice", color:"blue"},
        electric: {name: "Electric", color:"yellow"},
        dark: {name: "Dark", color:"purple"},
        neutral: {name: "Neutral", color:"white"},
    }
    static EFFECTS = {
        poisoned: Poisoned,
        brittle: Brittle,
        immune: Immune,
        stunned: Stunned,
        frozen: Frozen,
    };

    static playerColor = "blue";
    
    static baseTickTimeout = 50;
    static baseSpawnChance = 0.25;

    static gameSpeedMultiplier = 1;
}
