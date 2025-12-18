// --- 1. The Product: A common interface for all notifications ---
// Renamed from 'Notification' to 'AppNotification' to avoid conflict with the browser's native Notification API.
interface AppNotification {
  message: string;
  type: 'success' | 'error' | 'warning';
  show(): void;
  remove(): void;
}

// --- 2. Concrete Products: Implementations for each notification type ---

// A base class to reduce code duplication
abstract class BaseNotification implements AppNotification { // Updated to implement AppNotification
  public element: HTMLElement;

  constructor(public message: string, public type: 'success' | 'error' | 'warning') {
    this.element = document.createElement('div');
    this.element.className = `notification notification--${this.type}`;
    this.element.innerHTML = `
      <span class="icon">${this.getIcon()}</span>
      <span>${this.message}</span>
    `;
  }

  // Common behavior for showing and removing
  show(): void {
    document.body.appendChild(this.element);
    // Auto-remove after a certain time
    const timeout = this.getAutoRemoveTimeout();
    if (timeout > 0) {
      setTimeout(() => this.remove(), timeout);
    }
  }

  remove(): void {
    if (this.element.parentNode) {
      this.element.parentNode.removeChild(this.element);
    }
  }

  // Subclasses must implement these to provide their unique properties
  protected abstract getIcon(): string;
  protected abstract getAutoRemoveTimeout(): number; // in milliseconds
}

class SuccessNotification extends BaseNotification {
  constructor(message: string) {
    super(message, 'success');
  }
  protected getIcon(): string {
    return '✅'; // Success icon
  }
  protected getAutoRemoveTimeout(): number {
    return 3000; // 3 seconds
  }
}

class ErrorNotification extends BaseNotification {
  constructor(message: string) {
    super(message, 'error');
  }
  protected getIcon(): string {
    return '❌'; // Error icon
  }
  protected getAutoRemoveTimeout(): number {
    return 5000; // 5 seconds, errors should stay longer
  }
}

class WarningNotification extends BaseNotification {
  constructor(message: string) {
    super(message, 'warning');
  }
  protected getIcon(): string {
    return '⚠️'; // Warning icon
  }
  protected getAutoRemoveTimeout(): number {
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
  static createNotification(type: 'success' | 'error' | 'warning', message: string): AppNotification {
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
const successBtn = document.getElementById('success-btn') as HTMLButtonElement;
const errorBtn = document.getElementById('error-btn') as HTMLButtonElement;
const warningBtn = document.getElementById('warning-btn') as HTMLButtonElement;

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
