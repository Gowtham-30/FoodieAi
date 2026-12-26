# FoodieAI

FoodieAI is a React/Vite food-ordering frontend with an Express/MongoDB API and an AI food assistant powered by an OpenAI-compatible provider (Groq by default).

## Requirements

- Node.js 20.19+ or 22.12+ (Vite 8 requirement)
- MongoDB running locally or a MongoDB Atlas connection string
- An OpenAI-compatible API key for the assistant (the rest of the app can run without it)

## Configure the backend

1. From the repository root, copy `server/.env.example` to `server/.env`.
2. Set `MONGO_URI` to a working MongoDB connection string and `JWT_SECRET` to a long, random secret.
3. Set `AI_API_KEY`, `AI_API_BASE_URL`, and `AI_MODEL` to enable chatbot replies. Groq works with the provided defaults.
4. Keep `.env` files private; they are ignored by Git.

PowerShell:

```powershell
Copy-Item server/.env.example server/.env
cd server
npm.cmd ci
npm.cmd run dev
```

The API listens on `http://localhost:5000` by default. It waits for MongoDB to connect before listening.

## Configure and run the frontend

Open a second terminal at the repository root:

```powershell
cd client
npm.cmd ci
npm.cmd run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`). Local `/api` requests are proxied to the backend. For a deployed frontend, set `VITE_API_BASE_URL` to the full API base URL ending in `/api`; see `client/.env.example`.

## Fast start

From the repository root:

```powershell
Copy-Item server/.env.example server/.env
npm install
npm run install:all
npm run dev
```

This runs the backend and frontend together. Configure `MONGO_URI`, `JWT_SECRET`, and `AI_API_KEY` in `server/.env` before use.

## Production checks

Run these from `client`:

```powershell
npm.cmd run lint
npm.cmd run build
```

Run the backend in production with `npm.cmd start` from `server`. Set `PORT`, `MONGO_URI`, `JWT_SECRET`, `AI_API_KEY`, `AI_API_BASE_URL`, `AI_MODEL`, and `CLIENT_URL` in the deployment environment. Set `CLIENT_URL` to the deployed frontend origin (multiple origins can be comma-separated).

## Testing

See `TESTING.md` for the complete customer journey and negative-test checklist.

```powershell
npm run lint
npm run build
npm run test
```

## AI assistant

The floating chat button sends conversation history to `POST /api/chat`. The provider key remains on the server and is never included in the browser bundle. Requests are size-limited and rate-limited. Without an AI API key, chat returns a setup error while the rest of the API remains available.

## GitHub checklist

- Commit `.env.example` files, never `.env` files or API keys.
- Before pushing, review `git status` and `git diff --cached` for credentials or private data.
- If a secret was ever committed or pushed, rotate it; adding it to `.gitignore` does not remove it from Git history.
- Configure your MongoDB network access and deployment environment variables for production.

## Current production considerations

This is a polished ordering MVP, not yet a full commercial launch. Before accepting real payments or customer volume, add admin-only food management, ownership and moderation controls for reviews, payment-provider integration, address/phone validation, backups, monitoring, and a privacy policy. Profile photos are currently stored as small image data on the customer record; use managed object storage for a larger production audience.

## Indian menu catalogue

The backend includes 100 additional India-inspired dishes across ten cuisine sections. After configuring Atlas, add or refresh these dishes without deleting existing foods:

```powershell
npm --prefix server run seed
```

Seeding matches dishes by name, updates catalog details, and preserves existing menu items and customer data. The menu supports live search and category filtering. Selecting **Add to cart** opens the cart so customers can continue to checkout.
