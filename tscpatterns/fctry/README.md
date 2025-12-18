
# Factory Pattern Notification System in TypeScript

This project demonstrates a practical, real-world implementation of the **Factory Design Pattern** using TypeScript. It builds a dynamic, client-side notification system that can create and display different types of notifications (success, error, warning) with unique styles and behaviors.

## The Problem: A Common TypeScript Pitfall (Name Collision)

When building this example, we ran into a very common and instructive TypeScript error. Understanding this error is a key part of learning to work effectively in a browser environment.

### The Error Message

During development, the TypeScript compiler threw an error that looked like this:

```
script.ts:97:9 - error TS2740: Type 'WarningNotification' is missing the following properties from type 'Notification': badge, body, data, dir, icon, iconUrl, image, lang, and 7 more.

97         return new WarningNotification(message);
               ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
```

At first glance, this is confusing. We defined our own `Notification` interface, and our `WarningNotification` class *does* implement it correctly. So, what's the issue?

### The Root Cause: Global Type Conflicts

The problem is a **name collision**. Web browsers have a built-in, native API for showing system-level notifications, which is also called `Notification`.

When you write `interface Notification` in a TypeScript file that runs in the browser, the TypeScript compiler gets confused. It assumes you are trying to implement or extend the **global, native `Notification` API**, not your own custom interface.

The native browser `Notification` interface has many properties you wouldn't expect for a simple in-app notification, such as:
*   `body`: The main content of the notification.
*   `badge`: A URL for an image to be used as a notification badge.
*   `data`: Arbitrary data to be associated with the notification.
*   `icon`: A URL for an icon to be displayed.
*   ...and many more.

Our `WarningNotification` class was missing all of these properties, hence the compiler error.

### Visualizing the Conflict

```
// What TypeScript Sees (The Global Native API)
interface Notification {
  // ... lots of properties like 'badge', 'body', 'data', etc.
  onclick: (event: Event) => any;
  close(): void;
  // ...
}

// What We Wrote (Our Custom Class)
class WarningNotification {
  // ... our custom properties and methods
  show(): void { /* ... */ }
}

// The Conflict:
// Our class does NOT match the global Notification interface.
```

## The Solution: Renaming for Clarity

The solution is to rename our custom interface to something that does not conflict with the global `Notification` type. This makes our code's intent explicit and avoids any ambiguity for the compiler and for other developers.

### The Fix

We renamed our custom interface from `Notification` to **`AppNotification`**. This is a common practice to create application-specific types that won't clash with global ones.

### Before & After

**Before (Causes Error):**
```typescript
// Conflicts with the browser's native Notification API
interface Notification {
  show(): void;
  // ...
}
```

**After (Fixed):**
```typescript
// Clear, specific, and avoids conflict
interface AppNotification {
  show(): void;
  // ...
}
```

With this single change, we had to update all references to our interface, and the error was resolved. The compiler now understands that `AppNotification` is our own custom type.

## The Factory Pattern in Action

Now that the name collision is resolved, our code cleanly demonstrates the Factory Pattern.

### Key Components

1.  **The Product (`AppNotification` Interface)**
  *   This is the common blueprint that all our notification objects must follow. It guarantees that any notification created by our factory will have a `show()` method, a `remove()` method, etc.

2.  **Concrete Products (`SuccessNotification`, `ErrorNotification`, `WarningNotification`)**
  *   These are the specific, tangible implementations. Each class has its own unique logic for its icon, background color, and how long it stays on screen.

3.  **The Creator (`NotificationFactory`)**
  *   This is the core of the pattern. The factory has a single job: to create the correct notification object based on an input type (`'success'`, `'error'`, or `'warning'`). The client code doesn't need to know *how* a `SuccessNotification` is made, it just asks the factory for one.

4.  **The Client (Button Event Listeners)**
  *   This is the code that *uses* the factory. It's clean and simple. It calls `NotificationFactory.createNotification()` and immediately gets a fully-formed `AppNotification` object that it can use.

### Why Use a Factory Here?

*   **Decoupling:** The client code is completely separate from the creation logic. If you change how an error notification looks, you only need to modify the `ErrorNotification` class, not the code that calls it.
*   **Centralized Logic:** All creation logic is in one place. This makes the code easier to manage.
*   **Extensibility:** Want to add a new `'info'` notification type? Just create an `InfoNotification` class and add one line to the factory. The client code doesn't need to change at all.

## How to Run This Project

### Prerequisites

You need to have the TypeScript compiler installed. If you don't have it, you can install it globally:
```bash
npm install -g typescript
```

### Steps

1.  **Clone or download** the project files.
2.  **Open your terminal** in the project's root directory.
3.  **Compile the TypeScript** into JavaScript:
    ```bash
    tsc script.ts --target es6
    ```
    This will generate a `script.js` file.
4.  **Serve the files** with a local web server. You can use `live-server` or Python's built-in server.
    ```bash
    # Using live-server (npm install -g live-server)
    live-server

    # Or using Python 3
    python -m http.server
    ```
5.  **Open your browser** and navigate to `http://localhost:8080`. Click the buttons to see the factory in action!

## File Structure

```
/notification-factory-example
|-- index.html         # The main HTML file with buttons
|-- styles.css         # CSS for styling the notifications
|-- script.ts          # The TypeScript implementation (the main logic)
|-- script.js          # The compiled JavaScript output
|-- README.md          # This file
```
