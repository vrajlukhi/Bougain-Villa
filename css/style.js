const menuButton = document.getElementById('menu-button');
const mobileMenu = document.getElementById('mobile-menu');
const hamburgerIcon = document.getElementById('hamburger-icon');
const closeIcon = document.getElementById('close-icon');
const dropdownButton = document.querySelector('#mobile-menu .relative > button');
const dropdownMenu = document.querySelector('#mobile-menu .relative > div');

// Toggle menu visibility and icons
menuButton.addEventListener('click', () => {
    const isMenuOpen = !mobileMenu.classList.contains('hidden');
    
    if (isMenuOpen) {
        // Hide the menu
        mobileMenu.classList.add('hidden');
        menuButton.setAttribute('aria-expanded', 'false');
        
        // Toggle icons
        closeIcon.classList.add('hidden');
        hamburgerIcon.classList.remove('hidden');
    } else {
        // Show the menu
        mobileMenu.classList.remove('hidden');
        menuButton.setAttribute('aria-expanded', 'true');
        
        // Toggle icons
        closeIcon.classList.remove('hidden');
        hamburgerIcon.classList.add('hidden');
    }
});

// Toggle dropdown visibility
dropdownButton.addEventListener('click', () => {
    dropdownMenu.classList.toggle('hidden');
});


document.addEventListener("DOMContentLoaded", () => {
    // Initialize Swiper instance
    const swiper = new Swiper('.mySwiper', {
        slidesPerView: 2.5,
        spaceBetween: 16,
    });

    // Connect buttons to Swiper navigation
    document.getElementById("prevButton").addEventListener("click", () => {
        swiper.slidePrev(); // Move to the previous slide
    });

    document.getElementById("nextButton").addEventListener("click", () => {
        swiper.slideNext(); // Move to the next slide
    });
});