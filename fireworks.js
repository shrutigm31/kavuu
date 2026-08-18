/* ==========================================
   fireworks.js
   Part 1
========================================== */

const canvas = document.getElementById("fireworksCanvas");
const ctx = canvas.getContext("2d");

let fireworks = [];
let particles = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

/* ==========================================
   Firework Class
========================================== */

class Firework {

    constructor() {

        this.x = Math.random() * canvas.width;

        this.y = canvas.height;

        this.targetY =
            Math.random() * canvas.height * 0.5 + 50;

        this.speed = 6 + Math.random() * 3;

        this.color =
            `hsl(${Math.random() * 360},100%,60%)`;

    }

    update() {

        this.y -= this.speed;

        if (this.y <= this.targetY) {

            this.explode();

            return false;

        }

        return true;

    }

    draw() {

        ctx.beginPath();

        ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);

        ctx.fillStyle = this.color;

        ctx.fill();

    }

    explode() {

        for (let i = 0; i < 70; i++) {

            particles.push(
                new Particle(
                    this.x,
                    this.y,
                    this.color
                )
            );

        }

    }

}
/* ==========================================
   Particle Class
========================================== */

class Particle {

    constructor(x, y, color) {

        this.x = x;
        this.y = y;

        this.color = color;

        this.radius = Math.random() * 3 + 1;

        this.speed =
            Math.random() * 6 + 2;

        this.angle =
            Math.random() * Math.PI * 2;

        this.dx =
            Math.cos(this.angle) * this.speed;

        this.dy =
            Math.sin(this.angle) * this.speed;

        this.gravity = 0.08;

        this.friction = 0.98;

        this.alpha = 1;

    }

    update() {

        this.dx *= this.friction;

        this.dy *= this.friction;

        this.dy += this.gravity;

        this.x += this.dx;

        this.y += this.dy;

        this.alpha -= 0.015;

        return this.alpha > 0;

    }

    draw() {

        ctx.save();

        ctx.globalAlpha = this.alpha;

        ctx.beginPath();

        ctx.arc(
            this.x,
            this.y,
            this.radius,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = this.color;

        ctx.fill();

        ctx.restore();

    }

}

/* ==========================================
   Draw Fireworks
========================================== */

function drawFireworks() {

    fireworks = fireworks.filter(firework => {

        firework.draw();

        return firework.update();

    });

}

/* ==========================================
   Draw Particles
========================================== */

function drawParticles() {

    particles = particles.filter(particle => {

        particle.draw();

        return particle.update();

    });

}
/* ==========================================
   fireworks.js
   Part 3
========================================== */

let fireworkInterval = null;

/* ==========================================
   Animation Loop
========================================== */

function animateFireworks() {

    // Create fading trail
    ctx.fillStyle = "rgba(0,0,0,0.18)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    drawFireworks();
    drawParticles();

    requestAnimationFrame(animateFireworks);

}

/* ==========================================
   Launch Firework
========================================== */

function launchFirework() {

    fireworks.push(new Firework());

}

/* ==========================================
   Start Fireworks
========================================== */

function startFireworks() {

    // Prevent starting twice
    if (fireworkInterval) return;

    animateFireworks();

    fireworkInterval = setInterval(() => {

        launchFirework();

    }, 700);

}

/* ==========================================
   Stop Fireworks (Optional)
========================================== */

function stopFireworks() {

    clearInterval(fireworkInterval);

    fireworkInterval = null;

}

/* ==========================================
   Auto Start
========================================== */

window.addEventListener("load", () => {

    startFireworks();

});
