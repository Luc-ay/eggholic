document.addEventListener('DOMContentLoaded', () => {
    
    // Sticky Navbar Logic
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Location Tabs Logic
    const locTabs = document.querySelectorAll('.loc-tab');
    const locContents = document.querySelectorAll('.location-content');

    locTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active from all tabs and contents
            locTabs.forEach(t => t.classList.remove('active'));
            locContents.forEach(c => c.classList.remove('active'));

            // Add active to clicked tab
            tab.classList.add('active');

            // Show corresponding content
            const region = tab.getAttribute('data-region');
            document.getElementById(region).classList.add('active');
        });
    });
});
