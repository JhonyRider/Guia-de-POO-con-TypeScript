"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Empleado = void 0;
// Empleado.ts
const Persona_1 = require("./Persona");
class Empleado extends Persona_1.Persona {
    constructor() {
        super(...arguments);
        this.sueldo = 0;
    }
    cargarSueldo(monto) {
        if (monto < 0)
            throw new RangeError("El sueldo no puede ser negativo.");
        this.sueldo = monto;
    }
    imprimirSueldo() {
        return `Sueldo: $${this.sueldo.toFixed(2)}`;
    }
    mostrarDatos() {
        return `Empleado: ${this.nombre} ${this.apellido}
Dirección: ${this.direccion}
Teléfono: ${this.telefono}
Edad: ${this.edad} (${this.esMayorDeEdad()})
${this.imprimirSueldo()}`;
    }
}
exports.Empleado = Empleado;
//# sourceMappingURL=Empleado.js.map