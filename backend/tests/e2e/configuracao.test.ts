import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { api } from "./apoio.ts";

describe("configuração pública da instalação", () => {
  it("é aberta (a tela de login precisa dela) e traz só marca e contatos de privacidade", async () => {
    const r = await api("GET", "/configuracao");
    assert.equal(r.status, 200);
    assert.deepEqual(Object.keys(r.corpo).sort(), ["nome", "privacidade"]);
    assert.equal(typeof r.corpo.nome, "string");
    assert.ok(r.corpo.nome.length > 0);
    assert.deepEqual(Object.keys(r.corpo.privacidade).sort(), [
      "contato",
      "encarregado",
    ]);
    // Sem encarregado configurado, nada de objeto vazio: é `null`.
    assert.ok(
      r.corpo.privacidade.encarregado === null ||
        typeof r.corpo.privacidade.encarregado.nome === "string",
    );
  });

  it("não vaza segredos nem outras variáveis de ambiente", async () => {
    const texto = JSON.stringify((await api("GET", "/configuracao")).corpo);
    for (const segredo of ["JWT", "SENHA", "PASSWORD", "DATABASE"]) {
      assert.ok(!texto.toUpperCase().includes(segredo), segredo);
    }
  });
});
