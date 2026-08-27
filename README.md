# Kiss or Miss

Kiss or Miss is a cross-platform dating application built with a Node.js API and a React Native mobile client. Users can create profiles, discover people, send likes or passes, match, upload photos, and exchange realtime chat messages.

## Stack

- **Backend:** Node.js, Express, MongoDB, Mongoose, JWT, bcryptjs, Cloudinary, Socket.IO
- **Mobile:** React Native, Expo, React Navigation, AsyncStorage

## Project Structure

```text
kissormiss/
├── backend/
│   ├── src/
│   │   ├── config/          # Database and Cloudinary configuration
│   │   ├── controllers/     # Optional controller modules
│   │   ├── middleware/      # Authentication and uploads
│   │   ├── models/          # User, photo, like, and match schemas
│   │   ├── routes/          # Authentication, user, photo, and match routes
│   │   └── server.js        # Express and Socket.IO entry point
│   ├── .env.example
│   ├── package.json
│   └── README.md
├── mobile/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── context/
│   │   ├── navigation/
│   │   ├── screens/
│   │   └── utils/
│   ├── App.js
│   ├── app.json
│   └── package.json
├── .gitignore
└── README.md
```

## Requirements

- Node.js 18 or later
- npm
- MongoDB, local or Atlas
- A Cloudinary account for photo uploads
- Expo Go or an iOS/Android simulator for the mobile app

## Backend Setup

```bash
cd backend
npm install
cp .env.example .env
```

Set the values in `backend/.env`, then start the API:

```bash
npm run dev
```

The API listens on `http://localhost:5000` by default. A successful health response is available at `GET /api/health`.

To run the backend syntax check:

```bash
npm test
```

## Mobile Setup

In a second terminal:

```bash
cd mobile
npm install
npx expo start
```

For a physical device, set `EXPO_PUBLIC_API_URL` in `mobile/.env` to an address reachable from that device, for example:

```env
EXPO_PUBLIC_API_URL=http://192.168.1.10:5000/api
```

## Environment Variables

Backend variables:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/kissormiss
JWT_SECRET=replace-with-a-long-random-secret
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
```

Mobile variable:

```env
EXPO_PUBLIC_API_URL=http://localhost:5000/api
```

Do not commit `.env` files or credentials.

## API Endpoints

All protected endpoints require the JWT in the `x-auth-token` header.

| Method | Endpoint | Description | Auth |
| --- | --- | --- | --- |
| GET | `/api/health` | Check API and database status | No |
| POST | `/api/auth/register` | Register a user | No |
| POST | `/api/auth/login` | Log in a user | No |
| GET | `/api/auth/me` | Get the current user | Yes |
| GET | `/api/users` | Get discoverable users | Yes |
| GET | `/api/users/:id` | Get a user profile | Yes |
| PUT | `/api/users/profile` | Update the current profile | Yes |
| POST | `/api/photos/upload` | Upload a photo using `photo` multipart field | Yes |
| DELETE | `/api/photos/:id` | Delete a photo | Yes |
| PUT | `/api/photos/main/:id` | Set a main photo | Yes |
| POST | `/api/matches/kiss` | Like a user with `{ "userId": "..." }` | Yes |
| POST | `/api/matches/miss` | Pass on a user with `{ "userId": "..." }` | Yes |
| GET | `/api/matches` | List matches | Yes |
| GET | `/api/matches/:id` | Get one match | Yes |

Example registration request:

```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "password": "securepass123",
  "age": 25,
  "gender": "female",
  "lookingFor": "male"
}
```

## Realtime Chat

The backend exposes Socket.IO events for chat rooms:

```js
socket.emit('join-chat', matchId);
socket.emit('send-message', { matchId, userId, message });
socket.on('receive-message', (data) => console.log(data));
```

## Repository

Source code: https://github.com/Abfoll/kissormiss

## License

No license file has been added yet.
