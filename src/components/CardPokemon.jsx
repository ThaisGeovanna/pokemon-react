function CardPokemon({ pokemon }) {
  const imagem =
    pokemon.sprites?.other?.["official-artwork"]?.front_default ??
    pokemon.sprites?.front_default;

  const stat = (nome) =>
    pokemon.stats.find((s) => s.stat.name === nome)?.base_stat;

  return (
    <article className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 text-center">
      <p className="text-sm text-slate-500">#{pokemon.id}</p>
      <h2 className="text-2xl font-bold capitalize mb-2">{pokemon.name}</h2>

      {imagem && (
        <img src={imagem} alt={pokemon.name} className="w-48 h-48 object-contain mx-auto" />
      )}

      <div className="flex justify-center gap-2 my-3">
        {pokemon.types.map((t) => (
          <span
            key={t.type.name}
            className="px-3 py-1 rounded-full bg-indigo-100 text-indigo-700 text-sm capitalize"
          >
            {t.type.name}
          </span>
        ))}
      </div>

      <p className="text-slate-600 text-sm mb-4">
        Altura: {pokemon.height / 10} m | Peso: {pokemon.weight / 10} kg
      </p>

      <div className="grid grid-cols-3 gap-2 text-sm">
        <div className="bg-slate-100 rounded-lg py-2">
          <p className="font-bold">{stat("hp")}</p>
          <p className="text-slate-500">HP</p>
        </div>
        <div className="bg-slate-100 rounded-lg py-2">
          <p className="font-bold">{stat("attack")}</p>
          <p className="text-slate-500">Ataque</p>
        </div>
        <div className="bg-slate-100 rounded-lg py-2">
          <p className="font-bold">{stat("defense")}</p>
          <p className="text-slate-500">Defesa</p>
        </div>
      </div>
    </article>
  );
}

export default CardPokemon;