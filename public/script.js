// Add any interactive features here
// Currently, the app works with pure HTML/CSS
// This file can be used for future enhancements

document.addEventListener('DOMContentLoaded', function() {
    // Smooth scroll behavior
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Firebase initialization check
    if (typeof firebase !== 'undefined' && firebase.apps.length > 0) {
        console.log('Firebase is ready');
        // You can add Firebase-related functionality here
        // For example: Analytics, Authentication, Firestore, etc.
    }
});

