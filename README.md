# Streamly

Streamly is a full-stack social video platform inspired by a YouTube + Twitter hybrid. It allows users to create accounts, upload videos, browse public content, subscribe to creators, like and comment on content, save playlists, and post short updates (“tweets”).

This repository contains:
- backend: Node.js + Express.js + MongoDB API
- frontend: React + Vite + Tailwind CSS user interface

## Project overview

The app supports:
- user registration and login
- JWT-based authentication with refresh-token flow
- avatar and cover-image uploads
- channel/profile pages
- video upload and streaming
- views tracking and watch history
- likes on videos, comments, and tweets
- comment system for videos and tweets
- subscriptions to channels
- playlists for organizing videos
- tweet feed and per-user tweet views
- Cloudinary media hosting integration

## Tech stack

### Backend
- Node.js
- Express.js
- MongoDB + Mongoose
- JWT (Access / Refresh tokens)
- Cloudinary
- Multer
- bcrypt
- cookie-parser
- CORS
- dotenv

### Frontend
- React 19
- Vite
- React Router DOM
- Tailwind CSS
- Axios
- React Hot Toast
- Framer Motion
- react-icons
- TanStack React Query

## Repository structure

```text
Project01/
├── backend/
│   ├── public/
│   │   └── temp/
│   ├── src/
│   │   ├── controllers/
│   │   │   ├── comment.controller.js
│   │   │   ├── like.controller.js
│   │   │   ├── playlist.controller.js
│   │   │   ├── subscription.controller.js
│   │   │   ├── tweet.controller.js
│   │   │   ├── user.controller.js
│   │   │   └── video.controller.js
│   │   ├── db/
│   │   │   └── index.js
│   │   ├── middlewares/
│   │   │   ├── auth.middlewares.js
│   │   │   └── multer.middlewares.js
│   │   ├── models/
│   │   │   ├── comment.model.js
│   │   │   ├── like.model.js
│   │   │   ├── playlist.model.js
│   │   │   ├── subscription.model.js
│   │   │   ├── tweet.model.js
│   │   │   ├── user.model.js
│   │   │   └── video.model.js
│   │   ├── routes/
│   │   │   ├── comment.route.js
│   │   │   ├── like.route.js
│   │   │   ├── playlist.route.js
│   │   │   ├── subscription.route.js
│   │   │   ├── tweet.route.js
│   │   │   ├── user.routes.js
│   │   │   └── video.routes.js
│   │   ├── utils/
│   │   │   ├── apiError.js
│   │   │   ├── apiResponse.js
│   │   │   ├── asyncHandler.js
│   │   │   └── cloudinary.js
│   │   ├── app.js
│   │   ├── constants.js
│   │   └── index.js
│   ├── .env
│   ├── .gitignore
│   ├── package.json
│   └── package-lock.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── App.css
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── package-lock.json
├── restart_frontend.bat
├── frontend.zip
├── README.md
└── .git
```

## Prerequisites

Before running the app, make sure you have:
- Node.js 18+ recommended
- npm
- MongoDB database (local or MongoDB Atlas)
- Cloudinary account for media uploads
- a browser for the frontend

## Environment variables

Create a `.env` file inside `backend/` using values like the following:

```env
PORT=8000
MONGODB_URL=mongodb+srv://<username>:<password>@<cluster-url>/<database>?retryWrites=true&w=majority
ORIGIN_URL=http://localhost:5173

ACCESS_TOKEN_SECRET=your_access_token_secret
ACCESS_TOKEN_EXPIRY=1d
REFRESH_TOKEN_SECRET=your_refresh_token_secret
REFRESH_TOKEN_EXPIRY=10d

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Notes:
- `ORIGIN_URL` is used for CORS configuration.
- The backend uses `public/temp` for uploaded temporary files before uploading them to Cloudinary.
- Tokens are set in cookies and read via `req.cookies` or Authorization headers.

## Installation

### 1) Install backend dependencies

```bash
cd backend
npm install
```

### 2) Install frontend dependencies

```bash
cd frontend
npm install
```

## Running the application

### Start the backend

```bash
cd backend
npm run dev
```

The server will run on the port configured in `.env` (default: `8000`).

### Start the frontend

```bash
cd frontend
npm run dev
```

The frontend runs with Vite and typically opens on:
- http://localhost:5173

If you want a quick Windows start helper, the repo also includes:

```bat
restart_frontend.bat
```

## Authentication flow

The project uses JWT-based authentication:
- user registers with username, email, password, and optional avatar/cover image
- backend validates the user and uploads avatar/cover to Cloudinary
- backend returns access and refresh tokens
- tokens are saved in secure cookies
- protected routes are gated by `verifyJWT`

Protected routes require authentication, and tokens are verified using:
- `ACCESS_TOKEN_SECRET`
- `REFRESH_TOKEN_SECRET`

## Database and models

The application uses MongoDB with the following main collections:

### User model
Fields include:
- username
- email
- fullname
- avatar
- coverImage
- password
- refreshToken
- watchHistory
- timestamps

### Video model
Fields include:
- title
- description
- videoFile
- thumbnail
- owner
- duration
- views
- isPublished
- timestamps

### Tweet model
Fields include:
- content
- owner
- timestamps

### Comment model
Fields include:
- content
- owner
- video
- timestamps

### Like model
Fields include:
- video
- comment
- tweet
- likeBy
- timestamps

### Playlist model
Fields include:
- name
- description
- videos
- owner
- timestamps

### Subscription model
Fields include:
- subscriber
- channel
- timestamps

## API overview

Base URL:

```text
http://localhost:8000/api/v1
```

### User endpoints

```text
POST   /api/v1/users/register
POST   /api/v1/users/login
POST   /api/v1/users/logout
POST   /api/v1/users/refreshToken
GET    /api/v1/users/current-user
PUT    /api/v1/users/change-Password
PATCH  /api/v1/users/account
PATCH  /api/v1/users/avatar
PATCH  /api/v1/users/coverImage
GET    /api/v1/users/c/:username
GET    /api/v1/users/get-Watch-History
```

### Video endpoints

```text
POST   /api/v1/videos/addVideo
DELETE /api/v1/videos/deleteVideo/:id
GET    /api/v1/videos/getVideos
GET    /api/v1/videos/getVideo/:id
POST   /api/v1/videos/viewVideo/:id
GET    /api/v1/videos/views/:id
GET    /api/v1/videos/user/:userId
```

### Comment endpoints

```text
POST   /api/v1/comments/createComment
GET    /api/v1/comments/getComments/:videoId
GET    /api/v1/comments/getTweetComments/:tweetId
GET    /api/v1/comments/getComment/:id
PUT    /api/v1/comments/updateComment/:id
DELETE /api/v1/comments/deleteComment/:id
```

### Tweet endpoints

```text
POST   /api/v1/tweets/createTweet
PUT    /api/v1/tweets/editTweet/:id
DELETE /api/v1/tweets/deleteTweet/:id
GET    /api/v1/tweets/getTweets
GET    /api/v1/tweets/getTweet/:id
GET    /api/v1/tweets/user/:userId
```

### Playlist endpoints

```text
POST   /api/v1/playlists/createPlaylist
GET    /api/v1/playlists/getPlaylists
GET    /api/v1/playlists/getPlaylist/:id
PUT    /api/v1/playlists/updatePlaylist/:id
POST   /api/v1/playlists/addVideoToPlaylist/:playlistId
DELETE /api/v1/playlists/removeVideoFromPlaylist/:playlistId
DELETE /api/v1/playlists/deletePlaylist/:id
GET    /api/v1/playlists/user/:userId
```

### Subscription endpoints

```text
POST   /api/v1/subscriptions/createSubscription
GET    /api/v1/subscriptions/getSubscriptions
GET    /api/v1/subscriptions/getSubscription/:id
GET    /api/v1/subscriptions/getSubscribers
GET    /api/v1/subscriptions/getSubscriber/:id
DELETE /api/v1/subscriptions/deleteSubscription/:id
POST   /api/v1/subscriptions/c/:channelId
```

### Like endpoints

```text
POST   /api/v1/likes/toggle/v/:videoId
POST   /api/v1/likes/toggle/c/:commentId
POST   /api/v1/likes/toggle/t/:tweetId
GET    /api/v1/likes/videos
GET    /api/v1/likes/comments
GET    /api/v1/likes/tweets
```

## Frontend routes

The React app defines these main routes:

```text
/login
/register
/
/profile/:username
/upload
/videos/:videoId
/tweets
/trending
/history
/liked
/playlists
```

## Core user workflows

### Register
- user enters full name, username, email, password
- uploads avatar and optional cover image
- backend validates values and checks for duplicate username/email
- profile picture is uploaded to Cloudinary
- user document is created in MongoDB

### Login
- accepts username or email + password
- verifies password with bcrypt
- creates JWT access + refresh tokens
- stores refresh token in the database and cookies

### Upload video
- user selects a video and thumbnail
- files are uploaded to temporary storage
- backend uploads them to Cloudinary
- video metadata is saved in MongoDB

### Watch content
- home page lists videos
- users can browse, sort, and search content
- view count increments when a video is played
- watched videos are added to user watch history

### Social actions
- toggle likes on videos/comments/tweets
- create, update, and delete comments
- subscribe/unsubscribe to creators
- create and manage playlists
- create and read tweets

## Media handling

Media files are handled through:
- `multer` for temporary local file storage
- `Cloudinary` for permanent hosted media delivery

The temp upload directory is:

```text
backend/public/temp
```

## Notes on current implementation

This project is a functional prototype / full-stack app with a modern social-media style UI. Some frontend API helper functions and route naming patterns are not perfectly aligned with the backend route definitions, so it is recommended to validate endpoints while integrating the frontend and backend during development.

## Suggested next steps

- add automated tests for backend routes and controller logic
- add validation utilities and error-handling consistency checks
- improve frontend API integration consistency
- add edit/delete permissions checks for playlists, tweets, and comments
- add stronger pagination and search filtering
- add admin or moderation tools
- add deployment configuration for production hosting

## License

This project currently does not declare a formal license in the repository metadata. If you plan to distribute it, add a license file such as MIT or Apache-2.0 before public release.

## Quick summary

This repo is a full-stack social video platform built with:
- Express + MongoDB backend for users, videos, comments, likes, subscriptions, tweets, and playlists
- React + Vite frontend for authentication, discovery, profile, upload, and video viewing experiences
- JWT auth and Cloudinary media uploads

For local development, run the backend and frontend separately, and keep the `backend/.env` values aligned with your MongoDB and Cloudinary credentials.
