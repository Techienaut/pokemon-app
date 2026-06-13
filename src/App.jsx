import { useState } from "react";
import { samplePokemonList } from "./samplePokemon";
import { SearchForm } from "./components/SearchForm";
import { PokemonList } from "./components/PokemonList";

function App() {
  const [query, setQuery] = useState("");
  const [pokemonList] = useState(samplePokemonList);

  const handleSearch = (event) => {
    event.preventDefault();
    console.log("Searching for:", query);
    // no real API yet
  };

  return (
    <div>
      <h1>Pokémon Search</h1>
      <SearchForm
        query={query}
        onQueryChange={setQuery}
        onSearch={handleSearch}
      />
      <PokemonList pokemon={pokemonList} />
    </div>
  );
}

export default App;
