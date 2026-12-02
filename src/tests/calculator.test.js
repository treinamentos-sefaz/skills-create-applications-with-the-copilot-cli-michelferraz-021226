const { add, subtract, multiply, divide, modulo, power, squareRoot } = require('../calculator');

describe('add (adição)', () => {
  test('2 + 3 = 5', () => expect(add(2, 3)).toBe(5));
  test('números negativos', () => expect(add(-2, -3)).toBe(-5));
  test('positivo + negativo', () => expect(add(5, -8)).toBe(-3));
  test('zero é elemento neutro', () => expect(add(7, 0)).toBe(7));
  test('decimais', () => expect(add(0.1, 0.2)).toBeCloseTo(0.3));
  test('números grandes', () => expect(add(1e15, 1e15)).toBe(2e15));
});

describe('subtract (subtração)', () => {
  test('10 - 4 = 6', () => expect(subtract(10, 4)).toBe(6));
  test('resultado negativo', () => expect(subtract(4, 10)).toBe(-6));
  test('números negativos', () => expect(subtract(-5, -3)).toBe(-2));
  test('subtrair zero', () => expect(subtract(9, 0)).toBe(9));
  test('decimais', () => expect(subtract(0.3, 0.1)).toBeCloseTo(0.2));
});

describe('multiply (multiplicação)', () => {
  test('45 * 2 = 90', () => expect(multiply(45, 2)).toBe(90));
  test('multiplicar por zero', () => expect(multiply(123, 0)).toBe(0));
  test('multiplicar por um', () => expect(multiply(8, 1)).toBe(8));
  test('sinais diferentes', () => expect(multiply(-4, 3)).toBe(-12));
  test('dois negativos', () => expect(multiply(-4, -3)).toBe(12));
  test('decimais', () => expect(multiply(1.5, 2)).toBe(3));
});

describe('divide (divisão)', () => {
  test('20 / 5 = 4', () => expect(divide(20, 5)).toBe(4));
  test('resultado decimal', () => expect(divide(7, 2)).toBe(3.5));
  test('dividir zero por número', () => expect(divide(0, 5)).toBe(0));
  test('sinais diferentes', () => expect(divide(-10, 2)).toBe(-5));
  test('dois negativos', () => expect(divide(-10, -2)).toBe(5));
  test('divisão por zero lança erro', () => {
    expect(() => divide(10, 0)).toThrow('Divisão por zero');
  });
  test('0 / 0 lança erro', () => {
    expect(() => divide(0, 0)).toThrow('Divisão por zero');
  });
});

describe('modulo (resto da divisão)', () => {
  test('5 % 2 = 1', () => expect(modulo(5, 2)).toBe(1));
  test('divisão exata retorna 0', () => expect(modulo(10, 5)).toBe(0));
  test('dividendo menor que divisor', () => expect(modulo(2, 5)).toBe(2));
  test('dividendo negativo', () => expect(modulo(-5, 2)).toBe(-1));
  test('decimais', () => expect(modulo(5.5, 2)).toBeCloseTo(1.5));
  test('módulo por zero lança erro', () => {
    expect(() => modulo(5, 0)).toThrow('Módulo por zero');
  });
});

describe('power (exponentiation)', () => {
  test('2 ^ 3 = 8', () => expect(power(2, 3)).toBe(8));
  test('expoente zero', () => expect(power(5, 0)).toBe(1));
  test('expoente um', () => expect(power(7, 1)).toBe(7));
  test('expoente negativo', () => expect(power(2, -2)).toBe(0.25));
  test('base negativa', () => expect(power(-2, 3)).toBe(-8));
  test('expoente fracionário', () => expect(power(9, 0.5)).toBe(3));
  test('0 ^ 0 = 1', () => expect(power(0, 0)).toBe(1));
});

describe('squareRoot (square root)', () => {
  test('√16 = 4', () => expect(squareRoot(16)).toBe(4));
  test('√0 = 0', () => expect(squareRoot(0)).toBe(0));
  test('√2 (irracional)', () => expect(squareRoot(2)).toBeCloseTo(1.41421356));
  test('decimais', () => expect(squareRoot(0.25)).toBe(0.5));
  test('número negativo lança erro', () => {
    expect(() => squareRoot(-1)).toThrow('raiz quadrada de número negativo');
  });
});

describe('CLI', () => {
  const { execFileSync } = require('child_process');
  const path = require('path');
  const run = (...args) => {
    try {
      return { out: execFileSync('node', [path.join(__dirname, '..', 'calculator.js'), ...args], { encoding: 'utf8', stdio: 'pipe' }).trim(), code: 0 };
    } catch (e) {
      return { out: e.stderr.trim(), code: e.status };
    }
  };

  test('operação válida', () => expect(run('add', '2', '3')).toEqual({ out: '5', code: 0 }));
  test('rejeita propriedades herdadas', () => {
    const r = run('constructor', '2', '3');
    expect(r.code).toBe(1);
    expect(r.out).toMatch('Operação desconhecida');
  });
  test('rejeita operandos não finitos', () => {
    expect(run('subtract', 'Infinity', 'Infinity').code).toBe(1);
    expect(run('modulo', '1e999', '2').code).toBe(1);
  });
});
