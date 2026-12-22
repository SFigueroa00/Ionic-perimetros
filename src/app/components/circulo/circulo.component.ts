import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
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
import  { Circulo } from '../../models/circulo.model';

@Component({
  selector: 'app-circulo',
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
  templateUrl: './circulo.component.html',
  styleUrls : ['./circulo.component.scss'],
})

export class CirculoComponent {
  radio: number | null = null;
  perimetro: number | null = null;
  mensajeError: string = '';

  calcularPerimetro(): void {
    const valorRadio = Number(this.radio);
    if (this.radio === null || Number.isNaN(valorRadio) || valorRadio <= 0) {
      this.perimetro = null;
      this.mensajeError = 'Ingrese un radio mayor que 0.';
      return;
    }
    this.mensajeError = '';
    const circulo = new Circulo(valorRadio);
    this.perimetro = circulo.calcularPerimetro();
}
}