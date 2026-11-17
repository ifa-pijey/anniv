// Create floating hearts
function createHearts() {
    const heartsContainer = document.getElementById('hearts');
    const heartSymbols = ['❤️', '💕', '💖', '💗', '💝'];
    
    for (let i = 0; i < 15; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDelay = Math.random() * 6 + 's';
        heart.style.animationDuration = (Math.random() * 3 + 4) + 's';
        heartsContainer.appendChild(heart);
    }
}

// Create sparkles
function createSparkles() {
    const modal = document.querySelector('.modal-content');
    for (let i = 0; i < 20; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.textContent = '✨';
        sparkle.style.left = Math.random() * 100 + '%';
        sparkle.style.top = Math.random() * 100 + '%';
        sparkle.style.animationDelay = Math.random() * 2 + 's';
        modal.appendChild(sparkle);
    }
}

function openModal() {
    document.getElementById('anniversaryModal').style.display = 'block';
    createSparkles();
    // Play celebration sound effect (if you want to add audio)
}

function closeModal() {
    document.getElementById('anniversaryModal').style.display = 'none';
    // Remove sparkles
    const sparkles = document.querySelectorAll('.sparkle');
    sparkles.forEach(sparkle => sparkle.remove());
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('anniversaryModal');
    if (event.target == modal) {
        closeModal();
    }
}

// Initialize hearts when page loads
window.onload = function() {
    createHearts();
}

// Add keyboard support
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeModal();
    }
});