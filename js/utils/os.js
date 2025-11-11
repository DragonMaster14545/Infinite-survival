export default class OS {
    static isMobile() {
        const isMobileUA = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
        const isSmallView = window.matchMedia("(max-width: 768px)").matches;
        return isMobileUA || isSmallView;
    }
}