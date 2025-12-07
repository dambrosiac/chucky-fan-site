// Interactions
const images = document.querySelectorAll('.gallery-item img');

images.forEach(img => {
    img.addEventListener('mouseover', () => {
        // Random shake or glitch effect could be added via CSS classes
        img.style.transform = `scale(1.05) rotate(${Math.random() * 4 - 2}deg)`;
    });

    img.addEventListener('mouseout', () => {
        img.style.transform = 'scale(1) rotate(0deg)';
    });
});
