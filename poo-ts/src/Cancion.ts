export class Cancion {
  public titulo: string;
  public genero: string;
  private autor: string = "";

  constructor(titulo: string, genero: string) {
    if (!titulo.trim()) throw new Error("El título no puede estar vacío.");
    if (!genero.trim()) throw new Error("El género no puede estar vacío.");
    this.titulo = titulo;
    this.genero = genero;
  }

  public setAutor(autor: string): void {
    if (!autor.trim()) throw new Error("El autor no puede estar vacío.");
    this.autor = autor;
  }

  public getAutor(): string {
    return this.autor;
  }

  public mostrarDatos(): string {
    return `Título: ${this.titulo}
Género: ${this.genero}
Autor: ${this.autor || "(desconocido)"}`;
  }
}