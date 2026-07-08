const galleryImages = document.querySelectorAll(".gallery img");
const lightbox = document.querySelector(".lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeBtn = document.querySelector(".close");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");
const filterBtns = document.querySelectorAll(".filter-btn");
const imageBoxes = document.querySelectorAll(".image");
const counter = document.querySelector(".counter");
const downloadBtn = document.getElementById("downloadBtn");

let currentIndex = 0;

// Open Lightbox
galleryImages.forEach((img, index) => {
    img.addEventListener("click", () => {
        currentIndex = index;
        showImage();
        lightbox.classList.add("active");
    });
});

// Show Image
function showImage() {
    lightboxImg.src = galleryImages[currentIndex].src;
    counter.textContent = `${currentIndex + 1} / ${galleryImages.length}`;
    downloadBtn.href = galleryImages[currentIndex].src;
}

// Next
nextBtn.addEventListener("click", () => {
    currentIndex++;

    if (currentIndex >= galleryImages.length) {
        currentIndex = 0;
    }

    showImage();
});

// Previous
prevBtn.addEventListener("click", () => {
    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = galleryImages.length - 1;
    }

    showImage();
});

// Close Button
closeBtn.addEventListener("click", () => {
    lightbox.classList.remove("active");
});

// Click Outside
lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
        lightbox.classList.remove("active");
    }
});

// Filter Images
filterBtns.forEach((button) => {

    button.addEventListener("click", () => {

        filterBtns.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        const filter = button.dataset.filter;

        imageBoxes.forEach(box => {

            if (filter === "all") {
                box.style.display = "block";
            } else if (box.classList.contains(filter)) {
                box.style.display = "block";
            } else {
                box.style.display = "none";
            }

        });

    });

});

// Keyboard Support
document.addEventListener("keydown", (e) => {

    if (!lightbox.classList.contains("active")) return;

    if (e.key === "ArrowRight") {
        nextBtn.click();
    }

    if (e.key === "ArrowLeft") {
        prevBtn.click();
    }

    if (e.key === "Escape") {
        lightbox.classList.remove("active");
    }

});