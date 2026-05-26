import { Component, signal } from '@angular/core';
import { TodoListComponent } from './components/todo-list/todo-list'; // <-- 1. Importa la clase de tu componente

@Component({
  selector: 'app-root',
  imports: [TodoListComponent], // <-- 2. Agrégalo al arreglo de imports
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('ToDo-List');
}