// 2. Concrete classes — now correctly typed
class SuccessNotification {
    constructor(message) {
        this.message = message;
        this.type = 'success'; // Explicitly annotate as 'success'
    }
    render() {
        const el = document.createElement('div');
        el.className = 'notification';
        el.style.backgroundColor = '#4caf50';
        el.innerHTML = `
      <span class="icon">✅</span>
      <span>${this.message}</span>
    `;
        return el;
    }
}
class ErrorNotification {
    constructor(message) {
        this.message = message;
        this.type = 'error';
    }
    render() {
        const el = document.createElement('div');
        el.className = 'notification';
        el.style.backgroundColor = '#f44336';
        el.innerHTML = `
      <span class="icon">❌</span>
      <span>${this.message}</span>
    `;
        return el;
    }
}
class WarningNotification {
    constructor(message) {
        this.message = message;
        this.type = 'warning';
    }
    render() {
        const el = document.createElement('div');
        el.className = 'notification';
        el.style.backgroundColor = '#ff9800';
        el.innerHTML = `
      <span class="icon">⚠️</span>
      <span>${this.message}</span>
    `;
        return el;
    }
}
// 3. Factory
class NotificationFactory {
    create(type, message) {
        switch (type) {
            case 'success': return new SuccessNotification(message);
            case 'error': return new ErrorNotification(message);
            case 'warning': return new WarningNotification(message);
            default:
                // This line should never be reached if type is correct,
                // but TypeScript requires a return here
                throw new Error(`Unknown notification type: ${type}`);
        }
    }
}
// 4. DOM Setup
const factory = new NotificationFactory();
const container = document.getElementById('notification-container');
document.querySelectorAll('.controls button').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const type = e.target.dataset.type;
        const messages = {
            success: 'Operation completed successfully!',
            error: 'Something went wrong. Please try again.',
            warning: 'Heads up! This action cannot be undone.'
        };
        const notification = factory.create(type, messages[type]);
        container.innerHTML = '';
        container.appendChild(notification.render());
    });
});
