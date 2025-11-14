import Globals from "../../../globals.js";
import OmegaNum from "../../../lib/OmegaNum.js";
import Reward from "../../../logic/rewards/reward.js";
import { save } from "../../../main.js";
import Strings from "../../../utils/strings.js";
import Constants from "../../../constants.js";

export default class RewardCurrency extends Reward {
    currency = ""
    amount = OmegaNum(0)

    constructor(currency, amount) {
        super();
        this.currency = currency;
        this.amount = amount;
    }

    claim() {
        Globals.instance.player.currencies[this.currency] = Globals.instance.player.currencies[this.currency].add(this.amount.mul(Globals.instance.player.attributes.getValue(["currencyAttributes", this.currency, "multiplier"])));
        save();
    }

    format() {
        return Strings.formatNumber(this.amount) + " " + Constants.CURRENCIES[this.currency].name;
    }
}