import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-resumen-app',
  templateUrl: './resumen-app.component.html',
  styleUrls: ['./resumen-app.component.scss'],
  standalone: false,
})
export class ResumenAppComponent{

  constructor() { }
  //Agregue esto
   @Input() tipo = '';

}
