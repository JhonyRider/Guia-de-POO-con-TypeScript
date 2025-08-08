"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const CabeceraPagina_1 = require("./CabeceraPagina");
const Calculadora_1 = require("./Calculadora");
const Cancion_1 = require("./Cancion");
const Cuenta_1 = require("./Cuenta");
const Empleado_1 = require("./Empleado");
// Ej.1
const cab = new CabeceraPagina_1.CabeceraPagina("Mi Página", "azul", "Arial");
cab.definirAlineacion("centro");
console.log("--- Cabecera ---");
console.log(cab.imprimirPropiedades());
// Ej.2
const calc = new Calculadora_1.Calculadora();
console.log("\n--- Calculadora ---");
console.log("5 + 3 =", calc.sumar(5, 3));
console.log("6! =", calc.factorial(6));
// Ej.3
const song = new Cancion_1.Cancion("Oceans", "Worship");
song.setAutor("Hillsong");
console.log("\n--- Canción ---");
console.log(song.mostrarDatos());
// Ej.4
const cuenta = new Cuenta_1.Cuenta("Ana", 10, "Ahorro", "001-123");
console.log("\n--- Cuenta ---");
console.log(cuenta.mostrarDatos());
console.log(cuenta.depositar()); // usa la cantidad inicial
console.log(cuenta.retirar(6));
console.log("Saldo:", cuenta.saldo());
// Ej.5
const emp = new Empleado_1.Empleado("Luis", "Pérez", "Calle 1", "555-0101", 28);
emp.cargarSueldo(950);
console.log("\n--- Empleado ---");
console.log(emp.mostrarDatos());
//# sourceMappingURL=index.js.map