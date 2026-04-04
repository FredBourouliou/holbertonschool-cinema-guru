import { useState, useEffect } from "react";
import axios from "axios";
import MovieCard from "../../components/movies/MovieCard";
import Filter from "../../components/movies/Filter";
import Button from "../../components/general/Button";
import "./dashboard.css";

function HomePage() {
  const [movies, setMovies] = useState([]);
  const [minYear, setMinYear] = useState(1970);
  const [maxYear, setMaxYear] = useState(2022);
  const [genres, setGenres] = useState([]);
  const [sort, setSort] = useState("");
  const [title, setTitle] = useState("");
  const [page, setPage] = useState(1);

  const loadMovies = (page) => {
    const accessToken = localStorage.getItem("accessToken");
    axios
      .get("/api/titles/advancedsearch", {
        headers: { Authorization: `Bearer ${accessToken}` },
        params: {
          minYear,
          maxYear,
          genres: genres.join(","),
          title,
          sort,
          page,
        },
      })
      .then((res) => {
        const titles = res.data.titles || [];
        if (page === 1) {
          setMovies(titles);
        } else {
          setMovies((prev) => [...prev, ...titles]);
        }
      })
      .catch(() => {});
  };

  useEffect(() => {
    setPage(1);
    loadMovies(1);
  }, [minYear, maxYear, genres, sort, title]);

  const handleLoadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    loadMovies(nextPage);
  };

  return (
    <div className="homepage">
      <Filter
        minYear={minYear}
        setMinYear={setMinYear}
        maxYear={maxYear}
        setMaxYear={setMaxYear}
        sort={sort}
        setSort={setSort}
        genres={genres}
        setGenres={setGenres}
        title={title}
        setTitle={setTitle}
      />
      <ul className="movies-list">
        {movies.map((movie) => (
          <MovieCard key={movie.imdbId} movie={movie} />
        ))}
      </ul>
      <Button label="Load More.." className="load-more" onClick={handleLoadMore} />
    </div>
  );
}

export default HomePage;
