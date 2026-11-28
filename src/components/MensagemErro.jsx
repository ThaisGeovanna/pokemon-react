function MensagemErro({ mensagem }) {
  return (
    <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-5 text-center">
      <h2 className="font-semibold text-lg mb-1">Algo deu errado</h2>
      <p>{mensagem}</p>
    </div>
  );
}

export default MensagemErro;