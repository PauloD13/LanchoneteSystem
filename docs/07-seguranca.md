# Segurança — modelo de ameaças

O que o Foods and Goods protege, de quem, com quais controles e o que fica por
conta de quem instala. Este documento descreve o sistema como ele está hoje;
revise-o a cada mudança de arquitetura, de dependência importante ou de forma
de instalação.

Para reportar uma vulnerabilidade, veja `SECURITY.md`. Para dados pessoais, veja
`06-lgpd.md`.

## 1. Cenário e premissas

- Instalação típica: um servidor na rede da loja, com Docker Compose (um
  container para a API e as telas, um para o PostgreSQL).
- Os usuários são **funcionários**, com login e cargo (gerente, atendente,
  cozinheiro, entregador). Clientes não acessam o sistema.
- O tráfego é **HTTP**. Em rede não confiável, é preciso colocar HTTPS na frente
  (item 6).
- Um só container de API: limites de requisição e conexões de tempo real vivem
  na memória dele.

## 2. O que protegemos (ativos)

| Ativo                                      | Por que importa                                               |
| ------------------------------------------ | ------------------------------------------------------------- |
| Dados pessoais de clientes e funcionários  | LGPD; confiança do cliente                                    |
| Credenciais (senhas em hash, `JWT_SECRET`) | Quem as tem se passa por qualquer funcionário                 |
| Registro de vendas, pagamentos e estoque   | Dinheiro e contabilidade; não pode ser adulterado em silêncio |
| Disponibilidade da cozinha e do caixa      | A loja para se o sistema cair no horário de pico              |
| Integridade do código e das dependências   | Um componente comprometido atinge todas as instalações        |

## 3. Quem pode atacar (atores)

| Ator                                           | Capacidade típica                                                |
| ---------------------------------------------- | ---------------------------------------------------------------- |
| Funcionário com cargo baixo (mal-intencionado) | Tem login; tenta fazer o que só o gerente pode                   |
| Pessoa na mesma rede (cliente no Wi-Fi)        | Vê o tráfego HTTP; tenta alcançar o servidor                     |
| Atacante externo, se a porta for exposta       | Varredura, força bruta de login, exploração de falhas conhecidas |
| Script ou automação                            | Muitas requisições; entradas malformadas                         |
| Cadeia de suprimentos                          | Dependência ou imagem comprometida                               |

## 4. Fronteiras de confiança

1. **Navegador ↔ API:** HTTP, nada confiável vindo do navegador. Toda entrada é
   validada no servidor; as telas são só conforto.
2. **API ↔ banco:** rede interna do Compose; o banco não publica porta.
3. **Build e dependências:** tudo que entra pelo `npm` e pela imagem base.

## 5. Ameaças e controles

| #   | Ameaça                                         | Controles que existem                                                                                                                                                                                                           | Risco residual                                                                                        |
| --- | ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| 1   | Adivinhar ou roubar senha                      | Hash scrypt com sal por senha; senha de 8 a 128 caracteres; limite de tentativas de login por IP e login (padrão 10 a cada 15 min); mesma mensagem e mesmo tempo de resposta para login inexistente, senha errada ou desativado | Senhas fracas escolhidas pelas pessoas; sem verificação em dois fatores                               |
| 2   | Token forjado, alterado ou reutilizado         | JWT HS256 com algoritmo fixo na verificação (recusa `alg: none`); `JWT_SECRET` obrigatório em produção; validade de 8 h; o token leva a "versão" da senha: trocar a senha invalida os tokens antigos                            | Token em `localStorage` fica exposto se houver XSS (mitigado pela CSP); em HTTP pode ser lido na rede |
| 3   | Escalada de privilégio                         | Cargos relidos do banco a cada requisição (desativar alguém ou encerrar um cargo vale na hora); rotas de cadastro e relatório exigem gerente; o gerente não remove o próprio acesso; testes de ponta a ponta de autorização     | Um gerente comprometido tem poder total (por desenho)                                                 |
| 4   | Injeção de SQL                                 | Prisma e consultas parametrizadas; nenhum SQL montado com texto do usuário; teste de ponta a ponta com carga de injeção                                                                                                         | —                                                                                                     |
| 5   | XSS (script injetado numa tela)                | React escapa o que exibe; o código não usa `innerHTML`; CSP `script-src 'self'` sem scripts inline nem de outros domínios                                                                                                       | `style-src` permite estilos inline (necessário às telas)                                              |
| 6   | CSRF                                           | A autenticação é pelo cabeçalho `Authorization`, não por cookie: o navegador não o envia sozinho; CORS fechado por padrão                                                                                                       | —                                                                                                     |
| 7   | Clickjacking                                   | CSP `frame-ancestors 'none'`                                                                                                                                                                                                    | —                                                                                                     |
| 8   | Arquivo malicioso na foto do produto           | Só o gerente envia; tipo conferido pelos primeiros bytes (JPEG, PNG ou WebP, nunca SVG); até 512 KB; servido com o tipo correto e `nosniff`                                                                                     | A imagem é pública por URL (o `<img>` não envia token)                                                |
| 9   | Negação de serviço                             | Limite de requisições por IP; corpo JSON até 100 KB; paginação máxima de 100; teto de 10 conexões de tempo real por login; custo do hash limitado pelo tamanho máximo da senha                                                  | Limite por container e por IP (ver item 6.3); nada contra um ataque distribuído                       |
| 10  | Vazamento de dados em respostas, cache ou logs | O hash da senha nunca sai da API; `Cache-Control: no-store` nas respostas; logs sem corpo, query string, senha ou token; erros sem nomes de coluna nem pilha                                                                    | O log guarda o id do funcionário e a rota (necessário para auditoria)                                 |
| 11  | Dado pessoal exposto a quem não deve vê-lo     | Exportação e exclusão de dados só pelo gerente; anonimização de quem pede a exclusão                                                                                                                                            | Todo funcionário logado consulta clientes (necessário ao atendimento)                                 |
| 12  | Adulteração do histórico do pedido             | Histórico de status só aceita inserção (trigger do banco); o status atual é derivado dele; pagamentos estornados ficam registrados, não apagados                                                                                | Quem tem acesso direto ao banco pode alterar tudo                                                     |
| 13  | Quem fez o quê (repúdio)                       | Cada requisição tem um id (`X-Request-Id`) e o log traz o funcionário; o pedido registra o atendente                                                                                                                            | Os logs ficam no Docker: sem rotação nem envio para fora, se perdem                                   |
| 14  | Invasão pelo container ou pelo servidor        | Imagem sem ferramentas de build; usuário sem privilégios; sistema de arquivos só leitura; sem capacidades do Linux; sem ganho de privilégio; banco sem porta publicada                                                          | Segurança do servidor, do Docker e da rede é de quem instala                                          |
| 15  | Dependência ou imagem comprometida             | `package-lock.json` versionado; `npm audit` sem vulnerabilidades conhecidas; Dependabot semanal; GitGuardian e o CI a cada push; versões corrigidas das dependências do CLI do Prisma por `overrides`                           | Falha ainda desconhecida em uma dependência                                                           |

## 6. O que fica por conta de quem instala

Itens que o sistema não resolve sozinho, em ordem de importância:

1. **HTTPS.** Sem ele, senha e token trafegam em texto claro. Coloque um proxy
   reverso com certificado na frente da API (Caddy, Nginx, Traefik) e, depois,
   ligue o HSTS em `backend/src/middlewares/seguranca.ts`.
2. **Credenciais próprias.** Nunca use os valores dos exemplos (`admin12345`,
   `senha12345`, as senhas do `.env.example`). Gere `JWT_SECRET`, senha do banco
   e senha do gerente novos em cada instalação, e não reaproveite os de teste.
   Trocar o `JWT_SECRET` derruba todos os logins.
3. **Proxy e limite por IP.** O backend não configura `trust proxy`. Atrás de um
   proxy, a API enxerga o IP do proxy, e o limite por IP passa a valer para
   todos juntos. Antes de usar um proxy, ajuste o `trust proxy` do Express
   (ou desligue o limite global e limite no proxy). No Docker Desktop vale o
   mesmo: todas as máquinas chegam com o IP do gateway.
4. **Backup e restauração.** O volume `db_data` é o único lugar dos dados. Faça
   `pg_dump` com frequência, guarde fora do servidor e teste a restauração.
   Lembre que o backup contém dados pessoais.
5. **Rede.** Publique só a porta da aplicação, nunca a do banco; use firewall e
   evite expor o sistema à internet sem HTTPS e sem necessidade.
6. **Atualizações.** Atualize o sistema, a imagem do Postgres e o Docker; acompanhe
   os avisos de segurança.
7. **Pessoas.** Desative a conta de quem sai da equipe; dê a cada um só o cargo
   que precisa; não compartilhe logins.
8. **Logs.** Configure a rotação dos logs do Docker (`max-size`) e, se precisar
   de auditoria, envie-os para fora do servidor.

## 7. Como conferir

- `cd backend && npm run test:e2e` roda os testes de segurança (login,
  tokens forjados, permissões por cargo, bloqueio de tentativas, entradas
  malformadas, cabeçalhos e cache, limite de conexões).
- `cd backend && npm audit --omit=dev` e `cd frontend && npm audit`.
- `curl -I http://<servidor>/login` mostra a CSP, a Permissions-Policy e o
  `X-Robots-Tag`.

## 8. Fora do escopo atual

Verificação em dois fatores, bloqueio de conta por tempo, rotação automática de
chaves, criptografia dos dados em repouso no banco, SIEM e pentest externo. São
caminhos naturais se o uso crescer.
