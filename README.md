# Netflix Clone (MERN Stack)

A Netflix-like full-stack web application built with React.js, Node.js, Express.js, MongoDB, and Tailwind CSS.  
This project is based on a YouTube tutorial and was created for learning and practice purposes.

### Live Demo
- https://netflix-clone-rpfq.onrender.com/

### Notes
- The application is deployed using the production build
- Environment variables such as database connection and API keys are managed securely on the server
- The free tier may cause the server to sleep when inactive

## Tech Stack
- Frontend: React.js, Tailwind CSS
- Backend: Node.js, Express.js
- Database: MongoDB
- Authentication: JWT (JSON Web Token)
- External API: TMDB (The Movie Database)

## Features
- User authentication with JWT
- Browse movies and TV shows using TMDB API
- Responsive UI styled with Tailwind CSS
- Protected routes for authenticated users

## Getting Started

### Prerequisites
- Node.js (v18 or later recommended)
- MongoDB (Local or MongoDB Atlas)
- TMDB API Key

### Installation
```bash
git clone <your-repository-url>
cd <project-folder>
npm install
```

## Build and Run (Production)
```bash
npm run build
npm run start
```

## Environment Variables

This project uses environment variables for configuration.  
Create a `.env` file in the backend root directory and add the following:

```env
MONGO_URI=your_mongodb_connection_string
PORT=8000
JWT_SECRET=your_jwt_secret
NODE_ENV=development (local) / production (Render)
TMDB_API_KEY=your_tmdb_api_key
```

## Deployment

This project is deployed on **Render** for production usage.

- Platform: Render
- Backend: Node.js / Express
- Database: MongoDB (MongoDB Atlas)
- Environment variables are configured on Render dashboard

## What I Did

This project was built by following a YouTube tutorial for learning purposes.
In addition to the tutorial, I focused on understanding and implementing the following:

- Set up and configured environment variables using .env
- Implemented JWT-based authentication and protected routes
- Integrated TMDB API for fetching movie and TV show data
- Structured the backend using Express with controllers, routes, and middleware
- Ensured responsive UI using Tailwind CSS

## Credits
- Tutorial-based learning from YouTube (educational content)
- Movie and TV show data provided by TMDB (The Movie Database) API
