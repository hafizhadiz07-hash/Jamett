// ============================================
// CONFETTI ANIMATION
// ============================================
function createConfetti() {
    const container = document.getElementById('confetti-container');
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.backgroundColor = getRandomColor();
        confetti.style.animationDelay = Math.random() * 0.5 + 's';
        confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
        container.appendChild(confetti);
        
        setTimeout(() => confetti.remove(), 5000);
    }
}

function getRandomColor() {
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#ffeaa7', '#dfe6e9', '#fd79a8'];
    return colors[Math.floor(Math.random() * colors.length)];
}

// Trigger confetti on page load
window.addEventListener('load', createConfetti);

// ============================================
// CANDLE BLOW OUT INTERACTION
// ============================================
const flame = document.getElementById('flame');
let candle_blown = false;

document.addEventListener('mousemove', (e) => {
    if (!candle_blown) {
        const flameRect = flame.getBoundingClientRect();
        const distance = Math.hypot(e.clientX - flameRect.left - flameRect.width / 2, 
                                    e.clientY - flameRect.top - flameRect.height / 2);
        
        if (distance < 80) {
            flame.style.opacity = Math.max(0, 1 - distance / 80);
        }
    }
});

// Blow out candle on click
flame.addEventListener('click', () => {
    if (!candle_blown) {
        candle_blown = true;
        flame.style.animation = 'none';
        flame.style.opacity = '0';
        
        // Show hidden surprise
        document.getElementById('personalMessage').style.display = 'none';
        document.getElementById('hiddenSurprise').style.display = 'block';
        
        // Create confetti celebration
        createConfetti();
    }
});

// ============================================
// MUSIC PLAYER
// ============================================
const musicToggle = document.getElementById('musicToggle');
const backgroundMusic = document.getElementById('backgroundMusic');
let isPlaying = false;

musicToggle.addEventListener('click', () => {
    if (isPlaying) {
        backgroundMusic.pause();
        musicToggle.textContent = '🎵 Play Music';
        musicToggle.classList.remove('playing');
        isPlaying = false;
    } else {
        backgroundMusic.play();
        musicToggle.textContent = '⏸️ Pause Music';
        musicToggle.classList.add('playing');
        isPlaying = true;
    }
});

// ============================================
// COUNTDOWN TIMER
// ============================================
function updateCountdown() {
    // Set target time to tomorrow at a specific hour (e.g., 12:00 PM)
    const now = new Date();
    const targetTime = new Date(now);
    targetTime.setDate(targetTime.getDate() + 1);
    targetTime.setHours(12, 0, 0, 0);
    
    function tick() {
        const current = new Date().getTime();
        const target = targetTime.getTime();
        const distance = target - current;
        
        if (distance < 0) {
            document.getElementById('days').textContent = '00';
            document.getElementById('hours').textContent = '00';
            document.getElementById('minutes').textContent = '00';
            document.getElementById('seconds').textContent = '00';
            return;
        }
        
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        document.getElementById('days').textContent = String(days).padStart(2, '0');
        document.getElementById('hours').textContent = String(hours).padStart(2, '0');
        document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
        document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
    }
    
    tick();
    setInterval(tick, 1000);
}

updateCountdown();

// ============================================
// GALLERY UPLOAD
// ============================================
const galleryInput = document.getElementById('galleryInput');
const galleryGrid = document.getElementById('galleryGrid');

galleryInput.addEventListener('change', (e) => {
    const files = e.target.files;
    
    for (let file of files) {
        const reader = new FileReader();
        reader.onload = (event) => {
            const img = document.createElement('img');
            const item = document.createElement('div');
            item.className = 'gallery-item';
            img.src = event.target.result;
            item.appendChild(img);
            galleryGrid.appendChild(item);
        };
        reader.readAsDataURL(file);
    }
});

// ============================================
// VIRTUAL GIFT OPENING
// ============================================
const giftBox = document.getElementById('giftBox');
const giftReveal = document.getElementById('giftReveal');

giftBox.addEventListener('click', () => {
    giftBox.style.display = 'none';
    giftReveal.style.display = 'block';
    createConfetti();
    playFireworks();
});

// ============================================
// GUESTBOOK FUNCTIONALITY
// ============================================
const guestbookText = document.getElementById('guestbookText');
const stickers = document.querySelectorAll('.sticker');
const guestbookSubmit = document.getElementById('guestbookSubmit');
const guestbookEntries = document.getElementById('guestbookEntries');
const guestbookCount = document.getElementById('guestbookCount');

let selectedSticker = '💕';
let entries = JSON.parse(localStorage.getItem('guestbookEntries')) || [];

// Update guestbook count on page load
updateGuestbookCount();

stickers.forEach(sticker => {
    sticker.addEventListener('click', () => {
        // Remove previous selection
        document.querySelectorAll('.sticker').forEach(s => s.classList.remove('selected'));
        // Add selection to clicked sticker
        sticker.classList.add('selected');
        selectedSticker = sticker.dataset.sticker;
    });
});

guestbookSubmit.addEventListener('click', () => {
    const text = guestbookText.value.trim();
    
    if (text === '') {
        alert('Please write a message!');
        return;
    }
    
    if (entries.length >= 10) {
        alert('Guestbook is full!');
        return;
    }
    
    // Add entry
    const entry = {
        text: text,
        sticker: selectedSticker,
        timestamp: new Date().toLocaleString()
    };
    
    entries.unshift(entry);
    localStorage.setItem('guestbookEntries', JSON.stringify(entries));
    
    // Clear input
    guestbookText.value = '';
    guestbookText.focus();
    
    // Update display
    renderGuestbook();
    updateGuestbookCount();
    
    // Check if we've reached 10 entries for fireworks
    if (entries.length === 10) {
        triggerCelebration();
    }
});

function renderGuestbook() {
    guestbookEntries.innerHTML = '';
    entries.forEach(entry => {
        const entryDiv = document.createElement('div');
        entryDiv.className = 'entry';
        entryDiv.innerHTML = `
            <p class="entry-text">${escapeHtml(entry.text)}</p>
            <span class="entry-sticker">${entry.sticker}</span>
            <p style="font-size: 12px; color: #999; margin-top: 5px;">${entry.timestamp}</p>
        `;
        guestbookEntries.appendChild(entryDiv);
    });
}

function updateGuestbookCount() {
    guestbookCount.textContent = entries.length;
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Render existing entries on load
renderGuestbook();

// ============================================
// FIREWORKS ANIMATION
// ============================================
function playFireworks() {
    const container = document.getElementById('fireworks-container');
    const emojis = ['🎉', '✨', '🎊', '🌟', '💫', '⭐'];
    
    for (let i = 0; i < 30; i++) {
        const firework = document.createElement('div');
        firework.className = 'firework';
        firework.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        firework.style.left = Math.random() * 100 + '%';
        firework.style.top = Math.random() * 100 + '%';
        
        const tx = (Math.random() - 0.5) * 300;
        const ty = (Math.random() - 0.5) * 300;
        
        firework.style.setProperty('--tx', tx + 'px');
        firework.style.setProperty('--ty', ty + 'px');
        firework.style.animation = `explode ${1 + Math.random()}s ease-out forwards`;
        
        container.appendChild(firework);
        
        setTimeout(() => firework.remove(), 2000);
    }
}

function triggerCelebration() {
    alert('🎉 All 10 entries completed! Celebrating with fireworks! 🎉');
    playFireworks();
    createConfetti();
}

// ============================================
// INITIAL SETUP
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    // Set first sticker as selected by default
    stickers[0].classList.add('selected');
});

// Optional: Auto-play music on page load (may be blocked by browser)
window.addEventListener('load', () => {
    // Uncomment to auto-play music
    // backgroundMusic.play().catch(() => {
    //     console.log('Auto-play blocked by browser');
    // });
});
