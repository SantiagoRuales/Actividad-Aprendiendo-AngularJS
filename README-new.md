# Aplicación de Aprendizaje Angular

Esta es una aplicación educativa creada para aprender los conceptos fundamentales de Angular, incluyendo todos los ejercicios de la **Parte 2 - Aplicación práctica**.

## 🎯 Objetivos de Aprendizaje

Esta aplicación implementa todos los conceptos fundamentales de Angular siguiendo las mejores prácticas del framework:

- **Componentes y Templates**
- **Data Binding e Interpolación**
- **Directivas Estructurales**
- **Servicios e Inyección de Dependencias**
- **Routing y Navegación**
- **Pipes Personalizados**

## 📚 Ejercicios Implementados

### ✅ Ejercicio 1: SaludoComponent
- Componente que muestra "Hola {{nombre}}"
- Uso de `[(ngModel)]` para two-way binding
- Input personalizable por el usuario

### ✅ Ejercicio 2: Lista de Tareas
- Implementación usando `*ngFor` para mostrar elementos
- Botón para eliminar tareas
- Funcionalidad para agregar nuevas tareas
- Estado de completado/pendiente

### ✅ Ejercicio 3: Routing
- Configuración de rutas `/inicio` y `/acerca`
- Navegación usando `routerLink`
- Componentes dedicados para cada ruta

### ✅ Ejercicio 4: TareasService
- Servicio para gestionar la lista de tareas
- Inyección de dependencias
- Métodos para CRUD de tareas

### ✅ Ejercicio 5: Pipe Personalizado
- Pipe `capitalizar` que pone la primera letra en mayúscula
- Transformación de datos en la vista
- Ejemplo de uso en múltiples contextos

## 🚀 Tecnologías Utilizadas

- **Angular 19** - Framework principal
- **TypeScript** - Lenguaje de programación
- **Angular CLI** - Herramientas de desarrollo
- **Angular Router** - Para navegación
- **Angular Forms** - Para formularios reactivos
- **CSS3** - Estilos personalizados

## 📦 Instalación y Ejecución

### Prerrequisitos
- Node.js (v20.17.0 o superior)
- npm (v10.8.2 o superior)
- Angular CLI (v19.2.19 o superior)

### Pasos para ejecutar

1. **Clonar el repositorio**
   ```bash
   git clone <url-del-repositorio>
   cd pipes
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Ejecutar en modo desarrollo**
   ```bash
   ng serve
   ```

4. **Abrir en el navegador**
   - Navega a `http://localhost:4200`
   - La aplicación se recargará automáticamente si cambias algún archivo

### Comandos útiles

```bash
# Compilar para producción
ng build

# Ejecutar tests
ng test

# Generar nuevos componentes
ng generate component nombre-componente

# Generar servicios
ng generate service services/nombre-servicio

# Generar pipes
ng generate pipe pipes/nombre-pipe
```

## 🏗️ Estructura del Proyecto

```
src/
├── app/
│   ├── acerca/                 # Componente "Acerca"
│   ├── inicio/                 # Componente principal con todos los ejercicios
│   ├── pipes/                  # Pipes personalizados
│   │   └── capitalizar.pipe.ts # Pipe para capitalizar texto
│   ├── saludo/                 # Componente de saludo con ngModel
│   ├── services/               # Servicios de la aplicación
│   │   └── tareas.service.ts   # Servicio para gestión de tareas
│   ├── tareas/                 # Componente de lista de tareas
│   ├── app.component.*         # Componente raíz
│   ├── app.config.ts           # Configuración de la aplicación
│   └── app.routes.ts           # Configuración de rutas
├── styles.css                  # Estilos globales
└── index.html                  # Página principal
```

## 🎨 Características de la Aplicación

### Navegación
- **Header** con navegación entre páginas
- **Routing** funcional entre `/inicio` y `/acerca`
- **Enlaces activos** con estilos diferenciados

### Página de Inicio
- Muestra todos los ejercicios en una sola vista
- Integración de todos los componentes
- Demostración del pipe personalizado

### Funcionalidades
- **Input interactivo** para el nombre en SaludoComponent
- **Lista dinámica** de tareas con agregar/eliminar
- **Persistencia** en memoria durante la sesión
- **Interfaz responsiva** y amigable

## 🧪 Conceptos de Angular Demostrados

| Concepto | Implementación | Ubicación |
|----------|----------------|-----------|
| **Components** | SaludoComponent, TareasComponent, etc. | `src/app/*/` |
| **Data Binding** | `{{}}`, `[]`, `()`, `[()]` | Templates |
| **Directives** | `*ngIf`, `*ngFor` | Templates HTML |
| **Services** | TareasService con `@Injectable` | `src/app/services/` |
| **DI** | Constructor injection | Componentes |
| **Routing** | RouterModule, Routes | `app.routes.ts` |
| **Pipes** | CapitalizarPipe personalizado | `src/app/pipes/` |

## 📖 Recursos de Aprendizaje

- [Documentación Oficial de Angular](https://angular.dev)
- [Angular CLI](https://angular.dev/tools/cli)
- [Angular Router](https://angular.dev/guide/routing)
- [Angular Forms](https://angular.dev/guide/forms)

## 🤝 Contribución

Este es un proyecto educativo. Para aprender más:

1. Experimenta modificando los componentes
2. Agrega nuevas funcionalidades
3. Prueba diferentes tipos de data binding
4. Crea tus propios pipes y servicios

## 📝 Licencia

Este proyecto es para fines educativos y de aprendizaje.

---

**¡Feliz aprendizaje con Angular! 🎉**