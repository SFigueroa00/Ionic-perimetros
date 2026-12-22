import { FiguraGeometrica } from './figura.geometrica.model';

export class Circulo extends FiguraGeometrica {
    private radio: number;

    constructor(radio: number) {
        super('Círculo');
        this.radio = radio;
    }

    public getRadio(): number {
        return this.radio;
    }

    public override calcularPerimetro(): number {
        return 2 * Math.PI * this.radio;
    }
}