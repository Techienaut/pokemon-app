export function PokemonItem({ name, heightDecimetres, weightHectograms }) {
  return (
    <li>
      <strong>{name}</strong> — height: {heightDecimetres} dm, weight:{" "}
      {weightHectograms} hg
    </li>
  );
}
