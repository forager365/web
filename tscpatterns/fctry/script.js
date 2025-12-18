// --- 2. Concrete Products: Implementations for each notification type ---
// A base class to reduce code duplication
class BaseNotification {
    constructor(message, type) {
        this.message = message;
        this.type = type;
        this.element = document.createElement('div');
        this.element.className = `notification notification--${this.type}`;
        this.element.innerHTML = `
      <span class="icon">${this.getIcon()}</span>
      <span>${this.message}</span>
    `;
    }
    // Common behavior for showing and removing
    show() {
        document.body.appendChild(this.element);
        // Auto-remove after a certain time
        const timeout = this.getAutoRemoveTimeout();
        if (timeout > 0) {
            setTimeout(() => this.remove(), timeout);
        }
    }
    remove() {
        if (this.element.parentNode) {
            this.element.parentNode.removeChild(this.element);
        }
    }
}
class SuccessNotification extends BaseNotification {
    constructor(message) {
        super(message, 'success');
    }
    getIcon() {
        return '✅'; // Success icon
    }
    getAutoRemoveTimeout() {
        return 3000; // 3 seconds
    }
}
class ErrorNotification extends BaseNotification {
    constructor(message) {
        super(message, 'error');
    }
    getIcon() {
        return '❌'; // Error icon
    }
    getAutoRemoveTimeout() {
        return 5000; // 5 seconds, errors should stay longer
    }
}
class WarningNotification extends BaseNotification {
    constructor(message) {
        super(message, 'warning');
    }
    getIcon() {
        return '⚠️'; // Warning icon
    }
    getAutoRemoveTimeout() {
        return 4000; // 4 seconds
    }
}
// --- 3. The Creator: The Factory itself ---
class NotificationFactory {
    /**
     * Creates a notification object based on the type.
     * @param type The type of notification to create.
     * @param message The message to display.
     * @returns An instance of a concrete AppNotification class.
     */
    // Updated the return type to AppNotification
    static createNotification(type, message) {
        switch (type) {
            case 'success':
                return new SuccessNotification(message);
            case 'error':
                return new ErrorNotification(message);
            case 'warning':
                // This line will now compile correctly!
                return new WarningNotification(message);
            default:
                // This is a fail-safe for unexpected types
                throw new Error(`Unknown notification type: ${type}`);
        }
    }
}
// --- 4. The Client: Code that uses the factory ---
// Get button elements from the DOM
const successBtn = document.getElementById('success-btn');
const errorBtn = document.getElementById('error-btn');
const warningBtn = document.getElementById('warning-btn');
// Add event listeners to trigger notifications
successBtn.addEventListener('click', () => {
    // The factory now correctly returns an object that matches the AppNotification interface.
    const notification = NotificationFactory.createNotification('success', 'Your profile was updated successfully!');
    notification.show();
});
errorBtn.addEventListener('click', () => {
    const notification = NotificationFactory.createNotification('error', 'Failed to connect to the server. Please check your connection.');
    notification.show();
});
warningBtn.addEventListener('click', () => {
    const notification = NotificationFactory.createNotification('warning', 'Your session is about to expire.');
    notification.show();
});
