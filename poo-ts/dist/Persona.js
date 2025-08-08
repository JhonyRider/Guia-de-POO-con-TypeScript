"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Persona = void 0;
// Persona.ts
class Persona {
    constructor(nombre, apellido, direccion, telefono, edad) {
        this.nombre = nombre;
        this.apellido = apellido;
        this.direccion = direccion;
        this.telefono = telefono;
        this.edad = edad;
        if (!nombre.trim() || !apellido.trim())
            throw new Error("Nombre y apellido son obligatorios.");
        if (edad < 0)
            throw new RangeError("La edad no puede ser negativa.");
    }
    esMayorDeEdad() {
        return this.edad >= 18 ? "Es mayor de edad" : "No es mayor de edad";
    }
}
exports.Persona = Persona;
//# sourceMappingURL=Persona.js.map