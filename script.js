// script.js
function scrollToContact() {
    // Smoothly scroll to a contact section (if you add one)
    document.getElementById('services').scrollIntoView({ behavior: 'smooth' });
}

// Simple alert for emergency hours
window.onload = () => {
    const hour = new Date().getHours();
    if (hour > 20 || hour < 6) {
        console.log("Night mode: Displaying emergency surcharge notice.");
    }
};