document.addEventListener('DOMContentLoaded', function() {
    const toggleButton = document.getElementById('theme-toggle');
    const body = document.body;

    // Check for saved user preference, if any, on load of the website
    const currentTheme = localStorage.getItem('theme') ? localStorage.getItem('theme') : 'light';
    body.classList.add(currentTheme);

    // Toggle between light and dark themes
    toggleButton.addEventListener('click', function() {
        body.classList.toggle('dark');
        body.classList.toggle('light');

        // Save the user's preference in local storage
        if (body.classList.contains('dark')) {
            localStorage.setItem('theme', 'dark');
        } else {
            localStorage.setItem('theme', 'light');
        }
    });
});