import test from "node:test";
import assert from "node:assert/strict";
import { validarDoacao } from "../src/lib/validacaoDoacao.ts";

test("aceita doacao valida com quantidade positiva e validade posterior a data da doacao", () => {
  const resultado = validarDoacao({
    doador: "Supermercado Boa Compra",
    quantidade: 50,
    data: "2026-11-30",
    validade: "2027-03-15",
  });

  assert.equal(resultado.valido, true);
  assert.equal(resultado.erro, null);
});

test("recusa doacao com quantidade negativa", () => {
  const resultado = validarDoacao({
    doador: "Supermercado Boa Compra",
    quantidade: -10,
    data: "2026-11-30",
    validade: "2027-03-15",
  });

  assert.equal(resultado.valido, false);
  assert.match(resultado.erro ?? "", /maior que zero/i);
});

test("recusa doacao com quantidade igual a zero", () => {
  const resultado = validarDoacao({
    doador: "Industria Clean",
    quantidade: 0,
    data: "2026-11-30",
    validade: "2027-03-15",
  });

  assert.equal(resultado.valido, false);
  assert.match(resultado.erro ?? "", /maior que zero/i);
});

test("recusa doacao com data de validade anterior a data da doacao", () => {
  const resultado = validarDoacao({
    doador: "Doacao Pessoa Fisica",
    quantidade: 12,
    data: "2026-11-30",
    validade: "2026-11-29",
  });

  assert.equal(resultado.valido, false);
  assert.match(resultado.erro ?? "", /anterior/i);
});

test("recusa doacao sem nome do doador", () => {
  const resultado = validarDoacao({
    doador: "   ",
    quantidade: 5,
    data: "2026-11-30",
    validade: "2026-12-30",
  });

  assert.equal(resultado.valido, false);
  assert.match(resultado.erro ?? "", /doador/i);
});
