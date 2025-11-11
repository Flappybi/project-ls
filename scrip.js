// Simple fade-in animation on page load
document.addEventListener('DOMContentLoaded', function() {
    const container = document.querySelector('.intro-container');
    container.style.opacity = '1'; // Ensure it fades in
});

// Optional: Add a click event to the button (e.g., scroll to next section or redirect)
document.querySelector('.cta-button').addEventListener('click', function() {
    alert('Redirecting to the full Crypto Gallery...'); // Placeholder action
    // You can replace this with window.location.href = 'gallery.html'; or similar
});