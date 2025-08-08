import { CabeceraPagina } from "./CabeceraPagina";
import { Calculadora } from "./Calculadora";
import { Cancion } from "./Cancion";
import { Cuenta } from "./Cuenta";
import { Empleado } from "./Empleado";

// Ej.1
const cab = new CabeceraPagina("Mi Página", "azul", "Arial");
cab.definirAlineacion("centro");
console.log("--- Cabecera ---");
console.log(cab.imprimirPropiedades());

// Ej.2
const calc = new Calculadora();
console.log("\n--- Calculadora ---");
console.log("5 + 3 =", calc.sumar(5, 3));
console.log("6! =", calc.factorial(6));

// Ej.3
const song = new Cancion("Oceans", "Worship");
song.setAutor("Hillsong");
console.log("\n--- Canción ---");
console.log(song.mostrarDatos());

// Ej.4
const cuenta = new Cuenta("Ana", 10, "Ahorro", "001-123");
console.log("\n--- Cuenta ---");
console.log(cuenta.mostrarDatos());
console.log(cuenta.depositar());   // usa la cantidad inicial
console.log(cuenta.retirar(6));
console.log("Saldo:", cuenta.saldo());

// Ej.5
const emp = new Empleado("Luis", "Pérez", "Calle 1", "555-0101", 28);
emp.cargarSueldo(950);
console.log("\n--- Empleado ---");
console.log(emp.mostrarDatos());