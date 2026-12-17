

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeBtn.textContent = "☀️";
    } else {
        themeBtn.textContent = "🌙";
    }

});



const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {

    navLinks.classList.toggle("show");

    menuBtn.textContent =
        navLinks.classList.contains("show") ? "✖" : "☰";

});



document.querySelectorAll("#navLinks a").forEach(function(link) {

    link.addEventListener("click", function() {
        navLinks.classList.remove("show");
        menuBtn.textContent = "☰";
    });

});

// Automatically update copyright year

document.querySelector("footer p").innerHTML =
    `© ${new Date().getFullYear()} Arunkumar E | All Rights Reserved`;
    const profileUpload = document.getElementById("profileUpload");
const profilePreview = document.getElementById("profilePreview");
const placeholder = document.getElementById("placeholder");

profileUpload.addEventListener("change", function () {

    const file = this.files[0];

    if (file) {
        const reader = new FileReader();

        reader.onload = function (e) {
            profilePreview.src = e.target.result;
            profilePreview.style.display = "block";
            placeholder.style.display = "none";
        };

        reader.readAsDataURL(file);
    }
});