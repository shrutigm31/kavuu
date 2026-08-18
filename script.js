/* ==========================================
   Birthday Surprise Website
   script.js
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    // =========================
    // Get Elements
    // =========================

    const music = document.getElementById("bgMusic");
    const musicBtn = document.getElementById("musicBtn");
    const startBtn = document.getElementById("startBtn");
    const hearts = document.getElementById("hearts");
    const balloons = document.getElementById("balloons");
    const loader = document.getElementById("loader");


    // =========================
    // Open Surprise Button
    // =========================

    if (startBtn) {

        startBtn.addEventListener("click", function () {

            // Start music after user click
            if (music) {
                music.play().catch(function (error) {
                    console.log("Music could not start:", error);
                });
            }

            // Change button text
            startBtn.innerHTML = "Opening Surprise... 💖";

            // Disable button to prevent multiple clicks
            startBtn.disabled = true;

            // Open verification page
            setTimeout(function () {
                window.location.href = "verify.html";
            }, 500);

        });

    }


    // =========================
    // Music Button
    // =========================

    if (musicBtn && music) {

        musicBtn.addEventListener("click", function () {

            if (music.paused) {

                music.play()
                    .then(function () {
                        musicBtn.innerHTML =
                            '<i class="fa-solid fa-pause"></i>';
                    })
                    .catch(function (error) {
                        console.log("Music error:", error);
                    });

            } else {

                music.pause();

                musicBtn.innerHTML =
                    '<i class="fa-solid fa-music"></i>';

            }

        });

    }


    // =========================
    // Floating Hearts
    // =========================

    function createHeart() {

        if (!hearts) return;

        const heart = document.createElement("div");

        heart.className = "heart";

        heart.innerHTML = "❤️";

        heart.style.left = Math.random() * 100 + "%";

        heart.style.animationDuration =
            (4 + Math.random() * 4) + "s";

        heart.style.fontSize =
            (20 + Math.random() * 25) + "px";

        hearts.appendChild(heart);

        setTimeout(function () {
            heart.remove();
        }, 8000);

    }

    setInterval(createHeart, 350);


    // =========================
    // Floating Balloons
    // =========================

    const balloonEmoji = ["💖"];

    function createBalloon() {

        if (!balloons) return;

        const balloon = document.createElement("div");

        balloon.className = "balloon";

        balloon.innerHTML =
            balloonEmoji[
            Math.floor(Math.random() * balloonEmoji.length)
            ];

        balloon.style.left =
            Math.random() * 100 + "%";

        balloon.style.animationDuration =
            (7 + Math.random() * 5) + "s";

        balloon.style.fontSize =
            (35 + Math.random() * 40) + "px";

        balloons.appendChild(balloon);

        setTimeout(function () {
            balloon.remove();
        }, 12000);

    }

    setInterval(createBalloon, 700);


    // =========================
    // Loader
    // =========================

    window.addEventListener("load", function () {

        setTimeout(function () {

            if (loader) {
                loader.style.display = "none";
            }

        }, 2800);

    });

});