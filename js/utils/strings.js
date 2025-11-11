import OmegaNum from "../lib/OmegaNum.js";

export default class Strings {
    static formatNumber(number) {
        if (number instanceof OmegaNum) {
            if (number.array.length === 1 && number.lte(1e10)) {
                return Strings.formatNumber(number.toNumber());
            }
            return number.toExponential(2, false);
        }
        const formatter = new Intl.NumberFormat("en-US", {
            minimumFractionDigits: 0,
            maximumFractionDigits: 2
        });
        return formatter.format(number);
    }

    static formatTime(ms, short = true) {
        let seconds = ms / 1000;
        let minutes = Math.floor(seconds / 60);
        seconds = seconds % 60;
        let hours = Math.floor(minutes / 60);
        minutes = minutes % 60;
        let days = Math.floor(hours / 24);
        hours = hours % 24;
        let years = Math.floor(days / 365);
        days = days % 365;
        
        let timeString = "";
        if (years > 0) {
            timeString += short ? years + "y " : years + " years ";
        }
        if (days > 0) {
            timeString += short ? days + "d " : days + " days ";
        }
        if (hours > 0) {
            timeString += short ? hours + "h " : hours + " hours ";
        }
        if (minutes > 0) {
            timeString += short ? minutes + "m " : minutes + " minutes ";
        }
        if (seconds > 0) {
            timeString += short ? seconds.toFixed(0) + "s " : seconds.toFixed(0) + " seconds ";
        }
        return timeString.trim();
    }
}