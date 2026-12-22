export abstract class FiguraGeometrica {
    private nombre:string;

    constructor(nombre: string) {
        this.nombre = nombre;
    }

    public getNombre(): string {
        return this.nombre;
    }

    public abstract calcularPerimetro(): number;
}