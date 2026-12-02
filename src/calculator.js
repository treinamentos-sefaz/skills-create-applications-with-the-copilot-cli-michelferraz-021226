#!/usr/bin/env node
/**
 * Calculadora CLI
 *
 * Operações suportadas:
 *   add        (addition / adição)              a + b
 *   subtract   (subtraction / subtração)        a - b
 *   multiply   (multiplication / multiplicação)  a * b
 *   divide     (division / divisão)              a / b  (division by zero throws an error)
 *
 * Uso: node src/calculator.js <operação> <número1> <número2>
 * Exemplo: node src/calculator.js add 2 3
 */

// Addition (adição)
function add(a, b) {
  return a + b;
}

// Subtraction (subtração)
function subtract(a, b) {
  return a - b;
}

// Multiplication (multiplicação)
function multiply(a, b) {
  return a * b;
}

// Division (divisão)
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
