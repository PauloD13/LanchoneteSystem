import { useContext } from "react";
import { ConfiguracaoContexto } from "../contexts/configuracao-contexto";
import type { Configuracao } from "../services/configuracao";

/** Nome do estabelecimento e contatos de privacidade desta instalação. */
export function useConfiguracao(): Configuracao {
  return useContext(ConfiguracaoContexto);
}
