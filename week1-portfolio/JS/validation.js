document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();

    if (!this.checkValidity()) {
        this.reportValidity();
        return;
    }

    document.getElementById("successMessage").style.display = "block";
    this.reset();

    setTimeout(() => {
        document.getElementById("successMessage").style.display = "none";
    }, 4000);
});








