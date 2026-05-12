# Next.js Full-Stack Starter Template

[![Checks](https://github.com/vbetsch/template-next/workflows/Checks/badge.svg)](https://github.com/vbetsch/template-next/actions?query=workflow%3AChecks++)
[![Tests](https://github.com/vbetsch/template-next/workflows/Tests/badge.svg)](https://github.com/vbetsch/template-next/actions?query=workflow%3ATests++)
[![Build](https://github.com/vbetsch/template-next/workflows/Build/badge.svg)](https://github.com/vbetsch/template-next/actions?query=workflow%3ABuild++)

⚡ Modern Next.js Template: Full-stack architecture, shared TS/Lint/Jest configs,
Dependabot configuration and automated CI.

## 🚀 Getting Started

The recommended Node version
is [lts/krypton -> v24.14.1](https://nodejs.org/en/blog/release/v24.14.1).

This repository is pre-configured. To start a new project:

1. **Clone** this repository.
2. **Configure** your environment (environment files, configurations files)
3. **Run** `npm install` command.
4. **Complete** the project :

- Routes and endpoints are in [app](src/app)
- Backend is in [api](src/projects/api)
- UI logic is in [ui](src/projects/ui)
- Styles are in [app](src/app)
- Medias files are in [public](public)
- Communication between [projects](src/projects) is in [lib](src/lib)
- Don't forget to update the [tests](tests) !

## 🧪 Running Tests

### Run tests in default mode

```bash
npm test
```

### Run tests with coverage

```bash
npm run test:cov
```

## 🧹 Linting & Formatting

### Run linter in default mode

```bash
npm run lint
```

### Run linter in strict mode

```bash
npm run lint:strict
```

### Format the code

```bash
npm run format
```

## 🏗️ Building the Project

### Build application

```bash
npm run build
```

### Check the build

```bash
npm run start:prod
```

## 🚥 Development Workflow

Validate your setup by running the following commands in order:

```bash
npm clean-install                       # Update dependencies
npm run start:dev                       # Check development execution
npm run format                          # Format code
npm run test:cov                        # Run tests
npm run check:tsc                       # Type-check
npm run lint:strict                     # Lint code
npm run build                           # Run production build
npm run start:prod                      # Check production execution
```
