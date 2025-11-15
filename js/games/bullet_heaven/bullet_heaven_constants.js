import Poisoned from "./saveable/effects/poisoned.js";
import Brittle from "./saveable/effects/brittle.js";
import Immune from "./saveable/effects/immune.js";
import Stunned from "./saveable/effects/stunned.js";
import Frozen from "./saveable/effects/frozen.js";
import MagicMissile from "./saveable/spells/active/magic_missile.js";
import Vitality from "./saveable/spells/passive/vitality.js";
import Intelligence from "./saveable/spells/passive/intelligence.js";
import Dexterity from "./saveable/spells/passive/dexterity.js";
import Wisdom from "./saveable/spells/passive/wisdom.js";
import Precision from "./saveable/spells/passive/precision.js";
import Ferocity from "./saveable/spells/passive/ferocity.js";
import Recovery from "./saveable/spells/passive/recovery.js";
import Momentum from "./saveable/spells/passive/momentum.js";
import Armor from "./saveable/spells/passive/armor.js";
import Evasion from "./saveable/spells/passive/evasion.js";
import ElectricZone from "./saveable/spells/active/electric_zone.js";
import Thunderstorm from "./saveable/spells/active/thunderstorm.js";
import LightningStrike from "./saveable/spells/active/lightning_strike.js";
import Fireball from "./saveable/spells/active/fireball.js";
import Spirit from "./saveable/spells/active/spirit.js";
import Satelite from "./saveable/spells/active/satelite.js";
import IceCycle from "./saveable/spells/active/ice_cycle.js";
import PoisonCloud from "./saveable/spells/active/poison_cloud.js";
import Shield from "./saveable/spells/active/shield.js";
import Earthquake from "./saveable/spells/active/earthquake.js";
import Cyclone from "./saveable/spells/active/cyclone.js";
import DragonsBreath from "./saveable/spells/active/dragons_breath.js";
import Heart from "./saveable/pickups/heart.js";
import AttractOrb from "./saveable/pickups/attract_orb.js";
import BasicChest from "./saveable/pickups/chests/basic_chest.js";
import ReinforcedChest from "./saveable/pickups/chests/reinforced_chest.js";
import LegendaryChest from "./saveable/pickups/chests/legendary_chest.js";
import BasicArtifacts from "./saveable/artifacts/basic_artifacts.js";
import TemporaryMoreDamageGiver from "./saveable/pickups/temporary_buff_givers/temporary_more_damage_giver.js";
import TemporaryMoreSpeedGiver from "./saveable/pickups/temporary_buff_givers/temporary_more_speed_giver.js";
import TemporaryImmunityGiver from "./saveable/pickups/temporary_buff_givers/temporary_immunity_giver.js";

export default class BulletHeavenConstants {
    static SPELLS = {
        //Passive
        vitality: Vitality,
        intelligence: Intelligence,
        dexterity: Dexterity,
        wisdom: Wisdom,
        precision: Precision,
        ferocity: Ferocity,
        recovery: Recovery,
        momentum: Momentum,
        armor: Armor,
        evasion: Evasion,

        //Active
        magicMissile: MagicMissile,
        electricZone: ElectricZone,
        thunderstorm: Thunderstorm,
        lightningStrike: LightningStrike,
        fireball: Fireball,
        spirit: Spirit,
        satelite: Satelite,
        iceCycle: IceCycle,
        poisonCloud: PoisonCloud,
        shield: Shield,
        earthquake: Earthquake,
        cyclone: Cyclone,
        dragonsBreath: DragonsBreath,
    };
    static ELEMENTS = {
        fire: {name: "Fire", color:"red"},
        ice: {name: "Ice", color:"blue"},
        electric: {name: "Electric", color:"yellow"},
        air: {name: "Air", color:"green"},
        earth: {name: "Earth", color:"brown"},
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
    static PICKUPS = {
        heart: Heart,
        attractOrb: AttractOrb,
        basicChest: BasicChest,
        reinforcedChest: ReinforcedChest,
        legendaryChest: LegendaryChest,
        temporaryMoreDamageGiver: TemporaryMoreDamageGiver,
        temporaryMoreSpeedGiver: TemporaryMoreSpeedGiver,
        temporaryImmunityGiver: TemporaryImmunityGiver,
    }
    static ARTIFACTS = {
        ...BasicArtifacts,
    }

    static playerColor = "blue";
    
    static baseTickTimeout = 50;
    static baseSpawnChance = 0.25;
    static maxProjectilePositionsToKeep = 100;
    static firstSpellOptions = [
        "magicMissile", "electricZone", "lightningStrike", "fireball", "spirit"
    ];

    //Actually changes
    static gameSpeedMultiplier = 1;
}
