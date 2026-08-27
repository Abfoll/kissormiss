# Kiss or Miss

A dating app starter with a Node.js, Express, MongoDB backend and an Expo React Native mobile client.

## Run the backend

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

The health check is available at `http://localhost:5000/api/health`. MongoDB is optional for the health route, but required for auth and profile data.

## Run the mobile app

```bash
cd mobile
npm install
npm start
```