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

## Prerequisites

- [Node.js](https://nodejs.org/) (v18+)
- [Docker](https://www.docker.com/) & Docker Compose

## Getting Started

### Backend

```bash
git clone <backend-repo-url>
cd <backend-repo>
docker-compose build --no-cache --force-rm
docker-compose up
```

The API runs at `http://localhost:8000/`.

### Frontend

```bash
npm install
npm run dev
```

## Features

- User authentication (sign up / login)
- Browse and search movies
- Add movies to favorites
- Manage a watch-later list
- Filter by genre

## Author

**Frederic Bourouliou** — Holberton School
