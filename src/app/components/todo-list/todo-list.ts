import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { FormsModule } from '@angular/forms';   
import { Task } from '../../models/task';

@Component({
  selector: 'app-todo-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './todo-list.html',
  styleUrl: './todo-list.css'
})
export class TodoListComponent {
  tasks: Task[] = [];
  newTaskTitle: string = '';
  
  // Variable para controlar el filtro actual
  currentFilter: 'todas' | 'pendientes' | 'completadas' = 'todas';

  addTask() {
    if (this.newTaskTitle.trim()) {
      const newTask: Task = {
        id: Date.now(),
        title: this.newTaskTitle,
        completed: false,
        createdAt: new Date()
      };
      this.tasks.push(newTask);
      this.newTaskTitle = '';
    }
  }

  toggleTask(taskId: number) {
    const task = this.tasks.find(t => t.id === taskId);
    if (task) {
      task.completed = !task.completed;
    }
  }

  deleteTask(taskId: number) {
    this.tasks = this.tasks.filter(t => t.id !== taskId);
  }

  // --- NUEVAS FUNCIONES PARA FILTROS Y LIMPIEZA ---

  setFilter(filter: 'todas' | 'pendientes' | 'completadas') {
    this.currentFilter = filter;
  }

  get filteredTasks(): Task[] {
    if (this.currentFilter === 'pendientes') {
      return this.tasks.filter(t => !t.completed);
    } else if (this.currentFilter === 'completadas') {
      return this.tasks.filter(t => t.completed);
    }
    return this.tasks;
  }

  clearCompleted() {
    this.tasks = this.tasks.filter(t => !t.completed);
  }

  clearAll() {
    this.tasks = [];
  }

  // --- CONTADORES ---

  get totalTasks(): number {
    return this.tasks.length;
  }

  get completedTasks(): number {
    return this.tasks.filter(t => t.completed).length;
  }

  get pendingTasks(): number {
    return this.tasks.filter(t => !t.completed).length;
  }
}