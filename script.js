document.addEventListener('DOMContentLoaded', () => {
    // Contact Form Logic
    const form = document.getElementById('portfolioContactForm');
    const statusDiv = document.getElementById('formStatus');
    const submitBtn = document.getElementById('submitBtn');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('contactName').value;
        const email = document.getElementById('contactEmail').value;
        const message = document.getElementById('contactMessage').value;

        if (name && email && message) {
            // Simulate button loading state
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = 'Sending...';
            submitBtn.disabled = true;

            // Simulate network request
            setTimeout(() => {
                statusDiv.textContent = `Thanks for reaching out, ${name}! Your message was successfully sent.`;
                statusDiv.style.color = '#10b981'; // Success green
                form.reset();
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;

                // Clear status after 5 seconds
                setTimeout(() => {
                    statusDiv.textContent = '';
                }, 5000);
            }, 1000);
        } else {
            statusDiv.textContent = 'Please complete all fields before submitting.';
            statusDiv.style.color = '#ef4444'; // Error red
        }
    });

    // Smooth scroll for nav links (handled natively by CSS scroll-behavior, but can add offset if needed)
});
