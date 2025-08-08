// Empleado.ts
import { Persona } from "./Persona";

export class Empleado extends Persona {
  private sueldo: number = 0;

  public cargarSueldo(monto: number): void {
    if (monto < 0) throw new RangeError("El sueldo no puede ser negativo.");
    this.sueldo = monto;
  }

  public imprimirSueldo(): string {
    return `Sueldo: $${this.sueldo.toFixed(2)}`;
  }

  public mostrarDatos(): string {
    return `Empleado: ${this.nombre} ${this.apellido}
Dirección: ${this.direccion}
Teléfono: ${this.telefono}
Edad: ${this.edad} (${this.esMayorDeEdad()})
${this.imprimirSueldo()}`;
  }
}
