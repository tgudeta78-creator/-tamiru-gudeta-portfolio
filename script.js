// Welcome message in browser console
console.log("Welcome to Tamiru Gudeta's Portfolio!");

// Smooth scrolling for navigation
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', function() {
        console.log("Navigation: " + this.textContent);
    });
});
