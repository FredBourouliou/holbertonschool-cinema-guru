import { useState, useEffect } from "react";
import axios from "axios";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar, faClock } from "@fortawesome/free-solid-svg-icons";
import "./movies.css";

function MovieCard({ movie }) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [isWatchLater, setIsWatchLater] = useState(false);

  useEffect(() => {
    const accessToken = localStorage.getItem("accessToken");
    const headers = { Authorization: `Bearer ${accessToken}` };

    axios
      .get("/api/titles/favorite/", { headers })
      .then((res) => {
        if (res.data.some((fav) => fav.imdbId === movie.imdbId)) {
          setIsFavorite(true);
        }
      })
      .catch(() => {});

    axios
      .get("/api/titles/watchlater/", { headers })
      .then((res) => {
        if (res.data.some((item) => item.imdbId === movie.imdbId)) {
          setIsWatchLater(true);
        }
      })
      .catch(() => {});
  }, [movie.imdbId]);

  const handleClick = (type) => {
    const accessToken = localStorage.getItem("accessToken");
    const headers = { Authorization: `Bearer ${accessToken}` };
    const isCurrent = type === "favorite" ? isFavorite : isWatchLater;
    const method = isCurrent ? "delete" : "post";

    axios({
      method,
      url: `/api/titles/${type}/${movie.imdbId}`,
      headers,
    })
      .then(() => {
        if (type === "favorite") {
          setIsFavorite(!isFavorite);
        } else {
          setIsWatchLater(!isWatchLater);
        }
      })
      .catch(() => {});
  };

  return (
    <li className="movie-card">
      <div className="movie-card-icons">
        <FontAwesomeIcon
          icon={faStar}
          className={isFavorite ? "active" : ""}
          onClick={() => handleClick("favorite")}
        />
        <FontAwesomeIcon
          icon={faClock}
          className={isWatchLater ? "active" : ""}
          onClick={() => handleClick("watchlater")}
        />
      </div>
      <div className="movie-card-info">
        <h3>{movie.title}</h3>
        <p>{movie.synopsis}</p>
        <ul className="movie-card-genres">
          {movie.genres &&
            movie.genres.map((genre, index) => (
              <li key={index}>{genre}</li>
            ))}
        </ul>
      </div>
    </li>
  );
}

export default MovieCard;
