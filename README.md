# Buscador de Pokémon
App em React que consome a PokeAPI, com estados de loading, erro, sucesso e não encontrado, estilizado com Tailwind CSS.

## Como rodar
npm install
npm run dev

## Reflexão

### Por que o useEffect é o local ideal para chamadas de API?
Chamar uma API é um efeito colateral, porque é uma comunicação com algo de fora do React. Se eu fizesse o fetch direto no componente, ele rodaria a cada renderização, e como o fetch muda o estado, isso causaria um loop infinito de requisições. Com o useEffect e o array [], a chamada acontece só uma vez, quando o componente aparece na tela.

### Como o try/catch e o response.ok ajudam com erros de rede e erros HTTP?
O fetch só dá erro quando a rede falha, como quando estou sem internet, e esse caso cai no catch. Erros como 404 e 500 o fetch não trata como erro, então preciso checar o response.ok e, se for falso, tratar ou lançar um erro com throw new Error(). Assim o app lida com os dois tipos de erro sem quebrar.
