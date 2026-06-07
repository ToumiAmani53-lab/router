import React from "react";
import movies from "../data/movie";
import MovieCard from "./moviecard";

function MovieList() {
  return (
    <div className="movie-list">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
}

export default MovieList;