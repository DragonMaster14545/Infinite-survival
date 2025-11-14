import OmegaNum from "../../../lib/OmegaNum.js";
import Requirement from "../../../logic/requirements/requirement.js";
import Strings from "../../../utils/strings.js";
import Globals from "../../../globals.js";
import Constants from "../../../constants.js";

export default class RequirementCurrency extends Requirement {
    currency = ""
    amount = OmegaNum(0)

    constructor(currency, amount) {
        super();
        this.currency = currency;
        this.amount = amount;
    }

    test() {
        return Globals.instance.player.currencies[this.currency].gte(this.amount);
    }

    format() {
        return Strings.formatNumber(this.amount) + " " + Constants.CURRENCIES[this.currency].name;
    }
}