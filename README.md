<div align="center">

# HopLink

**A dynamic URL shortener with authentication, link management, and click tracking.**

[![Node.js](https://img.shields.io/badge/Node.js-LTS-3c873a?style=flat-square&logo=node.js&logoColor=white)](https://nodejs.org)
[![Express](https://img.shields.io/badge/Express-5-black?style=flat-square&logo=express)](https://expressjs.com)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?style=flat-square&logo=mongodb&logoColor=white)](https://www.mongodb.com)
[![Clerk](https://img.shields.io/badge/Auth-Clerk-6C47FF?style=flat-square)](https://clerk.com)

[Getting started](#getting-started) • [API](#api) • [Configuration](#configuration) • [Project structure](#project-structure)

</div>

HopLink is a Node.js and Express API for creating and managing short URLs. It uses Clerk for authentication, MongoDB with Mongoose for persistence, Nano ID for short codes, and Zod for request validation.

## Features

- Create short links with seven-character codes
- Redirect short links to their original destinations
- Track click counts
- Update or delete owned links
- Mark links as dynamic or private
- Fetch individual link details and usage statistics
- Register and manage users synchronized with Clerk
- Validate URLs and link data

## Getting started

### Prerequisites

- Node.js LTS
- npm
- MongoDB or MongoDB Atlas
- A [Clerk](https://clerk.com) application

### Installation

```bash
git clone https://github.com/Itx-AliHassan/Hoplink-Backend/
cd HopLink/Backend
npm install
```

### Configuration

Copy the environment template:

```bash
cp .env.sample .env
```

Configure [`.env`](/home/itx-alihassan/Documents/code/HopLink/Backend/.env.sample):

```dotenv
MONGODB_URI=your-mongodb-connection-string
BASE_URL=http://localhost:8000
CLERK_PUBLISHABLE_KEY=your-clerk-publishable-key
CLERK_SECRET_KEY=your-clerk-secret-key
PORT=8000
```

> [!IMPORTANT]
> Keep `CLERK_SECRET_KEY` and `MONGODB_URI` private. Never commit the `.env` file.

Set `BASE_URL` to the public URL that clients use to access the API. This value is used when generating short links.

### Run locally

```bash
npm run dev
```

For a normal process:

```bash
npm start
```

The API will be available at `http://localhost:8000` by default.

## API

All routes are mounted under `/api`.

### Health check

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/` | Returns the API welcome message |

### User routes

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/api/user/register-user` | Register the authenticated Clerk user |
| `GET` | `/api/user/user-profile` | Fetch the current user's profile |
| `PUT` | `/api/user/update-user` | Update the current user's profile |
| `DELETE` | `/api/user/delete-user` | Delete the current user |

### Link routes

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/api/link/create-link` | Create a short link |
| `GET` | `/api/link/my-links` | Fetch links owned by the current user |
| `GET` | `/api/link/link/:shortCode` | Fetch a single link |
| `GET` | `/api/link/redirect/:shortCode` | Increment clicks and redirect |
| `PUT` | `/api/link/update-link/:shortCode` | Update an owned link |
| `DELETE` | `/api/link/delete-link/:shortCode` | Delete an owned link |

### Create a short link

```bash
curl --request POST http://localhost:8000/api/link/create-link \
  --header "Authorization: Bearer <clerk-session-token>" \
  --header "Content-Type: application/json" \
  --data '{
    "url": "https://example.com/original-page",
    "isDynamic": false,
    "isPrivate": false
  }'
```

Example fields:

```json
{
  "url": "https://example.com/original-page",
  "isDynamic": false,
  "isPrivate": false
}
```

User and link management endpoints require a valid Clerk session.

> [!NOTE]
> Redirect routes should only be made public when the link's privacy settings are intended to allow anonymous access.

## Project structure

```text
.
├── src
│   ├── app.js                 # Express application and middleware
│   ├── config
│   │   └── db.js              # MongoDB connection
│   ├── controllers
│   │   ├── link.controller.js # Link operations
│   │   └── user.controller.js # User operations
│   ├── models
│   │   ├── link.model.js      # Link Mongoose model
│   │   └── user.model.js      # User Mongoose model
│   ├── routes
│   │   ├── link.route.js      # Link endpoints
│   │   └── user.route.js      # User endpoints
│   └── zod
│       └── link.schema.js     # Zod validation schemas
├── .env.sample
├── package.json
└── server.js                  # Server entry point
```

## Technology stack

- [Express](https://expressjs.com) — HTTP server
- [MongoDB](https://www.mongodb.com) — Data storage
- [Mongoose](https://mongoosejs.com) — MongoDB object modeling
- [Clerk](https://clerk.com) — Authentication and user management
- [Nano ID](https://github.com/ai/nanoid) — Short-code generation
- [Zod](https://zod.dev) — Schema validation
- [CORS](https://github.com/expressjs/cors) — Cross-origin configuration
- [dotenv](https://github.com/motdotla/dotenv) — Environment variables
- [Nodemon](https://nodemon.io) — Development reloads