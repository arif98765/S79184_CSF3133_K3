document.addEventListener("DOMContentLoaded", function () {

    // 1. Automatic Slideshow
    let slideIndex = 0;

    function showSlides() {
        let slides = document.getElementsByClassName("slide");

        for (let i = 0; i < slides.length; i++) {
            slides[i].style.display = "none";
        }

        slideIndex++;
        if (slideIndex > slides.length) {
            slideIndex = 1;
        }

        slides[slideIndex - 1].style.display = "block";
        setTimeout(showSlides, 3000); // Change image every 3 seconds
    }

    showSlides();

    // 2. Progress Bar
    const progressBar = document.getElementById("progress-bar");
    const increaseButton = document.getElementById("increase-progress");
    let progress = 0;

    increaseButton.addEventListener("click", function () {
        if (progress < 100) {
            progress += 10;
            progressBar.style.width = progress + "%";
        } else {
            alert("Progress is complete!");
        }
    });

    // 3. Collapsible Section
    const collapsibleButton = document.querySelector(".collapsible");
    const collapsibleContent = document.querySelector(".collapsible-content");

    collapsibleButton.addEventListener("click", function () {
        if (collapsibleContent.style.display === "block") {
            collapsibleContent.style.display = "none";
        } else {
            collapsibleContent.style.display = "block";
        }
    });

});