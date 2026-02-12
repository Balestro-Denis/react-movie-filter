import "./App.css";
import { useState, useEffect } from "react";

const moviesData = [
  { title: "Inception", genre: "Fantascienza" },
  { title: "Il Padrino", genre: "Thriller" },
  { title: "Titanic", genre: "Romantico" },
  { title: "Batman", genre: "Azione" },
  { title: "Interstellar", genre: "Fantascienza" },
  { title: "Pulp Fiction", genre: "Thriller" },
];

function App() {
  const [selectedGenre, setSelectedGenre] = useState("");
  const [filteredMovies, setFilteredMovies] = useState(moviesData);

  useEffect(() => {
    if (selectedGenre === "") {
      setFilteredMovies(moviesData);
    } else {
      const filtered = moviesData.filter(
        (movie) => movie.genre === selectedGenre,
      );
      setFilteredMovies(filtered);
    }
  }, [selectedGenre]);

  return (
    <div className="container">
      <h1 className="">Movie Filter</h1>
      <hr />
      <select
        value={selectedGenre}
        onChange={(e) => setSelectedGenre(e.target.value)}>
        <option value="">Tutti</option>
        <option value="Fantascienza">Fantascienza</option>
        <option value="Thriller">Thriller</option>
        <option value="Romantico">Romantico</option>
        <option value="Azione">Azione</option>
      </select>
      <ul>
        {filteredMovies.map((movie, index) => (
          <li key={index}>
            {movie.title} - {movie.genre}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
