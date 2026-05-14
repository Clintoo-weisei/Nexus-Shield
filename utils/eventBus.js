// Simulated Kafka Event Bus
class EventBus {
    constructor() {
        this.listeners = {};
    }

    subscribe(topic, callback) {
        if (!this.listeners[topic]) {
            this.listeners[topic] = [];
        }
        this.listeners[topic].push(callback);
        
        return () => {
            this.listeners[topic] = this.listeners[topic].filter(cb => cb !== callback);
        };
    }

    publish(topic, data) {
        if (this.listeners[topic]) {
            this.listeners[topic].forEach(callback => {
                try {
                    callback(data);
                } catch (e) {
                    console.error(`Error in event listener for topic ${topic}:`, e);
                }
            });
        }
    }
}

window.kafkaBus = new EventBus();

// Global Toast Notification System to make buttons functional
window.showToast = function(message, type = 'info') {
    const container = document.getElementById('toast-container') || (function() {
        const div = document.createElement('div');
        div.id = 'toast-container';
        div.className = 'fixed bottom-4 right-4 z-[9999] flex flex-col gap-2 pointer-events-none';
        document.body.appendChild(div);
        return div;
    })();
    
    const toast = document.createElement('div');
    const colors = type === 'success' ? 'bg-[var(--success)]/20 border-[var(--success)] text-[var(--success)]' :
                   type === 'error' ? 'bg-[var(--danger)]/20 border-[var(--danger)] text-[var(--danger)]' :
                   'bg-[var(--accent-cyan)]/20 border-[var(--accent-cyan)] text-[var(--accent-cyan)]';
    const icon = type === 'success' ? 'icon-circle-check' : type === 'error' ? 'icon-triangle-alert' : 'icon-info';
    
    toast.className = `px-4 py-3 rounded-lg border backdrop-blur-md font-mono text-xs shadow-lg transition-all duration-300 opacity-0 translate-y-4 ${colors}`;
    toast.innerHTML = `<div class="flex items-center gap-2"><div class="${icon} text-sm"></div> ${message}</div>`;
    
    container.appendChild(toast);
    
    requestAnimationFrame(() => {
        toast.classList.remove('opacity-0', 'translate-y-4');
    });
    
    setTimeout(() => {
        toast.classList.add('opacity-0', 'translate-y-4');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
};
