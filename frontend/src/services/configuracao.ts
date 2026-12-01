import { api } from "./api";

/** Marca e contatos de privacidade da instalação (GET /api/configuracao, pública). */
export interface Configuracao {
  nome: string;
  privacidade: {
    contato: string | null;
    encarregado: { nome: string; contato: string | null } | null;
  };
}

/** Valor usado até a API responder, ou se ela não responder. */
export const CONFIGURACAO_PADRAO: Configuracao = {
  nome: "Foods and Goods",
  privacidade: { contato: null, encarregado: null },
};

export const configuracao = {
  obter: (sinal?: AbortSignal) =>
    api.get<Configuracao>("/configuracao", { sinal }),
};
