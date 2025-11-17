let selectedImage = null; 
let selectedItem = null; 

const defaultSettings = new Map();

window.addEventListener('load', function() {
    initializeGallery();
});

function initializeGallery() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
        const image = item.querySelector('.gallery-image');
        
        saveDefaultSettings(image);
        
        item.addEventListener('click', function(e) {
            if (e.target.tagName === 'BUTTON') return;
            selectImage(item, image);
        });
        
        const btnUp = item.querySelector('.btn-up');
        const btnDown = item.querySelector('.btn-down');
        
        btnUp.addEventListener('click', function(e) {
            e.stopPropagation();
            moveImageUp(item);
        });
        
        btnDown.addEventListener('click', function(e) {
            e.stopPropagation();
            moveImageDown(item);
        });
    });
    
    setupEditorControls();
    
    updateMoveButtons();
}

function saveDefaultSettings(image) {
    const id = image.closest('.gallery-item').dataset.id;
    defaultSettings.set(id, {
        width: image.offsetWidth,
        height: image.offsetHeight,
        border: 0,
        alt: image.alt
    });
}

function selectImage(item, image) {
    if (selectedItem) {
        selectedItem.classList.remove('selected');
    }
    
    item.classList.add('selected');
    selectedItem = item;
    selectedImage = image;
    
    showEditor(image);
}

function showEditor(image) {
    const infoText = document.querySelector('.info-text');
    const editorForm = document.getElementById('editorForm');
    
    infoText.style.display = 'none';
    editorForm.style.display = 'flex';
    
    document.getElementById('imageWidth').value = image.offsetWidth;
    document.getElementById('imageHeight').value = image.offsetHeight;
    document.getElementById('borderWidth').value = parseInt(image.style.borderWidth) || 0;
    document.getElementById('altText').value = image.alt;
}

function setupEditorControls() {
    document.getElementById('imageWidth').addEventListener('input', function() {
        if (selectedImage) {
            selectedImage.style.width = this.value + 'px';
        }
    });
    
    document.getElementById('imageHeight').addEventListener('input', function() {
        if (selectedImage) {
            selectedImage.style.height = this.value + 'px';
        }
    });
    
    document.getElementById('borderWidth').addEventListener('input', function() {
        if (selectedImage) {
            const borderWidth = this.value + 'px';
            selectedImage.style.border = borderWidth + ' solid #667eea';
        }
    });
    
    document.getElementById('altText').addEventListener('input', function() {
        if (selectedImage) {
            selectedImage.alt = this.value;
        }
    });
    
    document.getElementById('resetBtn').addEventListener('click', resetImageSettings);
}

function moveImageUp(item) {
    const gallery = document.getElementById('gallery');
    const previousItem = item.previousElementSibling;

    if (previousItem) {
        gallery.insertBefore(item, previousItem);
        
        updateMoveButtons();
    }
}

function moveImageDown(item) {
    const gallery = document.getElementById('gallery');
    const nextItem = item.nextElementSibling;
    
    if (nextItem) {
        gallery.insertBefore(nextItem, item);
        
        updateMoveButtons();
    }
}

function updateMoveButtons() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach((item, index) => {
        const btnUp = item.querySelector('.btn-up');
        const btnDown = item.querySelector('.btn-down');
        
        btnUp.disabled = (index === 0);
        
        btnDown.disabled = (index === galleryItems.length - 1);
    });
}

function resetImageSettings() {
    if (!selectedImage || !selectedItem) return;
    
    const id = selectedItem.dataset.id;
    const defaults = defaultSettings.get(id);
    
    if (defaults) {
        selectedImage.style.width = defaults.width + 'px';
        selectedImage.style.height = defaults.height + 'px';
        selectedImage.style.border = '0px';
        selectedImage.alt = defaults.alt;
        
        document.getElementById('imageWidth').value = defaults.width;
        document.getElementById('imageHeight').value = defaults.height;
        document.getElementById('borderWidth').value = 0;
        document.getElementById('altText').value = defaults.alt;
        
        showNotification('Налаштування скинуто!');
    }
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #11998e, #38ef7d);
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        z-index: 1000;
        font-weight: 600;
        animation: slideIn 0.3s ease;
    `;
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideIn 0.3s ease reverse';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}