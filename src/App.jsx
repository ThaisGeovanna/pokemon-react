import { useState, useEffect } from "react";
import { buscarPokemon } from "./services/pokeapi";
import FormularioBusca from "./components/FormularioBusca";
import Carregando from "./components/Carregando";
import MensagemErro from "./components/MensagemErro";
import NaoEncontrado from "./components/NaoEncontrado";
import CardPokemon from "./components/CardPokemon";

function App() {
  const [termo, setTermo] = useState("");
  // status possíveis: "idle" | "loading" | "success" | "error" | "notfound"
  const [estado, setEstado] = useState({ status: "loading" });

  // PARTE 1: função assíncrona chamada dentro do useEffect (carga inicial)
  useEffect(() => {
    async function carregarInicial() {
      const resultado = await buscarPokemon("pikachu");
      setEstado(resultado);
    }
    carregarInicial();
  }, []);

  // PARTE 2: a busca por formulário fica no handler do submit, não no useEffect
  async function handleBuscar() {
    const nome = termo.trim().toLowerCase();
    if (!nome) return; // validação: não busca texto vazio

    setEstado({ status: "loading" });
    const resultado = await buscarPokemon(nome);
    setEstado(resultado);
  }

  // PARTE 3: botão "Limpar" reseta a busca
  function limpar() {
    setTermo("");
    setEstado({ status: "idle" });
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <main className="max-w-md mx-auto px-4 py-10">
        <h1 className="text-3xl font-bold text-center mb-6">Buscador de Pokémon</h1>

        <FormularioBusca termo={termo} setTermo={setTermo} onBuscar={handleBuscar} />

        {estado.status === "loading" && <Carregando />}
        {estado.status === "error" && <MensagemErro mensagem={estado.erro} />}
        {estado.status === "notfound" && <NaoEncontrado termo={termo} onLimpar={limpar} />}
        {estado.status === "success" && <CardPokemon pokemon={estado.dados} />}
        {estado.status === "idle" && (
          <p className="text-center text-slate-500">
            Digite o nome de um Pokémon para começar.
          </p>
        )}
      </main>
    </div>
  );
}

export default App;