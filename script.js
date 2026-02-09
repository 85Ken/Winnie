// Photo gallery management
let uploadedPhotos = JSON.parse(localStorage.getItem('valentinePhotos')) || [];
let isMusicPlaying = JSON.parse(localStorage.getItem('musicPlaying')) !== false; // Default to true

// Initialize gallery on page load
document.addEventListener('DOMContentLoaded', function() {
    displayGallery();
    loadCustomMessages();
    initializeMusic();
});

// Music player functions
function initializeMusic() {
    const audio = document.getElementById('backgroundMusic');
    const toggle = document.querySelector('.music-toggle');
    
    if (isMusicPlaying) {
        audio.play().catch(err => {
            console.log('Autoplay prevented:', err);
            isMusicPlaying = false;
            updateMusicButton();
        });
    }
    updateMusicButton();
}

function toggleMusic() {
    const audio = document.getElementById('backgroundMusic');
    isMusicPlaying = !isMusicPlaying;
    
    if (isMusicPlaying) {
        audio.play();
    } else {
        audio.pause();
    }
    
    localStorage.setItem('musicPlaying', isMusicPlaying);
    updateMusicButton();
}

function updateMusicButton() {
    const toggle = document.querySelector('.music-toggle');
    if (isMusicPlaying) {
        toggle.textContent = '🎵 Music: ON';
        toggle.style.background = 'linear-gradient(135deg, #ff1744, #ff69b4)';
    } else {
        toggle.textContent = '🎵 Music: OFF';
        toggle.style.background = 'linear-gradient(135deg, #999, #ccc)';
    }
}

// Handle photo upload
function handleUpload() {
    const fileInput = document.getElementById('photoInput2');
    const files = fileInput.files;

    if (files.length === 0) {
        alert('Please select at least one photo');
        return;
    }

    for (let i = 0; i < files.length; i++) {
        const reader = new FileReader();
        
        reader.onload = function(event) {
            uploadedPhotos.push({
                id: Date.now() + i,
                src: event.target.result
            });
        };

        reader.readAsDataURL(files[i]);
    }

    // Save to localStorage after a brief delay to ensure all reads are complete
    setTimeout(() => {
        localStorage.setItem('valentinePhotos', JSON.stringify(uploadedPhotos));
        displayGallery();
        fileInput.value = '';
        alert('Photos added successfully! 💕');
    }, 500);
}

// Display gallery photos
function displayGallery() {
    const galleryGrid = document.getElementById('galleryGrid');
    
    // Keep the placeholder if no photos
    if (uploadedPhotos.length === 0) {
        galleryGrid.innerHTML = `
            <div class="photo-placeholder">
                <input type="file" id="photoInput" multiple accept="image/*" style="display:none;">
                <label for="photoInput" class="upload-btn">
                    📸 Click to Add Photos
                </label>
            </div>
        `;
        document.getElementById('photoInput').addEventListener('change', function() {
            document.getElementById('photoInput2').files = this.files;
            handleUpload();
        });
        return;
    }

    // Build gallery with photos
    let html = '';
    uploadedPhotos.forEach(photo => {
        html += `
            <div class="gallery-item">
                <img src="${photo.src}" alt="Valentine photo">
                <button class="remove-photo-btn" onclick="removePhoto(${photo.id})">✕</button>
            </div>
        `;
    });

    // Add a new upload button at the end
    html += `
        <div class="photo-placeholder">
            <input type="file" id="photoInput" multiple accept="image/*" style="display:none;">
            <label for="photoInput" class="upload-btn">
                ➕ Add More Photos
            </label>
        </div>
    `;

    galleryGrid.innerHTML = html;

    // Reattach event listener for the upload button
    const photoInput = document.getElementById('photoInput');
    if (photoInput) {
        photoInput.addEventListener('change', function() {
            document.getElementById('photoInput2').files = this.files;
            handleUpload();
        });
    }
}

// Remove a photo from gallery
function removePhoto(photoId) {
    if (confirm('Are you sure you want to remove this photo? 💔')) {
        uploadedPhotos = uploadedPhotos.filter(photo => photo.id !== photoId);
        localStorage.setItem('valentinePhotos', JSON.stringify(uploadedPhotos));
        displayGallery();
    }
}

// Add custom message
function addCustomMessage() {
    const textarea = document.getElementById('customMessage');
    const messageText = textarea.value.trim();

    if (messageText === '') {
        alert('Please write a message first! 💕');
        return;
    }

    // Get existing messages
    let customMessages = JSON.parse(localStorage.getItem('customMessages')) || [];
    
    customMessages.push({
        id: Date.now(),
        text: messageText,
        date: new Date().toLocaleDateString()
    });

    localStorage.setItem('customMessages', JSON.stringify(customMessages));
    textarea.value = '';
    
    // Add the new message to the display
    const messagesContainer = document.querySelector('.messages-container');
    const newMessageCard = document.createElement('div');
    newMessageCard.className = 'message-card';
    newMessageCard.innerHTML = `
        <p class="message-text">"${messageText}"</p>
        <p class="message-date">💕</p>
        <button onclick="removeCustomMessage(${customMessages[customMessages.length - 1].id})" 
                style="background: #ff1744; color: white; border: none; padding: 5px 10px; 
                        border-radius: 5px; cursor: pointer; margin-top: 10px;">Remove</button>
    `;
    messagesContainer.insertBefore(newMessageCard, messagesContainer.firstChild);
    
    alert('Message added! 💕');
}

// Load custom messages from localStorage
function loadCustomMessages() {
    const customMessages = JSON.parse(localStorage.getItem('customMessages')) || [];
    
    if (customMessages.length > 0) {
        const messagesContainer = document.querySelector('.messages-container');
        
        customMessages.forEach(message => {
            const messageCard = document.createElement('div');
            messageCard.className = 'message-card';
            messageCard.innerHTML = `
                <p class="message-text">"${message.text}"</p>
                <p class="message-date">💕</p>
                <button onclick="removeCustomMessage(${message.id})" 
                        style="background: #ff1744; color: white; border: none; padding: 5px 10px; 
                                border-radius: 5px; cursor: pointer; margin-top: 10px; width: 100%;">Remove</button>
            `;
            messagesContainer.appendChild(messageCard);
        });
    }
}

// Remove custom message
function removeCustomMessage(messageId) {
    let customMessages = JSON.parse(localStorage.getItem('customMessages')) || [];
    customMessages = customMessages.filter(msg => msg.id !== messageId);
    localStorage.setItem('customMessages', JSON.stringify(customMessages));
    location.reload(); // Reload to update display
}

// Handle Valentine response
function respondYes() {
    const responseMsg = document.getElementById('response-message');
    responseMsg.textContent = "🎉 Winnie, you've made me the happiest person! I love you so much! 💕💕💕";
    responseMsg.style.display = 'block';
    
    // Trigger celebration animation
    createConfetti();
    
    // Save response
    localStorage.setItem('valentineResponse', 'yes');
}

function respondNo() {
    const responseMsg = document.getElementById('response-message');
    responseMsg.textContent = "💭 That's okay, Winnie... I'll wait for you. You're worth the wait. 💕";
    responseMsg.style.display = 'block';
    
    // Save response
    localStorage.setItem('valentineResponse', 'no');
}

// Simple confetti animation
function createConfetti() {
    const colors = ['❤️', '💕', '💖', '💗', '💝'];
    
    for (let i = 0; i < 30; i++) {
        const confetti = document.createElement('div');
        confetti.textContent = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.position = 'fixed';
        confetti.style.left = Math.random() * window.innerWidth + 'px';
        confetti.style.top = '-30px';
        confetti.style.fontSize = '2rem';
        confetti.style.opacity = '1';
        confetti.style.zIndex = '9999';
        confetti.style.pointerEvents = 'none';
        
        document.body.appendChild(confetti);
        
        // Animate falling
        let top = -30;
        let left = parseInt(confetti.style.left);
        let speed = Math.random() * 3 + 2;
        
        const animate = setInterval(() => {
            top += speed;
            left += (Math.random() - 0.5) * 2;
            confetti.style.top = top + 'px';
            confetti.style.left = left + 'px';
            confetti.style.opacity = Math.max(0, 1 - (top / window.innerHeight));
            
            if (top > window.innerHeight) {
                clearInterval(animate);
                confetti.remove();
            }
        }, 30);
    }
}

// Smooth scroll function
function smoothScroll(targetId) {
    const element = document.getElementById(targetId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

// Navigation active state on scroll
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let currentSection = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (window.scrollY >= sectionTop - 200) {
            currentSection = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + currentSection) {
            link.classList.add('active');
        }
    });
});

// Load previous response on page load
window.addEventListener('load', () => {
    const previousResponse = localStorage.getItem('valentineResponse');
    if (previousResponse) {
        const responseMsg = document.getElementById('response-message');
        if (previousResponse === 'yes') {
            responseMsg.textContent = "🎉 Winnie, you've made me the happiest person! I love you so much! 💕💕💕";
        } else {
            responseMsg.textContent = "💭 That's okay, Winnie... I'll wait for you. You're worth the wait. 💕";
        }
        responseMsg.style.display = 'block';
    }
});
