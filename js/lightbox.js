const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const lightboxClose = document.getElementById("lightbox-close");
const lightboxPrev = document.getElementById("lightbox-prev");
const lightboxNext = document.getElementById("lightbox-next");
const lightboxCounter = document.getElementById("lightbox-counter");

const galleryPhotos = document.querySelectorAll(".album-photo");

let currentIndex = 0;

function updateLightbox() {

    lightboxImage.src = galleryPhotos[currentIndex].src;

    lightboxImage.alt = galleryPhotos[currentIndex].alt;

    lightboxCounter.textContent =
        `${currentIndex + 1} / ${galleryPhotos.length}`;

}

function openLightbox(index) {

    currentIndex = index;

    updateLightbox();

    lightbox.hidden = false;

    document.body.classList.add("lightbox-open");

}

function closeLightbox() {

    lightbox.hidden = true;

    document.body.classList.remove("lightbox-open");

}

galleryPhotos.forEach((photo, index) => {

    photo.addEventListener("click", () => {

        openLightbox(index);

    });

});

lightboxClose.addEventListener("click", closeLightbox);

function nextPhoto() {

    currentIndex++;

    if (currentIndex >= galleryPhotos.length) {
        currentIndex = 0;
    }

    updateLightbox();

}

function previousPhoto() {

    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = galleryPhotos.length - 1;
    }

    updateLightbox();

}

lightboxNext.addEventListener("click", nextPhoto);

lightboxPrev.addEventListener("click", previousPhoto);

document.addEventListener("keydown", event => {

    if (lightbox.hidden) {
        return;
    }

    if (event.key === "ArrowRight") {
        nextPhoto();
    }

    if (event.key === "ArrowLeft") {
        previousPhoto();
    }

    if (event.key === "Escape") {
        closeLightbox();
    }

});

lightbox.addEventListener("click", event => {

    if (event.target === lightbox) {
        closeLightbox();
    }

});