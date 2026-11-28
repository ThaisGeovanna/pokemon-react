function NaoEncontrado({ termo, onLimpar }) {
  return (
    <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 text-center">
      <p className="text-4xl mb-2">🔍</p>
      <h2 className="font-semibold text-lg mb-1">Pokémon não encontrado</h2>
      <p className="text-slate-600 mb-4">
        Não achei nenhum Pokémon com o nome "{termo}". Confira se digitou certo.
      </p>
      <button
        onClick={onLimpar}
        className="px-4 py-2 rounded-md bg-amber-500 text-white font-medium hover:bg-amber-600"
      >
        Limpar
      </button>
    </div>
  );
}

export default NaoEncontrado;