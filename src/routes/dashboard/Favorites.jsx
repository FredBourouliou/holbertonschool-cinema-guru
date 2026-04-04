import { useState, useEffect } from "react";
import axios from "axios";
import MovieCard from "../../components/movies/MovieCard";
import "./dashboard.css";

function Favorites() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const accessToken = localStorage.getItem("accessToken");
    axios
      .get("/api/titles/favorite/", {
        headers: { Authorization: `Bearer ${accessToken}` },
      })
      .then((res) => {
        setMovies(res.data);
      })
      .catch(() => {});
  }, []);

  return (
    <div className="favorites">
      <h1>Movies you like</h1>
      <ul className="movies-list">
        {movies.map((movie) => (
          <MovieCard key={movie.imdbId} movie={movie} />
        ))}
      </ul>
    </div>
  );
}

export default Favorites;
