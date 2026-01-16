# AiCard

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.0.0.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

# AiCard

AiCard is a lightweight Angular application that renders summary cards for products and content using a small AI integration. It's scaffolded with Angular CLI and includes a `SummaryCard` component, a `product` module, and services for AI and Google integrations.

## Key features

- **Summary cards**: concise visual summaries of items via the `summary-card` component.
- **AI service**: an internal `ai.service.ts` to process or summarize text programmatically.
- **Product pages**: a `product` module to display product details and styles.
- **Simple dev server**: scripts to run, build, and test the app out of the box.

## Prerequisites

- **Node.js** (recommended v16+)
- **npm** (or yarn)

Verify installed versions:

```bash
node --version
npm --version
```

## Quick start

1. Install dependencies:

```bash
npm install
```

2. Start development server (uses the `start` script in `package.json`):

```bash
npm start
```

By default the app will be served locally (commonly at http://localhost:4200). If you prefer the Angular CLI directly you can run `ng serve` as well.

3. Open the app in your browser and edit source files — the app will reload automatically.

## Build

To create a production build:

```bash
npm run build
```

Build artifacts are produced in the `dist/` directory.

## Testing

Run unit tests with the test script:

```bash
npm test
```

The repository contains basic specs for `app` components (see `src/app/app.spec.ts` and component spec files).

## Project structure (important files)

- `src/` — application source files
	- `src/app/app.ts` — application bootstrap and routing
	- `src/app/summary-card/SummaryCard.ts` — the summary card component
	- `src/app/product/product.ts` — product component
	- `src/app/services/ai.service.ts` — AI integration service
	- `src/app/services/google.ts` — Google helper/service
	- `src/environments/environment.ts` — environment configuration

## Development notes

- Environment-specific values live in `src/environments/`. Use `environment.development.ts` during local development if needed.
- The project uses basic CSS files in each component folder (for example `SummaryCard.css` and `product.css`) — update these to change styling.

## Contributing

- Fork the repo, create a feature branch, and open a pull request.
- Add or update unit tests for new functionality.

## Troubleshooting

- If the development server fails to start, delete `node_modules` and reinstall:

```bash
rm -rf node_modules
npm install
```

- Check for missing environment variables or API keys used by `ai.service.ts` or `google.ts`.

## Where to look next

- Main app entry: `src/main.ts`
- App config and routes: `src/app/app.config.ts`, `src/app/app.routes.ts`
- Components: `src/app/summary-card/`, `src/app/product/`

---

If you'd like, I can also:

- add a short CONTRIBUTING guide,
- include CI config for running `npm test`, or
- update `package.json` scripts to expose `build`, `start`, and `test` more explicitly.

File: [README.md](README.md)
