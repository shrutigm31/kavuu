/* ==========================================
   memories.js
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ===============================
       Scroll Reveal Animation
    =============================== */

    const cards = document.querySelectorAll(".memory-content");

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";

            }

        });

    }, {
        threshold: 0.2
    });

    cards.forEach(card => {

        card.style.opacity = "0";
        card.style.transform = "translateY(60px)";
        card.style.transition = "all .8s ease";

        observer.observe(card);

    });

    /* ===============================
       Floating Hearts
    =============================== */

    function createHeart() {

        const heart = document.createElement("div");

        heart.innerHTML = "❤️";

        heart.style.position = "fixed";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.top = "100vh";

        heart.style.fontSize =
            (18 + Math.random() * 20) + "px";

        heart.style.pointerEvents = "none";
        heart.style.zIndex = "999";

        heart.style.transition =
            "transform 7s linear, opacity 7s linear";

        document.body.appendChild(heart);

        requestAnimationFrame(() => {

            heart.style.transform =
                "translateY(-120vh)";

            heart.style.opacity = "0";

        });

        setTimeout(() => {

            heart.remove();

        }, 7000);

    }

    setInterval(createHeart, 700);

    /* ===============================
       Twinkling Stars
    =============================== */

    function createStar() {

        const star = document.createElement("div");

        star.innerHTML = "✨";

        star.style.position = "fixed";

        star.style.left =
            Math.random() * 100 + "vw";

        star.style.top =
            Math.random() * 100 + "vh";

        star.style.fontSize =
            (10 + Math.random() * 15) + "px";

        star.style.opacity = ".8";

        star.style.pointerEvents = "none";

        star.style.zIndex = "1";

        document.body.appendChild(star);

        setTimeout(() => {

            star.remove();

        }, 2000);

    }

    setInterval(createStar, 500);

});