import { FiguraGeometrica } from "./figura.geometrica.model";

export class TrianguloEscaleno extends FiguraGeometrica {
    protected ladoA: number;
    private ladoB: number;
    private ladoC: number;

    constructor(ladoA: number, ladoB: number, ladoC: number, nombre = 'Triángulo Escaleno') {
        super(nombre);
        this.ladoA = ladoA;
        this.ladoB = ladoB;
        this.ladoC = ladoC;
    }

    public getLadoA(): number {
        return this.ladoA;
    }
    
    public getLadoB(): number {
        return this.ladoB
    }

    public getLadoC(): number {
        return this.ladoC
    }

    public override calcularPerimetro(): number {
        return this.ladoA + this.ladoB + this.ladoC;
    }
}