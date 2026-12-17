[![Deploy Status](https://github.com/comedy-portal/frontend/actions/workflows/deploy.yml/badge.svg)](https://github.com/comedy-portal/frontend/actions/workflows/deploy.yml)

# Comedy portal frontend

## Prerequisites

- [Node.js](https://nodejs.org/en/) >= v22.15.0

Project context, architecture and code rules for contributors and AI agents are in [AGENTS.md](./AGENTS.md).

## Getting started

Create a `.env` file similar to `.env.example`:

```bash
cp .env.example .env
```

### Run app in development mode

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

### Run app in production mode

Install dependencies:

```bash
npm ci
```

Build the app:

```bash
npm run build
```

Start the app:

```bash
npm start
```

### Check the code

```bash
npx tsc --noEmit
npm run lint
npx prettier --check src
```

### Deploy app

Run the following command to deploy the app:

```bash
npm run deploy
```

### Open the app in your browser

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.
