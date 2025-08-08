export declare class Cuenta {
    nombre: string;
    private cantidad;
    tipoCuenta: string;
    numeroCuenta: string;
    constructor(nombre: string, cantidad: number, tipoCuenta: string, numeroCuenta: string);
    depositar(): string;
    retirar(valor: number): string;
    mostrarDatos(): string;
    saldo(): number;
}
//# sourceMappingURL=Cuenta.d.ts.map