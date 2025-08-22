# Frontend Project Summary

This project's frontend is built with the following technologies and has the following structure:

## Frameworks and Libraries:
*   **React:** Core UI library for building user interfaces.
*   **TypeScript:** Provides type safety throughout the codebase.
*   **Redux Toolkit:** Used for efficient and predictable state management.
*   **React Router DOM:** Handles client-side routing and navigation within the application.
*   **Tailwind CSS:** A utility-first CSS framework for rapid UI development and styling.
*   **Axios:** A promise-based HTTP client for making API requests to the backend.
*   **i18next & react-i18next:** Implemented for internationalization, allowing the application to support multiple languages.

## Project Structure:
*   `src/App.tsx`: The main application component, serving as the root of the component tree.
*   `src/index.tsx`: The entry point of the React application, responsible for rendering the `App` component into the DOM.
*   `src/pages`: Contains individual page components, each representing a distinct view or section of the application (e.g., Dashboard, Login, Profile, Settings, Users).
*   `src/components`: Houses reusable UI components that can be used across different parts of the application (e.g., Input fields, Password input, Error messages).
*   `src/layout`: Defines the overall structural layout of the application, including components like `Header`, `Sidebar`, `AuthLayout` (for authentication-related pages), and `Layout` (for authenticated pages).
*   `src/router`: Manages the application's routing logic, defining public and protected routes to control access based on authentication status.
*   `src/store`: Contains the Redux store setup, including Redux slices for managing specific feature states and custom typed hooks for interacting with the store.
*   `src/helper`: Provides utility functions, particularly for handling API communication (`api.ts`, `backend_helper.ts`, `backend_url.ts`).
*   `src/assets`: Stores static assets such as images and SVG icons used throughout the application.
*   `src/features`: Organizes Redux slices and related logic for specific application features (e.g., `counterSlice.ts`).
*   `src/i18n`: Contains the internationalization configuration and translation files for different languages.

## Key Aspects:
*   **Authentication:** The `src/pages/auth` directory includes components for user authentication flows such as `Login`, `Register`, `ForgotPassword`, and `ResetPassword`. `src/router/ProtectedRoute.tsx` is used to secure routes, ensuring only authenticated users can access certain parts of the application. API interactions for authentication are handled via `src/helper/api.ts`.
*   **State Management:** Redux Toolkit is the chosen solution for managing the application's state. The store is configured in `src/store/store.ts`, and state is organized into modular slices (e.g., `src/features/counter/counterSlice.ts`). Typed hooks (`useAppDispatch`, `useAppSelector`) are provided for seamless integration with React components.
*   **API Interaction:** All communication with the backend API is centralized in `src/helper/api.ts`, which leverages Axios for making HTTP requests. The base URL for the backend is likely configured in `src/helper/backend_url.ts`.
*   **Styling:** The application uses Tailwind CSS for its styling needs, allowing for highly customizable and responsive designs. The `tailwind.config.js` file contains the Tailwind configuration, and global styles are defined in `src/index.css` and `src/App.css`.

## Recent Fixes

### Frontend Styling Issue (Webpack/Tailwind CSS)
**Problem:** Styles were not being applied correctly in the frontend after Webpack processing.
**Cause:** The `frontend/postcss.config.js` file incorrectly referenced `@tailwindcss/postcss` instead of `tailwindcss` as a PostCSS plugin.
**Resolution:** Corrected the plugin reference in `frontend/postcss.config.js` from 'tailwindcss' to '@tailwindcss/postcss', as this project uses Tailwind CSS v4 where the PostCSS plugin has been extracted to a separate package.

**Action Required:** Please rebuild and run the frontend application to verify that styles are now applied correctly.

# Backend Project Summary

This project's backend is built with the following technologies and has the following structure:

## Framework and Language:
*   **NestJS:** A progressive Node.js framework for building efficient, reliable, and scalable server-side applications.
*   **TypeScript:** Used throughout the project for type safety and improved code quality.

## Core Structure:
*   **`main.ts`:** The application's entry point, bootstrapping the NestJS application.
*   **`app.module.ts`:** The root module, importing core modules like `ConfigModule` and `TypeOrmModule`, and defining global controllers and providers.
*   **Modules (`src/modules`):** The application is organized into feature-based modules (e.g., `auth`, `users`, `example`). Each module typically contains its own controllers, services, and entities/schemas.
    *   **`auth` module:** Handles user authentication, likely using JWT (JSON Web Tokens) based on the presence of `jwt.strategy.ts` and `login.dto.ts`.
    *   **`users` module:** Manages user-related operations, including user creation, retrieval, and persistence. It defines the `User` entity for database interaction.
    *   **`example` module:** A placeholder module demonstrating the basic structure of a NestJS module.

## Configuration:
*   **`@nestjs/config`:** Used for managing application configurations.
*   **`app.config.ts`:** Defines application-specific settings like port and environment.
*   **`database.config.ts`:** Configures database connection details (type, host, port, credentials, database name) using TypeORM options. It also specifies the entities to be loaded.
*   **Environment Variables:** Configurations are loaded from `.env` files (e.g., `.env.development`) based on the `NODE_ENV`.

## Database:
*   **TypeORM:** An ORM (Object-Relational Mapper) used for interacting with the database.
*   **MySQL:** The database type specified in `database.config.ts`.
*   **`synchronize` option:** Set to `true` in development (based on `process.env.DATABASE_SYNCHRONIZE === 'true'`), which automatically creates database schemas based on entities. This should be used with caution in production.

## Common Utilities and Architectural Patterns (`src/common`):
*   **Roles-based Access Control (RBAC):** Implemented using `roles.decorator.ts` (for marking routes with required roles) and `roles.guard.ts` (for enforcing role-based access).
*   **Exception Handling:** `http-exception.filter.ts` provides a centralized mechanism for handling HTTP exceptions across the application.
*   **Logging:** `logging.interceptor.ts` suggests the use of interceptors for logging incoming requests and outgoing responses, which is valuable for monitoring and debugging.
*   **Constants:** `index.ts` in `constants` is likely used to define shared constant values.

## Testing:
*   **Jest:** Used for unit and E2E testing, configured in `package.json` and `test/jest-e2e.json`.