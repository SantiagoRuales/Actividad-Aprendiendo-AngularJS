import { Injectable } from '@angular/core';

export interface Tarea {
  id: number;
  nombre: string;
  completada: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class TareasService {
  private tareas: Tarea[] = [
    { id: 1, nombre: 'Aprender Angular', completada: false },
    { id: 2, nombre: 'Crear componentes', completada: true },
    { id: 3, nombre: 'Implementar servicios', completada: false },
    { id: 4, nombre: 'Configurar routing', completada: false },
    { id: 5, nombre: 'Crear pipes personalizados', completada: false }
  ];

  constructor() { }

  getTareas(): Tarea[] {
    return this.tareas;
  }

  eliminarTarea(id: number): void {
    this.tareas = this.tareas.filter(tarea => tarea.id !== id);
  }

  agregarTarea(nombre: string): void {
    const nuevaId = Math.max(...this.tareas.map(t => t.id), 0) + 1;
    this.tareas.push({
      id: nuevaId,
      nombre,
      completada: false
    });
  }

  toggleCompletada(id: number): void {
    const tarea = this.tareas.find(t => t.id === id);
    if (tarea) {
      tarea.completada = !tarea.completada;
    }
  }
}
