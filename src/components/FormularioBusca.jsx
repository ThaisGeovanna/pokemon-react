function FormularioBusca({ termo, setTermo, onBuscar }) {
  function handleSubmit(e) {
    e.preventDefault();
    onBuscar(); // o evento sobe para o App
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
      <input
        value={termo}
        onChange={(e) => setTermo(e.target.value)}
        placeholder="Nome ou número (ex: charizard)"
        className="flex-1 px-3 py-2 border border-slate-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
      />
      <button
        type="submit"
        className="px-4 py-2 rounded-md bg-indigo-600 text-white font-medium hover:bg-indigo-700"
      >
        Buscar
      </button>
    </form>
  );
}

export default FormularioBusca;