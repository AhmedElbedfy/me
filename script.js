// Navbar for Mobile
document.querySelector('.menu-toggle').addEventListener('click', () => {
    document.querySelector('.nav-links').classList.toggle('active');
    const menuToggle = document.querySelector('.menu-toggle');
    const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', !isExpanded);
});

// Back to top button
const backToTopButton = document.getElementById('back-to-top');
const heroSection = document.querySelector('.hero');
const aboutSection = document.querySelector('#about');
const navBar = document.querySelector('.navbar');
let initialBouncePlayed = false; // Flag for initial bounce

window.addEventListener('scroll', () => {
    if (window.pageYOffset > heroSection.offsetTop) {

        backToTopButton.classList.add('hero-button');

    } else {

        backToTopButton.classList.remove('hero-button');

        // Initial bounce only once
        if (!initialBouncePlayed) {
            backToTopButton.classList.add('initial-bounce');
            initialBouncePlayed = true;
        }
    }
    // Initial bounce only once
    if (!initialBouncePlayed) {
        backToTopButton.classList.add('initial-bounce');
        initialBouncePlayed = true;
    }
});

backToTopButton.addEventListener('click', () => {

    if (window.pageYOffset > heroSection.offsetTop) {

        window.scrollTo({
            top: 0,
            left: 0,
            behavior: 'smooth'
        })

    } else {

        window.scrollTo({
            top: aboutSection.offsetTop - navBar.offsetHeight,
            left: 0,
            behavior: 'smooth'
        })
    }

    //     setTimeout(() => {
    //     backToTopButton.classList.remove('clicked');
    //     window.scrollTo({
    //         top: heroSection.offsetHeight,
    //         left: 0,
    //         behavior: 'smooth'
    //     });

    //     // Reset initial bounce flag when at the top
    //     if (window.pageYOffset <= 100) {
    //         initialBouncePlayed = false;
    //     }

    // }, 300);
});



/* -------------------------------------------------------------------------- */
/*                                Progress Bar                                */
/* -------------------------------------------------------------------------- */
// Simulate progress (replace with actual progress if you can track it)
let progressBar = document.getElementById('progress-bar');
let progress = 0;
setInterval(() => {
    progress++;
    progressBar.style.width = progress + '%';
    if (progress > 100) progress = 0; // Loop the progress bar (for simulation)
}, 100); // Update every 100 milliseconds