// Select the burger icon element
const burger = document.querySelector('.burger');

// Select the navigation menu element
const nav = document.querySelector('.nav-links');

// Add a click event listener to the burger icon
burger.addEventListener('click', () => {
    // Toggle the 'active' class on the navigation menu
    // This will show or hide the menu depending on its current state
    nav.classList.toggle('active');
});
