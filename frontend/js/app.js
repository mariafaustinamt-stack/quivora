// Select the navigation elements

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");


//Mobile navigation functionality

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    const isExpanded = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isExpanded);

});


// Close the mobile menu after clicking a navigation link

const navigationLinks = navLinks.querySelectorAll("a");

navigationLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// Automatically display the current year

const currentYear = document.getElementById("current-year");

currentYear.textContent = new Date().getFullYear();