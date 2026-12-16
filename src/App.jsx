import { useState, useEffect } from "react";
import "./App.css";
import movies from "./data/movies.json";
import MovieCard from "./components/MovieCard";

function App() {

  // TODO 1: Skapa två states med useState.
  // selectedId ska innehålla den valda filmens id.
  // selectedMovie ska innehålla hela det valda filmobjektet.
  // Båda ska ha startvärdet null.


  // TODO 4: Skapa en useEffect som körs när selectedId ändras.
  // Använd .find() för att hitta filmen vars id matchar selectedId.
  // Spara filmobjektet med setSelectedMovie().
  // Lägg selectedId i dependency array.




  return (
    <main>
      <h1>Movie Collection</h1>
      <p>Välj en film för att visa mer information.</p>

      <section className="movie-buttons">

        {/* TODO 2: Använd .map() för att skapa en knapp för varje film i movies.
            Använd filmens titel som knapptext
            och filmens id som key. */}


        {/* TODO 3: Lägg till onClick på varje knapp.
            Vid klick ska filmens id sparas i selectedId
            med hjälp av setSelectedId(). */}

      </section>

      <section className="movie-container">

        {/* TODO 5: Använd villkorlig rendering.
            Om selectedMovie innehåller en film,
            rendera MovieCard och skicka title, year,
            rating och image som props.

            Om ingen film är vald, visa texten
            "Ingen film vald". */}

      </section>
    </main>
  );
}

export default App;