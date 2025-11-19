/**
 * Part 3: Enhancing Functionality - Contact Page
 * Includes: Navbar Toggle, Dynamic Content (Date/Time), Interactive Maps (2.1), 
 * Client-Side Validation (4.1), and AJAX Submission (4.1).
 */

// --- 1. Navbar Toggle ---
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// --- 2. Dynamic Date and Time (2.2) ---
function updateDateTime() {
    const now = new Date();
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true 
    };
    document.getElementById('datetime').textContent = now.toLocaleTimeString('en-US', options);
}

updateDateTime();
setInterval(updateDateTime, 1000);


// --- 3. Interactive Map (2.1: Google Maps API) ---

// Replace 'YOUR_API_KEY' with your actual Google Maps API key
const GOOGLE_MAPS_API_KEY = 'YOUR_API_KEY_HERE'; 
const GAZA_KITCHEN_LOCATION = { lat: -26.301560, lng: 27.876720 }; // Approximate coordinates for Devland, Soweto

// Initialize the map (Global function required by Google Maps API script)
window.initMap = function() {
    // Create the map
    const map = new google.maps.Map(document.getElementById("map"), {
        zoom: 15,
        center: GAZA_KITCHEN_LOCATION,
        mapTypeId: google.maps.MapTypeId.ROADMAP
    });

    // Add a marker for Gaza Kitchen (Location-based feature)
    new google.maps.Marker({
        position: GAZA_KITCHEN_LOCATION,
        map: map,
        title: "Gaza Kitchen: Home Away From Home"
    });
}

// Function to load the Google Maps API script
function loadGoogleMapsScript() {
    // Check if the script is already loaded
    if (document.getElementById('google-maps-script')) {
        return;
    }
    
    const script = document.createElement('script');
    script.id = 'google-maps-script';
    script.src = `https://maps.googleapis.com/maps/api/js?key=${GOOGLE_MAPS_API_KEY}&callback=initMap`;
    script.async = true;
    document.head.appendChild(script);
}

// Load the map script when the page loads
window.onload = loadGoogleMapsScript;


// --- 4. Form Validation and AJAX Submission (4.1) ---
const form = document.getElementById('contactForm');
const submissionMessage = document.getElementById('form-submission-message');

// Helper function to show/hide error messages
function displayError(field, message) {
    const errorElement = document.getElementById(`${field}-error`);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = message ? 'block' : 'none';
    }
}

// Client-Side Validation Logic (4.1)
function validateForm() {
    let isValid = true;
    submissionMessage.style.display = 'none';

    const name = form.contactName.value.trim();
    const email = form.contactEmail.value.trim();
    const messageType = form.messageType.value;
    const fullMessage = form.fullMessage.value.trim();

    // Name Validation
    if (name.length < 3) {
        displayError('contactName', 'Name must be at least 3 characters long.');
        isValid = false;
    } else {
        displayError('contactName', '');
    }

    // Email Validation
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        displayError('contactEmail', 'Please enter a valid email address.');
        isValid = false;
    } else {
        displayError('contactEmail', '');
    }
    
    // Select Validation
    if (messageType === "") {
        displayError('messageType', 'Please select a message type.');
        isValid = false;
    } else {
        displayError('messageType', '');
    }

    // Message Validation (min length)
    if (fullMessage.length < 20) {
        displayError('fullMessage', 'Message must be at least 20 characters long.');
        isValid = false;
    } else {
        displayError('fullMessage', '');
    }

    return isValid;
}

// Event Listener for AJAX Form Submission
form.addEventListener('submit', function(e) {
    e.preventDefault(); 

    if (validateForm()) {
        // Validation Passed! Proceed with AJAX (Simulated)

        // Gather data (Optional, for logging)
        const formData = {
            name: form.contactName.value.trim(),
            email: form.contactEmail.value.trim(),
            type: form.messageType.value,
            message: form.fullMessage.value.trim()
        };

        // --- AJAX Form Submission (Simulated as no backend endpoint exists) ---
        setTimeout(() => {
            const success = true; 

            if (success) {
                submissionMessage.textContent = '✅ Success! Your message has been sent to the organization.';
                submissionMessage.className = 'submission-message success';
                form.reset(); 
            } else {
                // Error Handling (4.1)
                submissionMessage.textContent = '❌ Submission failed. Please try again later.';
                submissionMessage.className = 'submission-message error';
            }
            submissionMessage.style.display = 'block';
        }, 1500); 
    } else {
        // Error Handling (4.1) - Validation failed
        submissionMessage.textContent = '❌ Please correct the errors above before submitting.';
        submissionMessage.className = 'submission-message error';
        submissionMessage.style.display = 'block';
    }
});