export class CabeceraPagina {
  private titulo!: string;
  private color!: string;
  private fuente!: string;
  private alineacion: "centro" | "derecha" | "izquierda" = "centro";

  constructor(titulo: string, color: string, fuente: string) {
    this.establecerEstilos(titulo, color, fuente);
  }

  public establecerEstilos(titulo: string, color: string, fuente: string): void {
    if (!titulo.trim()) throw new Error("El título no puede estar vacío.");
    if (!color.trim()) throw new Error("El color no puede estar vacío.");
    if (!fuente.trim()) throw new Error("La fuente no puede estar vacía.");
    this.titulo = titulo;
    this.color = color;
    this.fuente = fuente;
  }

  public definirAlineacion(a: "centro" | "derecha" | "izquierda"): void {
    this.alineacion = a;
  }

  public imprimirPropiedades(): string {
    return `Título: ${this.titulo}
Color: ${this.color}
Fuente: ${this.fuente}
Alineación: ${this.alineacion}`;
  }
}