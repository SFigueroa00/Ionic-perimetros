import { TrianguloEscaleno } from "./triangulo-escaleno.model";
 export class TrianguloEquilatero extends TrianguloEscaleno {
    constructor(ladoA: number) {
        super(ladoA, ladoA, ladoA,  'Triángulo Equilátero');
    }
 }