
let vantaEffect = null;

window.addEventListener("DOMContentLoaded", () => {

    if (!window.VANTA || !window.VANTA.CELLS) {
        console.error("Vanta CELLS failed to load.");
        return;
    }

    vantaEffect = VANTA.CELLS({
        el: "#vanta-bg",

        mouseControls: true,
        touchControls: true,
        gyroControls: false,

        minHeight: 200.00,
        minWidth: 200.00,

        scale: 1.00,
        scaleMobile: 1.00,

        color1: 0x000000,
        color2: 0xFF8E5F,

        size: 1.20,
        speed: 2.00
    });

});
