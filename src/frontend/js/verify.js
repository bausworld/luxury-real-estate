document.addEventListener('DOMContentLoaded', function() {
    const verifyForm = document.getElementById('verify-form');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');
    const submitButton = document.getElementById('submit-button');
    const messageBox = document.getElementById('message-box');

    verifyForm.addEventListener('submit', function(event) {
        event.preventDefault();
        const email = emailInput.value;
        const phone = phoneInput.value;

        if (validateEmail(email) && validatePhone(phone)) {
            submitVerification(email, phone);
        } else {
            displayMessage('Please enter a valid email and phone number.', 'error');
        }
    });

    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(String(email).toLowerCase());
    }

    function validatePhone(phone) {
        const re = /^\d{10}$/; // Simple validation for 10-digit phone numbers
        return re.test(String(phone));
    }

    function submitVerification(email, phone) {
        fetch('/api/verify', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, phone }),
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                displayMessage('Verification email sent! Please check your inbox.', 'success');
            } else {
                displayMessage('Error: ' + data.message, 'error');
            }
        })
        .catch((error) => {
            displayMessage('An error occurred: ' + error.message, 'error');
        });
    }

    function displayMessage(message, type) {
        messageBox.textContent = message;
        messageBox.className = type === 'success' ? 'success-message' : 'error-message';
    }
});