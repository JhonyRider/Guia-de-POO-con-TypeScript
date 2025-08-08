"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Cancion = void 0;
class Cancion {
    constructor(titulo, genero) {
        this.autor = "";
        if (!titulo.trim())
            throw new Error("El título no puede estar vacío.");
        if (!genero.trim())
            throw new Error("El género no puede estar vacío.");
        this.titulo = titulo;
        this.genero = genero;
    }
    setAutor(autor) {
        if (!autor.trim())
            throw new Error("El autor no puede estar vacío.");
        this.autor = autor;
    }
    getAutor() {
        return this.autor;
    }
    mostrarDatos() {
        return `Título: ${this.titulo}
Género: ${this.genero}
Autor: ${this.autor || "(desconocido)"}`;
    }
}
exports.Cancion = Cancion;
//# sourceMappingURL=Cancion.js.map