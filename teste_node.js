// Programa de testes em Node.js — mini framework de testes do zero.
// Testa funções de exemplo e imprime quantos testes foram aprovados.

// ---- Funções sendo testadas ----
function soma(a, b) {
  return a + b;
}
function media(numeros) {
  if (!numeros.length) return 0;
  return numeros.reduce((s, n) => s + n, 0) / numeros.length;
}
function palindromo(texto) {
  const limpo = texto.toLowerCase().replace(/[^a-z0-9]/g, "");
  return limpo === [...limpo].reverse().join("");
}
function fatorial(n) {
  if (n < 0) throw new Error("Fatorial de número negativo não existe");
  return n <= 1 ? 1 : n * fatorial(n - 1);
}

// ---- Mini framework ----
let aprovados = 0;
let reprovados = 0;

function teste(nome, funcao) {
  try {
    funcao();
    aprovados++;
    console.log(`  ✅ ${nome}`);
  } catch (erro) {
    reprovados++;
    console.log(`  ❌ ${nome} — ${erro.message}`);
  }
}

function igual(obtido, esperado) {
  if (obtido !== esperado) {
    throw new Error(`esperado ${JSON.stringify(esperado)}, obtido ${JSON.stringify(obtido)}`);
  }
}
function lancaErro(funcao) {
  try {
    funcao();
  } catch {
    return;
  }
  throw new Error("era para lançar erro, mas não lançou");
}

// ---- Testes ----
console.log("=== Testes em Node.js ===");
teste("soma(2, 3) = 5", () => igual(soma(2, 3), 5));
teste("soma(-1, 1) = 0", () => igual(soma(-1, 1), 0));
teste("media([10, 8, 6]) = 8", () => igual(media([10, 8, 6]), 8));
teste("media([]) = 0", () => igual(media([]), 0));
teste("'arara' é palíndromo", () => igual(palindromo("arara"), true));
teste("'Socorram-me, subi no ônibus em Marrocos' sem acento", () =>
  igual(palindromo("Socorram me subi no onibus em Marrocos"), true));
teste("'node' não é palíndromo", () => igual(palindromo("node"), false));
teste("fatorial(5) = 120", () => igual(fatorial(5), 120));
teste("fatorial(0) = 1", () => igual(fatorial(0), 1));
teste("fatorial(-1) lança erro", () => lancaErro(() => fatorial(-1)));

console.log(`\nResultado: ${aprovados} aprovados, ${reprovados} reprovados`);
if (reprovados > 0) process.exit(1);
console.log("Todos os testes passaram ✅");
