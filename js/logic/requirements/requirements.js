import Requirement from "./requirement.js";

export default class Requirements {
    /** @type {Requirement[]} */
    requirements = []

    constructor(requirements) {
        this.requirements = requirements;
    }

    test() {
        return this.requirements.every(requirement => requirement.test());
    }

    format() {
        return this.requirements.map(requirement => "- " + requirement.format()).join("\n");
    }
}