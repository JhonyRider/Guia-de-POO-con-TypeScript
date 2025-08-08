// Persona.ts
export abstract class Persona {
  constructor(
    public nombre: string,
    public apellido: string,
    public direccion: string,
    public telefono: string,
    public edad: number
  ) {
    if (!nombre.trim() || !apellido.trim()) throw new Error("Nombre y apellido son obligatorios.");
    if (edad < 0) throw new RangeError("La edad no puede ser negativa.");
  }

  public esMayorDeEdad(): string {
    return this.edad >= 18 ? "Es mayor de edad" : "No es mayor de edad";
  }

  public abstract mostrarDatos(): string;
}