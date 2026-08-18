/* ==========================================
   confetti.js
   Part 1
========================================== */

const confettiPieces = [];

class Confetti {

    constructor() {

        this.x = Math.random() * window.innerWidth;

        this.y = -20;

        this.size = Math.random() * 10 + 6;

        this.speedY = Math.random() * 3 + 2;

        this.speedX = Math.random() * 2 - 1;

        this.rotation = Math.random() * 360;

        this.rotationSpeed =
            Math.random() * 8 - 4;

        this.colors = [
            "#ff3b30",
            "#ff9500",
            "#ffcc00",
            "#34c759",
            "#0a84ff",
            "#5e5ce6",
            "#ff2d55",
            "#ffffff"
        ];

        this.color =
            this.colors[
            Math.floor(
                Math.random() *
                this.colors.length
            )
            ];

    }

    update() {

        this.y += this.speedY;

        this.x += this.speedX;

        this.rotation += this.rotationSpeed;

        return this.y < window.innerHeight + 40;

    }

    draw() {

        ctx.save();

        ctx.translate(this.x, this.y);

        ctx.rotate(
            this.rotation * Math.PI / 180
        );

        ctx.fillStyle = this.color;

        ctx.fillRect(
            -this.size / 2,
            -this.size / 2,
            this.size,
            this.size
        );

        ctx.restore();

    }

}
/* ==========================================
   confetti.js
   Part 2
========================================== */

let confettiRunning = false;
let confettiInterval = null;

/* ==========================================
   Draw Confetti
========================================== */

function drawConfetti() {

    confettiPieces.forEach(piece => {
        piece.draw();
    });

}

/* ==========================================
   Update Confetti
========================================== */

function updateConfetti() {

    for (let i = confettiPieces.length - 1; i >= 0; i--) {

        if (!confettiPieces[i].update()) {

            confettiPieces.splice(i, 1);

        }

    }

}

/* ==========================================
   Create New Confetti
========================================== */

function createConfettiBurst(count = 25) {

    for (let i = 0; i < count; i++) {

        confettiPieces.push(new Confetti());

    }

}

/* ==========================================
   Animation Loop
========================================== */

function animateConfetti() {

    if (!confettiRunning) return;

    drawConfetti();

    updateConfetti();

    requestAnimationFrame(animateConfetti);

}

/* ==========================================
   Start Confetti
========================================== */

function startConfetti() {

    if (confettiRunning) return;

    confettiRunning = true;

    animateConfetti();

    confettiInterval = setInterval(() => {

        createConfettiBurst(15);

    }, 500);

}

/* ==========================================
   Stop Confetti
========================================== */

function stopConfetti() {

    confettiRunning = false;

    clearInterval(confettiInterval);

}
const CONFIG = {

    birthdayDate: "2004-08-18"

};