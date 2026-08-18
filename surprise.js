/* ==========================================
   surprise.js
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    // Friend Name
    const friendName = document.getElementById("friendName");

    if (typeof CONFIG !== "undefined") {
        friendName.innerHTML = `❤️ Dear ${CONFIG.friendName} ❤️`;
    }

    // Typewriter Message
    const message =
        `Happy Birthday!

May your smile always shine brighter than the stars.

May every dream come true.

Thank you for being such an amazing friend.

Wishing you happiness, success, love and lots of beautiful memories.

Enjoy your special day! ❤️`;

    const typing = document.getElementById("typingText");

    let index = 0;

    function typeWriter() {

        if (index < message.length) {

            typing.innerHTML += message.charAt(index);

            index++;

            setTimeout(typeWriter, 40);

        }

    }

    typeWriter();

});

/* ==========================================
   Gift Box
========================================== */

const giftBtn = document.getElementById("giftBtn");

const giftBox = document.getElementById("giftBox");

giftBtn.addEventListener("click", () => {

    giftBox.classList.remove("hidden");

    giftBtn.style.display = "none";

});

/* ==========================================
   Stars
========================================== */

const stars = document.getElementById("stars");

function createStar() {

    const star = document.createElement("div");

    star.className = "star";

    star.style.left = Math.random() * 100 + "%";

    star.style.top = Math.random() * 100 + "%";

    star.style.animationDuration =
        (1 + Math.random() * 3) + "s";

    stars.appendChild(star);

}

for (let i = 0; i < 150; i++) {

    createStar();

}
/* ==========================================
   Floating Hearts
========================================== */

const hearts = document.getElementById("hearts");

function createHeart() {

    const heart = document.createElement("div");

    heart.className = "heart";

    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "%";

    heart.style.animationDuration =
        (4 + Math.random() * 5) + "s";

    heart.style.fontSize =
        (18 + Math.random() * 22) + "px";

    hearts.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 9000);

}

setInterval(createHeart, 350);

/* ==========================================
   Floating Balloons
========================================== */

const balloons = document.getElementById("balloons");

const balloonList = [
    "🎈",
    "🎉",
    "🎁",
    "🎂",
    "💖",
    "✨"
];

function createBalloon() {

    const balloon = document.createElement("div");

    balloon.className = "balloon";

    balloon.innerHTML =
        balloonList[
        Math.floor(
            Math.random() * balloonList.length
        )
        ];

    balloon.style.left =
        Math.random() * 100 + "%";

    balloon.style.animationDuration =
        (7 + Math.random() * 5) + "s";

    balloon.style.fontSize =
        (35 + Math.random() * 30) + "px";

    balloons.appendChild(balloon);

    setTimeout(() => {

        balloon.remove();

    }, 12000);

}

setInterval(createBalloon, 700);

/* ==========================================
   Falling Rose Petals
========================================== */

function createPetal() {

    const petal = document.createElement("div");

    petal.className = "petal";

    petal.innerHTML = "🌹";

    petal.style.left =
        Math.random() * 100 + "%";

    petal.style.animationDuration =
        (6 + Math.random() * 5) + "s";

    petal.style.fontSize =
        (22 + Math.random() * 18) + "px";

    document.body.appendChild(petal);

    setTimeout(() => {

        petal.remove();

    }, 12000);

}

setInterval(createPetal, 1200);

/* ==========================================
   Sparkles
========================================== */

function createSparkle() {

    const sparkle = document.createElement("div");

    sparkle.className = "sparkle";

    sparkle.style.left =
        Math.random() * 100 + "%";

    sparkle.style.top =
        Math.random() * 100 + "%";

    document.body.appendChild(sparkle);

    setTimeout(() => {

        sparkle.remove();

    }, 1500);

}

setInterval(createSparkle, 250);

/* ==========================================
   Background Music
========================================== */

const music =
    document.getElementById("birthdayMusic");

window.addEventListener("load", () => {

    if (music) {

        music.play().catch(() => {

            console.log(
                "Autoplay blocked by browser."
            );

        });

    }

});

/* ==========================================
   Fireworks & Confetti
========================================== */

window.addEventListener("load", () => {

    if (typeof startFireworks === "function") {

        startFireworks();

    }

    if (typeof startConfetti === "function") {

        startConfetti();

    }

});