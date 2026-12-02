#!/usr/bin/env node
/**
 * Calculadora CLI
 *
 * Operações suportadas:
 *   add        (adição)        a + b
 *   subtract   (subtração)     a - b
 *   multiply   (multiplicação) a * b
 *   divide     (divisão)       a / b  (divisão por zero gera erro)
 *
 * Uso: node src/calculator.js <operação> <número1> <número2>
 * Exemplo: node src/calculator.js add 2 3
 */

// Adição
function add(a, b) {
  return a + b;
}

// Subtração
function subtract(a, b) {
  return a - b;
}

// Multiplicação
function multiply(a, b) {
  return a * b;
}

// Divisão
function divide(a, b) {
  if (b === 0) {
    throw new Error('Divisão por zero não é permitida.');
  }
  return a / b;
}

const operations = { add, subtract, multiply, divide };

function main(args) {
  const [operation, rawA, rawB] = args;

  if (args.length !== 3) {
    throw new Error(
      'Uso: node src/calculator.js <add|subtract|multiply|divide> <número1> <número2>'
    );
  }

  const fn = operations[operation];
  if (!fn) {
    throw new Error(
      `Operação desconhecida: "${operation}". Use add, subtract, multiply ou divide.`
    );
  }

  const a = Number(rawA);
  const b = Number(rawB);
  if (rawA.trim() === '' || rawB.trim() === '' || Number.isNaN(a) || Number.isNaN(b)) {
    throw new Error('Argumentos inválidos: informe dois números.');
  }

  return fn(a, b);
}

if (require.main === module) {
  try {
    console.log(main(process.argv.slice(2)));
  } catch (err) {
    console.error(`Erro: ${err.message}`);
    process.exit(1);
  }
}

module.exports = { add, subtract, multiply, divide };
