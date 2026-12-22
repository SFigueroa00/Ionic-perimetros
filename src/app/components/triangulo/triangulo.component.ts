import { Component} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent,
  IonItem,
  IonInput,
  IonButton,
  IonImg,
} from '@ionic/angular';
import { TrianguloEscaleno } from '../../models/triangulo-escaleno.model';

@Component ({
  selector: 'app-triangulo',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent,
    IonItem,
    IonInput,
    IonButton,
    IonImg,
  ],
  templateUrl: './triangulo.component.html',
  styleUrls: ['./triangulo.component.scss'],
})

export class TrianguloComponent {
  ladoA: number | null = null;
  ladoB: number | null = null;
  ladoC: number | null = null;
  perimetro: number | null = null;
  mensajeError = '';

  calcularPerimetro(): void {
    const a = Number(this.ladoA);
    const b = Number(this.ladoB);
    const c = Number(this.ladoC);
  
    if (
      this.ladoA === null || this.ladoB === null || this.ladoC === null ||
      [a, b, c].some((lado) => Number.isNaN(lado) || lado <= 0)
    ){
      this.perimetro = null;
      this.mensajeError = 'Ingrese valores mayores que 0 para los tres lados.';
      return;
    }
    this.mensajeError = '';
    const triangulo = new TrianguloEscaleno (a, b, c);
    this.perimetro = triangulo.calcularPerimetro();
  }
}
