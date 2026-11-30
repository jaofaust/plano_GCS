export type DadosDoacaoValidacao = {
  doador: string;
  quantidade: number;
  data: string;
  validade: string;
};

export type ResultadoValidacaoDoacao =
  | { valido: true; erro: null }
  | { valido: false; erro: string };

/**
 * Valida os dados de entrada de uma doacao antes do registro no OngConecta.
 * Regras:
 * 1. O nome do doador deve ser preenchido.
 * 2. A quantidade deve ser finita e estritamente maior que zero.
 * 3. As datas devem ser preenchidas e a validade nao pode ser anterior a data da doacao.
 */
export function validarDoacao(dados: DadosDoacaoValidacao): ResultadoValidacaoDoacao {
  if (!dados.doador || dados.doador.trim().length === 0) {
    return { valido: false, erro: "Informe o nome do doador." };
  }

  if (!Number.isFinite(dados.quantidade) || dados.quantidade <= 0) {
    return { valido: false, erro: "A quantidade da doacao deve ser maior que zero." };
  }

  if (!dados.data || !dados.validade) {
    return { valido: false, erro: "Informe a data da doacao e a data de validade." };
  }

  if (dados.validade < dados.data) {
    return {
      valido: false,
      erro: "A data de validade nao pode ser anterior a data da doacao.",
    };
  }

  return { valido: true, erro: null };
}
