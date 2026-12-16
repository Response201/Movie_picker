import { useState, useEffect } from "react";
import "../App.css";
import movies from "../data/movies.json";
import MovieCard from "../components/MovieCard";


function App() {

  // STEG 1: Skapa state för filmens id och filmobjekt.
  const [selectedId, setSelectedId] = useState(null);
  const [selectedMovie, setSelectedMovie] = useState(null);

  // STEG 4: Hitta och spara filmen när selectedId ändras.
  useEffect(() => {
    const movie = movies.find(movie => movie.id === selectedId);
    setSelectedMovie(movie);
  }, [selectedId]);

  return (
    <main>
      <h1>Movie Collection</h1>
      <p>Välj en film för att visa mer information.</p>

      <section className="movie-buttons">

        {/* STEG 2: Skapa en knapp för varje film. */}
        {/* STEG 3: Spara filmens id när knappen klickas. */}

        {movies.map(movie => (
          <button
            key={movie.id}
            onClick={() => setSelectedId(movie.id)}
          >
            {movie.title}
          </button>
        ))}

      </section>

      <section className="movie-container">

        {/* STEG 5: Visa MovieCard om en film har valts.
            Skicka filmens information som props.
            Visa annars ett meddelande. */}

        {selectedMovie ? (
          <MovieCard
            title={selectedMovie.title}
            year={selectedMovie.year}
            rating={selectedMovie.rating}
            image={selectedMovie.image}
          />
        ) : (
          <p>Ingen film vald</p>
        )}

      </section>
    </main>
  );
}

export default App;