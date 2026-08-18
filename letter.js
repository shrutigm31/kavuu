/* ==========================================
   letter.js
   BIRTHDAY LETTER
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const envelope =
        document.getElementById("envelope");

    const openButton =
        document.getElementById("openLetter");

    const friendName =
        document.getElementById("friendName");

    const yourName =
        document.getElementById("yourName");


    /* ======================================
       LOAD NAMES FROM CONFIG
    ====================================== */

    if (typeof CONFIG !== "undefined") {

        if (
            friendName &&
            CONFIG.friendName
        ) {

            friendName.textContent =
                CONFIG.friendName;
        }


        if (
            yourName &&
            CONFIG.yourName
        ) {

            yourName.textContent =
                CONFIG.yourName;
        }
    }


    /* ======================================
       OPEN LETTER
    ====================================== */

    if (openButton && envelope) {

        openButton.addEventListener(
            "click",
            function () {

                envelope.classList.add("open");

                openButton.style.display =
                    "none";

                createHeartBurst();

            }
        );

    }


    /* ======================================
       ALSO OPEN WHEN ENVELOPE IS CLICKED
    ====================================== */

    const envelopeFront =
        document.querySelector(".envelope-front");


    if (envelopeFront) {

        envelopeFront.addEventListener(
            "click",
            function () {

                if (
                    !envelope.classList.contains("open")
                ) {

                    envelope.classList.add("open");

                    if (openButton) {

                        openButton.style.display =
                            "none";
                    }

                    createHeartBurst();
                }

            }
        );

    }

});


/* ==========================================
   CREATE FLOATING HEART
========================================== */

function createHeart() {

    const heart =
        document.createElement("div");


    heart.textContent = "❤️";


    heart.style.position = "fixed";


    heart.style.left =
        Math.random() * 100 + "vw";


    heart.style.top = "100vh";


    heart.style.fontSize =
        (18 + Math.random() * 20) + "px";


    heart.style.pointerEvents = "none";


    heart.style.zIndex = "9999";


    heart.style.transition =
        "transform 6s linear, opacity 6s linear";


    document.body.appendChild(heart);


    requestAnimationFrame(function () {

        heart.style.transform =
            "translateY(-120vh)";


        heart.style.opacity = "0";

    });


    setTimeout(function () {

        heart.remove();

    }, 6000);

}


/* ==========================================
   HEART BURST
========================================== */

function createHeartBurst() {

    for (let i = 0; i < 40; i++) {

        setTimeout(
            createHeart,
            i * 120
        );

    }

}


/* ==========================================
   OPTIONAL MUSIC
========================================== */

const music =
    document.getElementById("birthdayMusic");


if (music) {

    music.play().catch(function () {

        console.log(
            "Autoplay blocked by browser."
        );

    });

}