import { PokemonItem } from "./PokemonItem";

export function PokemonList({ pokemon }) {
  return (
    <ul>
      {pokemon.map((p) => (
        <PokemonItem
          key={p.id}
          name={p.name}
          heightDecimetres={p.heightDecimetres}
          weightHectograms={p.weightHectograms}
        />
      ))}
    </ul>
  );
}
