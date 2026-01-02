// ===================================
// UTILIDADES GENERALES
// ===================================

// Formateador de números con separador de miles
const formatNumber = (num) => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
};

// Obtener hora actual en formato HH:MM
const getCurrentTime = () => {
    const now = new Date();
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes}`;
};

// ===================================
// CHAT FUNCTIONALITY
// ===================================

class ChatManager {
    constructor() {
        this.chatMessages = document.getElementById('chatMessages');
        this.chatInput = document.getElementById('chatInput');
        this.chatSendBtn = document.getElementById('chatSendBtn');
        this.charCount = document.getElementById('charCount');
        this.chatClose = document.querySelector('.chat-close');
        
        this.init();
    }
    
    init() {
        if (!this.chatInput || !this.chatSendBtn) return;
        
        // Event listeners
        this.chatInput.addEventListener('input', () => this.updateCharCount());
        this.chatInput.addEventListener('keydown', (e) => this.handleKeyPress(e));
        this.chatSendBtn.addEventListener('click', () => this.sendMessage());
        
        if (this.chatClose) {
            this.chatClose.addEventListener('click', () => this.toggleChat());
        }
        
        // Auto-scroll al final del chat
        this.scrollToBottom();
        
        // Simular mensajes nuevos (eliminar en producción)
        // this.simulateIncomingMessages();
    }
    
    updateCharCount() {
        const length = this.chatInput.value.length;
        this.charCount.textContent = length;
        
        if (length >= 450) {
            this.charCount.style.color = 'var(--accent-red)';
        } else {
            this.charCount.style.color = 'var(--text-muted)';
        }
    }
    
    handleKeyPress(e) {
        // Enviar con Enter (sin Shift)
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            this.sendMessage();
        }
    }
    
    sendMessage() {
        const message = this.chatInput.value.trim();
        
        if (message.length === 0) return;
        if (message.length > 500) {
            alert('El mensaje no puede exceder los 500 caracteres');
            return;
        }
        
        // Aquí integrarás tu lógica de envío de mensajes
        // Por ahora solo agregamos el mensaje al DOM
        this.addMessage({
            author: 'Usuario Actual',
            time: getCurrentTime(),
            text: message,
            isAdmin: false
        });
        
        // Limpiar input
        this.chatInput.value = '';
        this.updateCharCount();
        this.chatInput.style.height = 'auto';
        
        // Scroll al final
        this.scrollToBottom();
    }
    
    addMessage(data) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `chat-message${data.isAdmin ? ' admin-message' : ''}`;
        
        messageDiv.innerHTML = `
            <div class="message-header">
                <span class="message-author${data.isAdmin ? ' admin' : ''}">${data.author}</span>
                <span class="message-time">${data.time}</span>
            </div>
            <p class="message-text">${this.escapeHtml(data.text)}</p>
        `;
        
        this.chatMessages.appendChild(messageDiv);
        this.scrollToBottom();
    }
    
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
    
    scrollToBottom() {
        if (this.chatMessages) {
            this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
        }
    }
    
    toggleChat() {
        const chatSection = document.querySelector('.chat-section');
        if (chatSection) {
            chatSection.style.display = chatSection.style.display === 'none' ? 'block' : 'none';
        }
    }
    
    // Simulador de mensajes entrantes (eliminar en producción)
    simulateIncomingMessages() {
        const exampleMessages = [
            { author: 'NuevoViewer', text: '¡Acabo de unirme! 🎉', isAdmin: false },
            { author: 'TechFan2024', text: '¿Qué tipo de cámaras están usando?', isAdmin: false },
            { author: 'Kairos Admin', text: 'Usamos cámaras 4K profesionales con estabilización', isAdmin: true }
        ];
        
        let index = 0;
        setInterval(() => {
            if (index < exampleMessages.length) {
                const msg = exampleMessages[index];
                this.addMessage({
                    ...msg,
                    time: getCurrentTime()
                });
                index++;
            }
        }, 10000);
    }
}

// ===================================
// VIEWER COUNTER
// ===================================

class ViewerCounter {
    constructor() {
        this.viewerCount = document.getElementById('viewerCount');
        this.viewerCountOverlay = document.getElementById('viewerCountOverlay');
        this.chatParticipants = document.getElementById('chatParticipants');
        this.currentCount = 1247;
        
        this.init();
    }
    
    init() {
        // Actualizar contador inicial
        this.updateCount(this.currentCount);
        
        // Simular cambios en el contador (eliminar en producción)
        // this.simulateViewerChanges();
    }
    
    updateCount(count) {
        this.currentCount = count;
        const formatted = formatNumber(count);
        
        if (this.viewerCount) {
            this.viewerCount.textContent = formatted;
        }
        if (this.viewerCountOverlay) {
            this.viewerCountOverlay.textContent = formatted;
        }
        if (this.chatParticipants) {
            this.chatParticipants.textContent = formatted;
        }
    }
    
    // Simulador de cambios en viewers (eliminar en producción)
    simulateViewerChanges() {
        setInterval(() => {
            const change = Math.floor(Math.random() * 10) - 5;
            this.updateCount(Math.max(0, this.currentCount + change));
        }, 5000);
    }
}

// ===================================
// VIDEO PLAYER ENHANCEMENTS
// ===================================

class VideoPlayer {
    constructor() {
        this.video = document.getElementById('mainStream');
        this.videoPlayer = document.querySelector('.video-player');
        
        this.init();
    }
    
    init() {
        if (!this.video) return;
        
        // Click para play/pause
        if (this.videoPlayer) {
            this.videoPlayer.addEventListener('click', (e) => {
                // No pausar si se hace click en los overlays
                if (e.target.closest('.video-overlay') || 
                    e.target.closest('.designed-badge')) {
                    return;
                }
                this.togglePlayPause();
            });
        }
        
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
                return;
            }
            
            switch(e.key.toLowerCase()) {
                case ' ':
                case 'k':
                    e.preventDefault();
                    this.togglePlayPause();
                    break;
                case 'm':
                    e.preventDefault();
                    this.toggleMute();
                    break;
                case 'f':
                    e.preventDefault();
                    this.toggleFullscreen();
                    break;
            }
        });
    }
    
    togglePlayPause() {
        if (this.video.paused) {
            this.video.play();
        } else {
            this.video.pause();
        }
    }
    
    toggleMute() {
        this.video.muted = !this.video.muted;
    }
    
    toggleFullscreen() {
        if (!document.fullscreenElement) {
            this.videoPlayer.requestFullscreen().catch(err => {
                console.log('Error al entrar en fullscreen:', err);
            });
        } else {
            document.exitFullscreen();
        }
    }
}

// ===================================
// AUTO-RESIZE TEXTAREA
// ===================================

const autoResizeTextarea = () => {
    const textarea = document.getElementById('chatInput');
    if (!textarea) return;
    
    textarea.addEventListener('input', function() {
        this.style.height = 'auto';
        this.style.height = Math.min(this.scrollHeight, 120) + 'px';
    });
};

// ===================================
// SMOOTH SCROLL
// ===================================

const initSmoothScroll = () => {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
};

// ===================================
// NAVBAR SCROLL EFFECT
// ===================================

const initNavbarScroll = () => {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;
    
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            navbar.style.boxShadow = 'var(--shadow-lg)';
        } else {
            navbar.style.boxShadow = 'none';
        }
        
        lastScroll = currentScroll;
    });
};

// ===================================
// ACTIVE LINK HIGHLIGHT
// ===================================

const highlightActiveLink = () => {
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPath || 
            (currentPath === '/' && href === '/') ||
            (currentPath.startsWith(href) && href !== '/')) {
            link.classList.add('active');
        }
    });
};

// ===================================
// TOOLTIPS (OPCIONAL)
// ===================================

const initTooltips = () => {
    const elements = document.querySelectorAll('[data-tooltip]');
    
    elements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            const tooltip = document.createElement('div');
            tooltip.className = 'tooltip';
            tooltip.textContent = this.getAttribute('data-tooltip');
            document.body.appendChild(tooltip);
            
            const rect = this.getBoundingClientRect();
            tooltip.style.top = rect.top - tooltip.offsetHeight - 8 + 'px';
            tooltip.style.left = rect.left + (rect.width / 2) - (tooltip.offsetWidth / 2) + 'px';
            
            this._tooltip = tooltip;
        });
        
        element.addEventListener('mouseleave', function() {
            if (this._tooltip) {
                this._tooltip.remove();
                delete this._tooltip;
            }
        });
    });
};

// ===================================
// DETECCIÓN DE CONEXIÓN
// ===================================

const initConnectionMonitor = () => {
    let isOnline = navigator.onLine;
    
    const showStatus = (online) => {
        // Aquí puedes agregar un toast o notificación
        console.log(online ? 'Conexión restaurada' : 'Sin conexión a internet');
    };
    
    window.addEventListener('online', () => {
        if (!isOnline) {
            isOnline = true;
            showStatus(true);
        }
    });
    
    window.addEventListener('offline', () => {
        if (isOnline) {
            isOnline = false;
            showStatus(false);
        }
    });
};

// ===================================
// INICIALIZACIÓN
// ===================================

document.addEventListener('DOMContentLoaded', () => {
    // Inicializar funcionalidades
    new ChatManager();
    new ViewerCounter();
    new VideoPlayer();
    
    // Otras inicializaciones
    autoResizeTextarea();
    initSmoothScroll();
    initNavbarScroll();
    highlightActiveLink();
    initConnectionMonitor();
    
    // Opcional: Tooltips
    // initTooltips();
    
    console.log('✅ NUVIA - Sistema inicializado correctamente');
});

// ===================================
// FUNCIONES GLOBALES PARA INTEGRACIÓN
// ===================================

// Estas funciones pueden ser llamadas desde tu backend/WebSocket
window.KairosAPI = {
    // Agregar mensaje al chat
    addChatMessage: (author, text, isAdmin = false) => {
        const chatManager = new ChatManager();
        chatManager.addMessage({
            author,
            text,
            time: getCurrentTime(),
            isAdmin
        });
    },
    
    // Actualizar contador de viewers
    updateViewerCount: (count) => {
        const viewerCounter = new ViewerCounter();
        viewerCounter.updateCount(count);
    },
    
    // Cambiar fuente de video
    changeVideoSource: (src) => {
        const video = document.getElementById('mainStream');
        if (video) {
            video.src = src;
            video.load();
            video.play();
        }
    }
};

// ===================================
// EXPORT PARA MÓDULOS (OPCIONAL)
// ===================================

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        ChatManager,
        ViewerCounter,
        VideoPlayer
    };
}