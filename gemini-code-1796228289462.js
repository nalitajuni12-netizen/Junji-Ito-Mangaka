document.addEventListener('DOMContentLoaded', () => {
    // 1. Subtle Glitch Effect on Main Hero Title
    const heroTitle = document.querySelector('.giant-title');
    if (heroTitle) {
        setInterval(() => {
            if (Math.random() > 0.78) {
                const offsetX = (Math.random() - 0.5) * 10;
                const offsetY = (Math.random() - 0.5) * 6;
                heroTitle.style.transform = `translate(${offsetX}px, ${offsetY}px) skewX(${offsetX}deg)`;
                
                setTimeout(() => {
                    heroTitle.style.transform = 'translate(0, 0) skewX(0deg)';
                }, 90);
            }
        }, 1800);
    }

    // 2. Interactive Form Submission Feedback
    const form = document.getElementById('horror-form');
    const statusText = document.getElementById('form-status');

    if (form && statusText) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const nameInput = document.getElementById('name').value.trim();
            
            statusText.textContent = `[TRANSMISSION RECEIVED] YOUR MESSAGE HAS BEEN ABSORBED INTO THE SPIRAL, ${nameInput.toUpperCase()}.`;
            form.reset();
        });
    }
});