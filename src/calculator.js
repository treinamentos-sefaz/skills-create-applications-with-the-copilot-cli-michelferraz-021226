#!/usr/bin/env node
/**
 * Calculadora CLI
 *
 * Operações suportadas:
 *   add        (addition / adição)              a + b
 *   subtract   (subtraction / subtração)        a - b
 *   multiply   (multiplication / multiplicação)  a * b
 *   divide     (division / divisão)              a / b  (division by zero throws an error)
 *   modulo     (resto da divisão)               a % b  (modulo by zero throws an error)
 *   power      (exponentiation / potência)       base ^ exponent
 *   squareRoot (square root / raiz quadrada)     √n     (negative numbers throw an error)
 *
 * Uso: node src/calculator.js <operação> <número1> [número2]
 * Exemplo: node src/calculator.js add 2 3
 *          node src/calculator.js squareRoot 16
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

// Modulo (resto da divisão)
function modulo(a, b) {
  if (b === 0) {
    throw new Error('Módulo por zero não é permitido.');
  }
  return a % b;
}

// Power / exponentiation (potência)
function power(base, exponent) {
  return Math.pow(base, exponent);
}

// Square root (raiz quadrada)
function squareRoot(n) {
  if (n < 0) {
    throw new Error('Não é possível calcular a raiz quadrada de número negativo.');
  }
  return Math.sqrt(n);
}

// Cada operação com o número de operandos que ela espera
const operations = {
  add: { fn: add, arity: 2 },
  subtract: { fn: subtract, arity: 2 },
  multiply: { fn: multiply, arity: 2 },
  divide: { fn: divide, arity: 2 },
  modulo: { fn: modulo, arity: 2 },
  power: { fn: power, arity: 2 },
  squareRoot: { fn: squareRoot, arity: 1 },
};

function main(args) {
  const [operation, ...rawOperands] = args;
  const op = Object.hasOwn(operations, operation) ? operations[operation] : undefined;

  if (!operation) {
    throw new Error(
      'Uso: node src/calculator.js <add|subtract|multiply|divide|modulo|power|squareRoot> <número1> [número2]'
    );
  }
  if (!op) {
    throw new Error(
      `Operação desconhecida: "${operation}". Use add, subtract, multiply, divide, modulo, power ou squareRoot.`
    );
  }
  if (rawOperands.length !== op.arity) {
    throw new Error(`A operação "${operation}" requer ${op.arity} número(s).`);
  }

  const operands = rawOperands.map((raw) => (raw.trim() === '' ? NaN : Number(raw)));
  if (!operands.every(Number.isFinite)) {
    throw new Error('Argumentos inválidos: informe apenas números.');
  }

  return op.fn(...operands);
}

if (require.main === module) {
  try {
    console.log(main(process.argv.slice(2)));
  } catch (err) {
    console.error(`Erro: ${err.message}`);
    process.exit(1);
  }
}

module.exports = { add, subtract, multiply, divide, modulo, power, squareRoot };
