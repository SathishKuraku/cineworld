# CineWorld - Movie & TV Catalog Web Application

CineWorld is a modern, responsive Movie and TV Catalog application built with **React**, **Vite**, and **SCSS**, featuring comprehensive browsing, search, and authentication-protected detail views for entertainment enthusiasts.

## 🚀 Features

### 🎬 Discovery & Browsing
- **Trending & Popular Catalog**: Browse trending, popular, top-rated, and upcoming movies and TV shows.
- **Search & Filtering**: Search across movies, TV series, and cast/crew members in real time.
- **Rich Detail Pages**: View synopses, ratings, release dates, trailers, cast & crew profiles, and recommendations (`/movie/:id`, `/tv/:id`, `/person/:id`).
- **Responsive Design**: Clean, dark-themed cinema UI styled with modular SCSS across desktop and mobile devices.

### 🔐 Authentication & Access Control
- **User Authentication**: Secure sign-up and login flows powered by **Firebase Authentication**.
- **Protected Routes**: Public access to the home discovery feed, with protected access requiring login for detailed movie, TV show, and person pages.

## 🛠️ Tech Stack

- **Frontend**: React, React Router (`react-router-dom`)
- **Styling**: SCSS (Sass)
- **Authentication**: Firebase Authentication (`firebase/auth`)
- **Build Tool**: Vite
- **API / Data**: TMDB API / Axios

## 📦 Getting Started

### Prerequisites
- Node.js (v18 or higher recommended)
- npm or yarn
- A Firebase project (for authentication) and API key (if using TMDB)

### Installation

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/SathishKuraku/cineworld.git](https://github.com/SathishKuraku/cineworld.git)
   cd cineworld
   ```
   
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure environment variables:
   ```bash
   VITE_FIREBASE_API_KEY=your_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_TMDB_API_KEY=your_tmdb_api_key
   ```

4. In a separate terminal, start the Vite development server:
   ```bash
   npm run dev
   ```

## 📜 Available Scripts

- `npm run dev`: Starts the Vite development server.
- `npm run build`: Builds the project for production.
- `npm run preview`: Previews the production build locally.
- `npm run lint`: Runs ESLint for code analysis.
