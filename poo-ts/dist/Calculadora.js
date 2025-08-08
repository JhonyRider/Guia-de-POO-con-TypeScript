"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Calculadora = void 0;
class Calculadora {
    sumar(a, b) { return a + b; }
    restar(a, b) { return a - b; }
    multiplicar(a, b) { return a * b; }
    dividir(a, b) {
        if (b === 0)
            throw new RangeError("No se puede dividir entre 0.");
        return a / b;
    }
    potencia(base, exponente) {
        return base ** exponente; // soporta negativos
    }
    factorial(n) {
        if (!Number.isInteger(n) || n < 0)
            throw new RangeError("n debe ser entero >= 0");
        let r = 1;
        for (let i = 2; i <= n; i++)
            r *= i;
        return r;
    }
}
exports.Calculadora = Calculadora;
//# sourceMappingURL=Calculadora.js.map