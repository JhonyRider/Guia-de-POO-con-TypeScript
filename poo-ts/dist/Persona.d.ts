export declare abstract class Persona {
    nombre: string;
    apellido: string;
    direccion: string;
    telefono: string;
    edad: number;
    constructor(nombre: string, apellido: string, direccion: string, telefono: string, edad: number);
    esMayorDeEdad(): string;
    abstract mostrarDatos(): string;
}
//# sourceMappingURL=Persona.d.ts.map