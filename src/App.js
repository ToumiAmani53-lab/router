import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import MovieList from "./components/movielist";
import MovieDetails from "./pages/moviedetails";

function App() {
  return (
    <BrowserRouter>
      <h1 className="title">🎬 Movie App</h1>

      <Routes>
        <Route path="/" element={<MovieList />} />
        <Route path="/movie/:id" element={<MovieDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;