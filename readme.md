# Spotify Role-Based Authentication & Music API

A RESTful backend API built with Node.js, Express, and MongoDB featuring JWT cookie-based authentication, role-based access control (`user` vs. `artist`), and cloud audio file uploads via ImageKit.

## Tech Stack

- **Runtime & Framework:** Node.js, Express.js
- **Database & ODM:** MongoDB, Mongoose
- **Authentication:** JSON Web Tokens (JWT) via HTTP-only cookies, `cookie-parser`, `bcryptjs`
- **File Handling & Storage:** Multer (`memoryStorage`), ImageKit SDK

## Project Structure

```text
spotify_rolebased_auth/
├── src/
│   ├── controllers/
│   │   ├── auth.controller.js      # User registration, login, and logout logic
│   │   └── music.controller.js     # Track upload and album creation logic
│   ├── db/
│   │   └── db.js                   # MongoDB connection setup
│   ├── middlewares/
│   │   └── auth.middleware.js      # JWT verification & artist role guard
│   ├── models/
│   │   ├── album.model.js          # Album schema referencing artist and tracks
│   │   ├── music.models.js         # Music track schema
│   │   └── user.models.js          # User schema with role field
│   ├── routes/
│   │   ├── auth.routes.js          # /api/auth endpoints
│   │   └── music.routes.js         # /api/music endpoints
│   ├── services/
│   │   └── storage.service.js      # ImageKit audio upload integration
│   └── app.js                      # Express app configuration & middleware
├── .env                            # Environment variables (ignored by Git)
├── .gitignore
├── jsconfig.json
├── package.json
└── server.js                       # Entry point
```

## Environment Variables

Create a `.env` file in the root directory and configure the following variables:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
IMAGEKIT_PUBLIC_KEY=your_imagekit_public_key
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
IMAGEKIT_URL_ENDPOINT=your_imagekit_url_endpoint
```

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

## API Endpoints

### Authentication (`/api/auth`)

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Public | Register a new user (`user` or `artist` role) and set JWT cookie |
| `POST` | `/api/auth/login` | Public | Authenticate user and set JWT cookie |

### Music & Albums (`/api/music`)

| Method | Endpoint | Access | Body / Payload | Description |
| :--- | :--- | :--- | :--- | :--- |
| `POST` | `/api/music/upload` | Artist only | `form-data` (`music` file, `title`) | Upload audio to ImageKit and save track metadata |
| `POST` | `/api/music/album` | Artist only | `JSON` (`title`, `musics` array of IDs) | Create an album grouping uploaded tracks |