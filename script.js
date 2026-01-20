document.getElementById('contactForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const submitBtn = document.getElementById('submitBtn');
    const statusMessage = document.getElementById('statusMessage');

    // Get form data
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        message: document.getElementById('message').value
    };

    // Disable button and show loading state
    submitBtn.disabled = true;
    submitBtn.textContent = 'Saving...';

    try {
        const response = await fetch('/submit', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });

        const result = await response.json();

        if (result.success) {
            statusMessage.textContent = result.message;
            statusMessage.className = 'status-message success';
            document.getElementById('contactForm').reset();
        } else {
            statusMessage.textContent = result.message || 'Something went wrong.';
            statusMessage.className = 'status-message error';
        }
    } catch (error) {
        console.error('Error:', error);
        statusMessage.textContent = 'Could not connect to the server. Is it running?';
        statusMessage.className = 'status-message error';
    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send Message';
    }
});
