import { useState, useEffect } from "react";
import "./PokemonSearchApp.css";

function PokemonSearchApp() {
  const [inputValue, setInputValue] = useState("");
  const [submittedQuery, setSubmittedQuery] = useState("");
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  function handleSubmit(event) {
    event.preventDefault();
    const trimmed = inputValue.trim();
    if (!trimmed) return;
    setSubmittedQuery(trimmed);
  }

  useEffect(() => {
    if (!submittedQuery) return;

    async function fetchPokemon() {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(
          `https://pokeapi.co/api/v2/pokemon/${submittedQuery.toLowerCase()}`,
        );

        if (!response.ok) {
          throw new Error(`Pokémon not found (status ${response.status})`);
        }

        const data = await response.json();

        const pokemonItem = {
          id: data.id,
          name: data.name,
          sprite: data.sprites.front_default,
          types: data.types.map((t) => t.type.name),
        };

        setItems([pokemonItem]);
      } catch (err) {
        setError(err.message || "Something went wrong");
        setItems([]);
      } finally {
        setLoading(false);
      }
    }

    fetchPokemon();
  }, [submittedQuery]);

  function renderSearchForm() {
    return (
      <form className="search-form" onSubmit={handleSubmit}>
        <input
          className="search-input"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Enter Pokémon name or ID"
        />
        <button className="search-button" type="submit">
          Search
        </button>
      </form>
    );
  }

  if (loading) {
    return (
      <div className="pokemon-app">
        {renderSearchForm()}
        <p className="status-text">Loading...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="pokemon-app">
        {renderSearchForm()}
        <p className="status-text error-text">Error: {error}</p>
      </div>
    );
  }

  if (submittedQuery && items.length === 0) {
    return (
      <div className="pokemon-app">
        {renderSearchForm()}
        <p className="status-text">No Pokémon found.</p>
      </div>
    );
  }

  return (
    <div className="pokemon-app">
      {renderSearchForm()}

      <ul className="results-list">
        {items.map((pokemon) => (
          <li className="result-card" key={pokemon.id}>
            {pokemon.sprite && (
              <img
                className="pokemon-sprite"
                src={pokemon.sprite}
                alt={pokemon.name}
              />
            )}
            <h2 className="pokemon-name">{pokemon.name}</h2>
            <p className="pokemon-types">Types: {pokemon.types.join(", ")}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default PokemonSearchApp;
