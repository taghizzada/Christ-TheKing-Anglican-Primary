const mobileMenuButton = document.getElementById("mobile-menu-button");
const mobileMenu = document.getElementById("mobile-menu");

/**
 * Toggles the visibility of the mobile navigation menu.
 */
function toggleMobileMenu() {
    mobileMenu.classList.toggle("hidden");
}

// Event listener to open/close the menu when the hamburger icon is clicked
mobileMenuButton.addEventListener("click", toggleMobileMenu);

// Simple scroll spy: highlights the current section link in the desktop navigation
window.addEventListener("scroll", () => {
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll("header nav a");

    let current = "";
    sections.forEach((section) => {
        // Determine if the current scroll position is within this section
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        // Check if the scroll position is past the top third of the section
        if (window.scrollY >= sectionTop - sectionHeight / 3) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach((link) => {
        // Reset classes for all links
        link.classList.remove("text-secondary-gold", "font-extrabold");
        
        // Apply active classes to current section link
        if (link.getAttribute("href") === `#${current}`) {
            // Only apply this highlighting logic to the desktop nav
            if (!link.closest("#mobile-menu")) {
                link.classList.add("text-secondary-gold", "font-extrabold");
            }
        }
    });
});