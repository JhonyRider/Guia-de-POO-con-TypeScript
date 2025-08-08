"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CabeceraPagina = void 0;
class CabeceraPagina {
    constructor(titulo, color, fuente) {
        this.alineacion = "centro";
        this.establecerEstilos(titulo, color, fuente);
    }
    establecerEstilos(titulo, color, fuente) {
        if (!titulo.trim())
            throw new Error("El título no puede estar vacío.");
        if (!color.trim())
            throw new Error("El color no puede estar vacío.");
        if (!fuente.trim())
            throw new Error("La fuente no puede estar vacía.");
        this.titulo = titulo;
        this.color = color;
        this.fuente = fuente;
    }
    definirAlineacion(a) {
        this.alineacion = a;
    }
    imprimirPropiedades() {
        return `Título: ${this.titulo}
Color: ${this.color}
Fuente: ${this.fuente}
Alineación: ${this.alineacion}`;
    }
}
exports.CabeceraPagina = CabeceraPagina;
//# sourceMappingURL=CabeceraPagina.js.map