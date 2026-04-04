# Cinema Guru

```
        ,~~.
       (  6 )-_,
  (\___ )=='-'
   \ .   ) )
    \ `-' /
 ~'`~'`~'`~'`~
```

A pocket movie app built with **React** to keep track of your favorite movies and manage a watch-later list.

## Tech Stack

- **React** 18.3 with functional components & hooks
- **React Router** 7.6 for navigation
- **Axios** for API calls
- **JWT** for authentication
- **Font Awesome** for icons
- **Lodash** for utilities
- **Vite** 8 for bundling & dev server

## Prerequisites

- [Node.js](https://nodejs.org/) (v18+)
- [Docker](https://www.docker.com/) & Docker Compose

## Getting Started

### Backend

```bash
git clone https://github.com/hs-hq/holbertonschool-cinema-guru-API.git
cd holbertonschool-cinema-guru-API
docker-compose build --no-cache --force-rm
docker-compose up
```

The API runs at `http://localhost:8000/`.

> **Note:** Postgres may take a few seconds to initialize. If the node container fails to connect, run `docker-compose restart node`.

### Frontend

```bash
npm install
npm run dev
```

The app runs at `http://localhost:3000/` with API requests proxied to the backend.

## Project Structure

```
src/
  main.jsx                          # Entry point (BrowserRouter)
  App.jsx                           # Root component, auth check, conditional rendering
  App.css
  components/
    Activity.jsx                    # Activity feed item
    components.css
    general/
      Input.jsx                     # Controlled text input with optional icon
      SelectInput.jsx               # Controlled select dropdown
      Button.jsx                    # Button with optional FontAwesome icon
      SearchBar.jsx                 # Search text input
      general.css
    movies/
      MovieCard.jsx                 # Movie card with favorite/watchlater toggle
      Filter.jsx                    # Search, year range, sort, genre tags
      Tag.jsx                       # Selectable genre tag
      movies.css
    navigation/
      Header.jsx                    # Top nav with avatar, welcome message, logout
      SideBar.jsx                   # Collapsible sidebar with nav links & activities
      navigation.css
  routes/
    auth/
      Authentication.jsx            # Auth container (sign in / sign up switch)
      Login.jsx                     # Login form
      Register.jsx                  # Register form
      auth.css
    dashboard/
      Dashboard.jsx                 # Dashboard layout with header, sidebar, routes
      HomePage.jsx                  # Browse movies with filters & pagination
      Favorites.jsx                 # User's favorite movies
      WatchLater.jsx                # User's watch later list
      dashboard.css
```

## Features

- **Authentication** -- Sign up and login with JWT stored in localStorage
- **Browse movies** -- Search by title, filter by year range and genres, sort by latest/oldest/rating
- **Favorites** -- Star a movie to add it to your favorites list
- **Watch Later** -- Clock icon to save movies for later
- **Sidebar navigation** -- Collapsible sidebar with Home, Favorites, Watch Later pages
- **Activity feed** -- View latest user activities in the sidebar
- **Pagination** -- Load more results with the "Load More.." button

## API Endpoints

| Method | Route | Description |
|--------|-------|-------------|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login and receive JWT |
| POST | `/api/auth/` | Verify existing token |
| GET | `/api/titles/advancedsearch` | Search movies with filters |
| GET | `/api/titles/favorite/` | Get user's favorites |
| POST | `/api/titles/favorite/:id` | Add to favorites |
| DELETE | `/api/titles/favorite/:id` | Remove from favorites |
| GET | `/api/titles/watchlater/` | Get user's watch later list |
| POST | `/api/titles/watchlater/:id` | Add to watch later |
| DELETE | `/api/titles/watchlater/:id` | Remove from watch later |
| GET | `/api/activity` | Get latest activities |

## Author

**Frederic Bourouliou** -- Holberton School
