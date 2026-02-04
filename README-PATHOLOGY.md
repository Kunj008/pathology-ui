# Pathology UI (Angular 17+)

This is the frontend component of the Pathology Mini-Module, built with Angular 17, TypeScript, and Bootstrap 5.

## Setup Instructions

### Prerequisites
- Node.js (Latest LTS version recommended)
- Angular CLI (`npm install -g @angular/cli`)

### Running Locally
1. Navigate to the `pathology-ui` folder.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm start
   ```
4. Access the UI at `http://localhost:4200`.

---

## Educational Overview

### 1. Component-Service-Template Flow
In Angular, the **Component** acts as the brain, the **Template** as the face (UI), and the **Service** as the messenger.
- **Service**: Handles data fetching and API calls using `HttpClient`. It decouples business logic from UI logic.
- **Component**: Subscribes to service observables and manages the state of the view.
- **Template**: Displays data from the component using data binding and reacts to user events (like form submissions).

### 2. Why Reactive Forms?
We used **Reactive Forms** for this module because:
- **Predictability**: The data model is explicit and immutable.
- **Complex Validation**: It's much easier to implement custom and conditional validators in the TypeScript class than in the HTML template.
- **Scalability**: Better suited for large, complex forms with multiple interconnected fields.

### 3. CORS (Cross-Origin Resource Sharing)
CORS is a security feature built into browsers that prevents a webpage from making requests to a different domain (e.g., your Angular app on port 4200 calling a Spring Boot API on port 8080).
- **Solution**: We implemented a global CORS configuration in the backend (`WebMvcConfig.java`) that allows requests from `http://localhost:4200` for all `/api/**` endpoints. This is a cleaner, centralized alternative to adding `@CrossOrigin` to every controller.
