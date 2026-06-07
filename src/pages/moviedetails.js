import React from "react";
import { useParams, Link } from "react-router-dom";
import movies from "../data/movie";

function MovieDetails() {
  const { id } = useParams();
  const movie = movies.find((m) => m.id === Number(id));

  if (!movie) return <p>Movie not found</p>;

  return (
    <div className="details">
      <h2>{movie.title}</h2>
      <p>{movie.description}</p>
      <p>⭐ {movie.rating}</p>
      <Link to="/">⬅ Back</Link>
    </div>
  );
}

export default MovieDetails;