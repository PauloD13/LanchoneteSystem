import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { Carregando } from "../components/Carregando";
import {
  configuracao,
  CONFIGURACAO_PADRAO,
  type Configuracao,
} from "../services/configuracao";
import { ConfiguracaoContexto } from "./configuracao-contexto";

/**
 * Busca a marca da instalação uma vez, antes de desenhar as telas, para o
 * login já nascer com o nome certo (sem piscar "Foods and Goods"). Se a API
 * não responder, segue com o padrão: o login mostra o erro de conexão.
 */
export function ConfiguracaoProvider({ children }: { children: ReactNode }) {
  const [dados, setDados] = useState<Configuracao | null>(null);

  useEffect(() => {
    const controle = new AbortController();
    configuracao
      .obter(controle.signal)
      .then(setDados)
      .catch(() => {
        if (!controle.signal.aborted) setDados(CONFIGURACAO_PADRAO);
      });
    return () => controle.abort();
  }, []);

  // O título da aba também leva o nome do estabelecimento.
  useEffect(() => {
    if (dados) document.title = dados.nome;
  }, [dados]);

  if (!dados) return <Carregando texto="Abrindo o sistema…" />;
  return (
    <ConfiguracaoContexto.Provider value={dados}>
      {children}
    </ConfiguracaoContexto.Provider>
  );
}
