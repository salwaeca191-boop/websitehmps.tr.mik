
// Mengambil tombol menu
const menuToggle = document.getElementById("menu-toggle");

// Mengambil navigasi
const navbar = document.getElementById("navbar");

// Membuka dan menutup menu
menuToggle.addEventListener("click", function () {

    navbar.classList.toggle("active");

    const menuTerbuka =
        navbar.classList.contains("active");

    menuToggle.setAttribute(
        "aria-expanded",
        menuTerbuka
    );

    menuToggle.setAttribute(
        "aria-label",
        menuTerbuka ? "Tutup menu" : "Buka menu"
    );

});

// Menutup menu setelah dipilih
const menuLinks = document.querySelectorAll(".navbar a");

menuLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        navbar.classList.remove("active");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

    });

});
s