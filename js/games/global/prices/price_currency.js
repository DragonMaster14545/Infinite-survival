import OmegaNum from "../../../lib/OmegaNum.js";
import Price from "../../../logic/prices/price.js";
import { save } from "../../../main.js";
import Strings from "../../../utils/strings.js";
import Globals from "../../../globals.js";
import Constants from "../../../constants.js";

export default class PriceCurrency extends Price {
    currency = ""
    amount = OmegaNum(0)

    constructor(currency, amount) {
        super();
        this.currency = currency;
        this.amount = amount;
    }

    canAfford() {
        return Globals.instance.player.currencies[this.currency].gte(this.amount);
    }

    pay() {
        Globals.instance.player.currencies[this.currency] = Globals.instance.player.currencies[this.currency].sub(this.amount);
        save();
    }

    format() {
        return Strings.formatNumber(this.amount) + " " + Constants.CURRENCIES[this.currency].name;
    }

    multiplied(multiplier) {
        return new PriceCurrency(this.currency, this.amount.mul(multiplier));
    }
}