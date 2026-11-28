// Função assíncrona que busca um Pokémon na PokeAPI.
// Sempre devolve um objeto { status, ... } e nunca "quebra" o app.
export async function buscarPokemon(nome) {
  try {
    const resposta = await fetch(
      `https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(nome)}`
    );

    // fetch NÃO dá erro sozinho em 404/500, então checamos na mão
    if (resposta.status === 404) {
      return { status: "notfound" };
    }
    if (!resposta.ok) {
      throw new Error(`Erro HTTP ${resposta.status}`);
    }

    const dados = await resposta.json();
    return { status: "success", dados };
  } catch (e) {
    // Falha de rede (sem internet) cai aqui como TypeError
    const mensagem =
      e instanceof TypeError
        ? "Falha na conexão. Verifique sua internet e tente de novo."
        : e.message;
    return { status: "error", erro: mensagem };
  }
}