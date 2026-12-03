
// Wait until the page is loaded
document.addEventListener("DOMContentLoaded", function () {

    // Smooth scrolling for navigation links
    const links = document.querySelectorAll('nav a');

    links.forEach(function (link) {
        link.addEventListener('click', function (event) {

            const target = document.querySelector(
                link.getAttribute('href')
            );

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Reveal sections when scrolling
    const sections = document.querySelectorAll('.section');

    const observer = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }

        });

    }, {
        threshold: 0.15
    });

    sections.forEach(function (section) {
        observer.observe(section);
    });

    // Welcome message
    console.log("Welcome to Rajalakshmi's Portfolio!");

});

