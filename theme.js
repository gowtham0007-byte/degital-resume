// Retrieve the stored theme from local storage
let theme = localStorage.getItem('theme');

// Function to set the theme on the document and save it to local storage
function setTheme(mode) {
    // Set the 'data-theme' attribute on the root HTML element
    document.documentElement.setAttribute('data-theme', mode);
    // Store the chosen theme in local storage for persistence
    localStorage.setItem('theme', mode);
}

// Check if a theme is already stored in local storage
// If not, default to the 'light' theme
if (theme == null) {
    setTheme('light');
} else {
    // If a theme is stored, apply it on page load
    setTheme(theme);
}

// Get all elements with the class 'theme' (these are your theme switcher buttons)
let themeDots = document.getElementsByClassName('theme');

// Loop through each theme button and add an event listener
for (var i = 0; themeDots.length > i; i++) {
    themeDots[i].addEventListener('click', function() {
        // Determine the theme mode based on the clicked button's class
        if (this.classList.contains('theme-dark')) {
            setTheme('dark'); // If 'theme-dark' button is clicked, set to dark theme
        } else if (this.classList.contains('theme-light')) {
            setTheme('light'); // If 'theme-light' button is clicked, set to light theme
        }
    });
}