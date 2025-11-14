import Reward from "./reward.js";

export default class Rewards {
    /** @type {Reward[]} */
    rewards = []

    constructor(rewards) {
        this.rewards = rewards;
    }

    claim() {
        this.rewards.forEach(reward => reward.claim());
    }

    format() {
        return this.rewards.map(reward => "- " + reward.format()).join("\n");
    }
}