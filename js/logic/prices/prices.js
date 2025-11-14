import Price from "./price.js";

export default class Prices {
    /** @type {Price[]} */
    prices = []

    constructor(prices) {
        this.prices = prices;
    }

    canAfford() {
        return this.prices.every(price => price.canAfford());
    }

    pay() {
        this.prices.forEach(price => price.pay());
    }

    format() {
        return this.prices.map(price => "- " + price.format()).join("\n");
    }

    multiplied(multiplier) {
        return new Prices(this.prices.map(price => price.multiplied(multiplier)));
    }
}
