# FoodSmash - Gemini CLI Starter Project

FoodSmash is a Nuxt 3/4 application designed to demonstrate and teach the capabilities of the Gemini CLI. It serves as a platform for users to discover and share unique, sometimes unconventional, food combinations.

## Project Overview

- **Purpose:** A community-driven platform for food pairing recommendations.
- **Main Technologies:**
    - **Framework:** Nuxt (v4-style directory structure)
    - **Language:** TypeScript
    - **Frontend:** Vue 3 (Composition API with `<script setup>`)
    - **Icons:** Lucide Vue Next
    - **Testing:** Vitest with `@nuxt/test-utils` and `happy-dom`
- **Architecture:**
    - **`app/`**: Contains the core application logic.
        - **`pages/`**: File-based routing (e.g., `index.vue`, `create.vue`).
        - **`layouts/`**: Application layouts (e.g., `default.vue`).
        - **`assets/`**: Global styles and static assets.
    - **`test/`**: Contains Vitest tests for components and pages.
    - **`public/`**: Static files like `favicon.ico`.

## Building and Running

### Development
To start the development server with hot-module replacement:
```bash
npm run dev
```
The application will be available at `http://localhost:3000`.

### Production
To build the application for production:
```bash
npm run build
```
To preview the production build locally:
```bash
npm run preview
```

### Testing
To run the test suite using Vitest:
```bash
npm test
```

## Development Conventions

- **Type Safety:** Use TypeScript for all script blocks.
- **Component Pattern:** Prefer the Vue 3 `<script setup>` syntax for better readability and performance.
- **Styling:** Custom CSS is primarily managed in `app/assets/css/main.css`.
- **Testing:** New features should include corresponding tests in the `test/` directory using `@nuxt/test-utils`.
- **Icons:** Use `lucide-vue-next` for all iconography to maintain visual consistency.


### Additional Coding Prefrences :

- Do not use semicoloms for any Javascript/TypeScript.
- Do not use Tailwind Classess in component templates.
- Keep project dependencies minimal.
- Use relative imports and Not a path alias