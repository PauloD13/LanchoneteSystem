# Política de segurança

> **Rascunho com campos em branco.** Os trechos marcados com
> `[A PREENCHER]` dependem de decisões do titular (contato, prazos e versões
> suportadas) e ainda não foram definidos.

## Versões suportadas

[A PREENCHER: quais versões recebem correções de segurança.]

## Como reportar uma vulnerabilidade

**Não abra uma issue pública** com detalhes de uma falha de segurança.

[A PREENCHER: e-mail de segurança e, se ativado, o link do relatório privado
de vulnerabilidades do GitHub (aba Security → Report a vulnerability).]

Inclua, se puder:

- a versão ou o commit afetado e como a instalação foi feita (Docker Compose
  ou local);
- o que você fez, o que esperava e o que aconteceu;
- passos ou um exemplo mínimo para reproduzir;
- o impacto que você enxerga (que dado ou ação fica exposto).

Não inclua dados pessoais reais de clientes no relato.

## O que você pode esperar

[A PREENCHER: prazo para a primeira resposta, prazo para a correção e como
será a divulgação.]

## Escopo

Vale para o código deste repositório (API, telas, scripts e `docker-compose`).
Falhas em dependências devem ser reportadas também ao projeto de origem. A
configuração de cada instalação (HTTPS, backup, rede, senhas) é responsabilidade
de quem instala; o que o sistema protege e o que fica a cargo da instalação
está descrito em `docs/07-seguranca.md`.
