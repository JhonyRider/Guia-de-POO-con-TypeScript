"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Cuenta = void 0;
class Cuenta {
    constructor(nombre, cantidad, tipoCuenta, numeroCuenta) {
        if (!nombre.trim())
            throw new Error("El nombre no puede estar vacío.");
        if (cantidad < 0)
            throw new RangeError("La cantidad inicial no puede ser negativa.");
        if (!tipoCuenta.trim())
            throw new Error("El tipo de cuenta no puede estar vacío.");
        if (!numeroCuenta.trim())
            throw new Error("El número de cuenta no puede estar vacío.");
        this.nombre = nombre;
        this.cantidad = cantidad;
        this.tipoCuenta = tipoCuenta;
        this.numeroCuenta = numeroCuenta;
    }
    depositar() {
        if (this.cantidad < 5) {
            return "El valor a depositar debe ser mayor a $5.00";
        }
        return `Depósito realizado correctamente. Cantidad depositada: $${this.cantidad.toFixed(2)}`;
    }
    retirar(valor) {
        if (valor < 5)
            return "El retiro debe ser mayor o igual a $5.00";
        if (this.cantidad <= 0 || valor > this.cantidad)
            return "No hay fondos suficientes en la cuenta.";
        this.cantidad -= valor;
        return `Ha retirado $${valor.toFixed(2)}. Saldo restante: $${this.cantidad.toFixed(2)}`;
    }
    mostrarDatos() {
        return `Nombre: ${this.nombre}
Tipo de cuenta: ${this.tipoCuenta}
Número de cuenta: ${this.numeroCuenta}`;
    }
    // helper para pruebas
    saldo() { return this.cantidad; }
}
exports.Cuenta = Cuenta;
//# sourceMappingURL=Cuenta.js.map