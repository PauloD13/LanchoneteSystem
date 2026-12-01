import { createContext } from "react";
import {
  CONFIGURACAO_PADRAO,
  type Configuracao,
} from "../services/configuracao";

// Com o padrão como valor inicial, quem usa o hook nunca recebe `null`.
export const ConfiguracaoContexto =
  createContext<Configuracao>(CONFIGURACAO_PADRAO);
