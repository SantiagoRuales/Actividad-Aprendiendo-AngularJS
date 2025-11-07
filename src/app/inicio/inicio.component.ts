import { Component } from '@angular/core';
import { SaludoComponent } from '../saludo/saludo.component';
import { TareasComponent } from '../tareas/tareas.component';
import { CapitalizarPipe } from '../pipes/capitalizar.pipe';

@Component({
  selector: 'app-inicio',
  imports: [SaludoComponent, TareasComponent, CapitalizarPipe],
  templateUrl: './inicio.component.html',
  styleUrl: './inicio.component.css'
})
export class InicioComponent {
  tituloApp = 'aplicación de aprendizaje angular';
}
