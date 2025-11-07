import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TareasService, Tarea } from '../services/tareas.service';

@Component({
  selector: 'app-tareas',
  imports: [CommonModule, FormsModule],
  templateUrl: './tareas.component.html',
  styleUrl: './tareas.component.css'
})
export class TareasComponent implements OnInit {
  tareas: Tarea[] = [];
  nuevaTarea: string = '';

  constructor(private tareasService: TareasService) { }

  ngOnInit(): void {
    this.tareas = this.tareasService.getTareas();
  }

  eliminarTarea(id: number): void {
    this.tareasService.eliminarTarea(id);
    this.tareas = this.tareasService.getTareas();
  }

  agregarTarea(): void {
    if (this.nuevaTarea.trim()) {
      this.tareasService.agregarTarea(this.nuevaTarea.trim());
      this.tareas = this.tareasService.getTareas();
      this.nuevaTarea = '';
    }
  }

  toggleCompletada(id: number): void {
    this.tareasService.toggleCompletada(id);
    this.tareas = this.tareasService.getTareas();
  }
}
