export default class Price {
    canAfford() {
        return true;
    }
    
    pay() {}

    format() {
        return "";
    }

    multiplied(multiplier) {
        return new Price();
    }
}
