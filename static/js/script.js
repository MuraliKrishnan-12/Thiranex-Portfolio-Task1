document.addEventListener("DOMContentLoaded", function () {

    const form = document.querySelector("form");
    const button = document.querySelector("button");

    if (form && button) {
        form.addEventListener("submit", function () {
            button.textContent = "Sending...";
            button.disabled = true;
        });
    }

});
const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}
