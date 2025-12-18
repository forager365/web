// 1. Common interface
interface Notification {
  type: 'success' | 'error' | 'warning';
  message: string;
  render(): HTMLElement;
}

// 2. Concrete classes — now correctly typed
class SuccessNotification implements Notification {
  type: 'success' = 'success'; // Explicitly annotate as 'success'
  constructor(public message: string) {}

  render(): HTMLElement {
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

class ErrorNotification implements Notification {
  type: 'error' = 'error';
  constructor(public message: string) {}

  render(): HTMLElement {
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

class WarningNotification implements Notification {
  type: 'warning' = 'warning';
  constructor(public message: string) {}

  render(): HTMLElement {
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
  create(type: Notification['type'], message: string): Notification {
    switch (type) {
      case 'success': return new SuccessNotification(message);
      case 'error':   return new ErrorNotification(message);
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
const container = document.getElementById('notification-container')!;

document.querySelectorAll('.controls button').forEach(btn => {
  btn.addEventListener('click', (e) => {
    const type = (e.target as HTMLElement).dataset.type as Notification['type'];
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