/* ==========================================
   videos.js
========================================== */

const videos = document.querySelectorAll("video");

/* ==========================================
   Play Only One Video
========================================== */

videos.forEach(video => {

    video.addEventListener("play", () => {

        videos.forEach(otherVideo => {

            if (otherVideo !== video) {

                otherVideo.pause();
                otherVideo.currentTime = 0;

            }

        });

    });

});

/* ==========================================
   Double Click Full Screen
========================================== */

videos.forEach(video => {

    video.addEventListener("dblclick", () => {

        if (video.requestFullscreen) {

            video.requestFullscreen();

        } else if (video.webkitRequestFullscreen) {

            video.webkitRequestFullscreen();

        } else if (video.msRequestFullscreen) {

            video.msRequestFullscreen();

        }

    });

});

/* ==========================================
   Space = Play / Pause
========================================== */

document.addEventListener("keydown", (event) => {

    if (event.code !== "Space") return;

    const activeVideo = [...videos].find(video => !video.paused);

    if (!activeVideo) return;

    event.preventDefault();

    if (activeVideo.paused) {

        activeVideo.play();

    } else {

        activeVideo.pause();

    }

});

/* ==========================================
   ESC = Exit Full Screen
========================================== */

document.addEventListener("keydown", (event) => {

    if (event.key !== "Escape") return;

    if (document.fullscreenElement) {

        document.exitFullscreen();

    }

});

/* ==========================================
   Auto Pause When Tab Changes
========================================== */

document.addEventListener("visibilitychange", () => {

    if (document.hidden) {

        videos.forEach(video => {

            video.pause();

        });

    }

});

/* ==========================================
   Video Loaded Animation
========================================== */

videos.forEach(video => {

    video.addEventListener("loadeddata", () => {

        video.style.opacity = "1";

    });

});