/* ==========================================
   gallery.js
   PHOTO GALLERY + LIGHTBOX + MOBILE SWIPE
========================================== */

const galleryImages =
    document.querySelectorAll(".gallery img");

const lightbox =
    document.getElementById("lightbox");

const lightboxImage =
    document.getElementById("lightboxImage");

let currentIndex = 0;


/* ==========================================
   OPEN IMAGE
========================================== */

function openImage(image) {

    currentIndex =
        Array.from(galleryImages).indexOf(image);

    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;

    lightbox.style.display = "flex";

    /* Prevent background page scrolling
       only while lightbox is open */
    document.body.style.overflow = "hidden";
}


/* ==========================================
   CLOSE IMAGE
========================================== */

function closeImage() {

    lightbox.style.display = "none";

    /* Restore normal page scrolling */
    document.body.style.overflow = "";
}


/* ==========================================
   SHOW IMAGE
========================================== */

function showImage(index) {

    if (galleryImages.length === 0) {
        return;
    }

    currentIndex = index;

    lightboxImage.src =
        galleryImages[currentIndex].src;

    lightboxImage.alt =
        galleryImages[currentIndex].alt;
}


/* ==========================================
   NEXT IMAGE
========================================== */

function nextImage() {

    currentIndex++;

    if (currentIndex >= galleryImages.length) {

        currentIndex = 0;
    }

    showImage(currentIndex);
}


/* ==========================================
   PREVIOUS IMAGE
========================================== */

function previousImage() {

    currentIndex--;

    if (currentIndex < 0) {

        currentIndex =
            galleryImages.length - 1;
    }

    showImage(currentIndex);
}


/* ==========================================
   KEYBOARD SUPPORT
========================================== */

document.addEventListener("keydown", function (e) {

    if (lightbox.style.display !== "flex") {
        return;
    }


    if (e.key === "Escape") {

        closeImage();
    }


    if (e.key === "ArrowRight") {

        nextImage();
    }


    if (e.key === "ArrowLeft") {

        previousImage();
    }
});


/* ==========================================
   CLOSE WHEN CLICKING DARK BACKGROUND
========================================== */

lightbox.addEventListener("click", function (e) {

    if (e.target === lightbox) {

        closeImage();
    }
});


/* ==========================================
   MOBILE SWIPE
========================================== */

let touchStartX = 0;
let touchStartY = 0;

let touchEndX = 0;
let touchEndY = 0;


lightbox.addEventListener("touchstart", function (e) {

    touchStartX =
        e.changedTouches[0].screenX;

    touchStartY =
        e.changedTouches[0].screenY;

}, { passive: true });


lightbox.addEventListener("touchend", function (e) {

    touchEndX =
        e.changedTouches[0].screenX;

    touchEndY =
        e.changedTouches[0].screenY;


    const differenceX =
        touchEndX - touchStartX;

    const differenceY =
        touchEndY - touchStartY;


    /* Only treat it as swipe when
       horizontal movement is larger */

    if (Math.abs(differenceX) >
        Math.abs(differenceY)) {


        if (differenceX > 70) {

            previousImage();
        }


        if (differenceX < -70) {

            nextImage();
        }
    }

}, { passive: true });


/* ==========================================
   PREVENT IMAGE DRAGGING
========================================== */

galleryImages.forEach(function (image) {

    image.addEventListener(
        "dragstart",
        function (e) {
            e.preventDefault();
        }
    );

});