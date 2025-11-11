export default class Keyboard {
    keys = {};
    keydownListener = null;
    keyupListener = null;

    begin() {
        this.keydownListener = (event) => {
            this.keys[event.key.toLowerCase()] = true;
        }
        this.keyupListener = (event) => {
            this.keys[event.key.toLowerCase()] = false;
        }
        document.addEventListener("keydown", this.keydownListener);
        document.addEventListener("keyup", this.keyupListener);
        return this;
    }

    end() {
        document.removeEventListener("keydown", this.keydownListener);
        document.removeEventListener("keyup", this.keyupListener);
        this.keydownListener = null;
        this.keyupListener = null;
        return this;
    }

    isKeyDown(key) {
        return this.keys[key.toLowerCase()] || false;
    }
}
