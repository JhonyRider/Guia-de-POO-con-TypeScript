export class Calculadora {
  public sumar(a: number, b: number): number { return a + b; }
  public restar(a: number, b: number): number { return a - b; }
  public multiplicar(a: number, b: number): number { return a * b; }

  public dividir(a: number, b: number): number {
    if (b === 0) throw new RangeError("No se puede dividir entre 0.");
    return a / b;
  }

  public potencia(base: number, exponente: number): number {
    return base ** exponente; // soporta negativos
  }

  public factorial(n: number): number {
    if (!Number.isInteger(n) || n < 0) throw new RangeError("n debe ser entero >= 0");
    let r = 1;
    for (let i = 2; i <= n; i++) r *= i;
    return r;
  }
}