export function SearchForm({ query, onQueryChange, onSearch }) {
  const handleInputChange = (event) => {
    onQueryChange(event.target.value);
  };

  return (
    <form onSubmit={onSearch}>
      <label htmlFor="pokemon-search">Search Pokémon by name</label>
      <input
        id="pokemon-search"
        type="text"
        value={query}
        onChange={handleInputChange}
      />
      <button type="submit">Search</button>
    </form>
  );
}
