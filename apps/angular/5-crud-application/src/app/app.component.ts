import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { ITodo } from './Itodo';
import { AppService } from './app.service';

@Component({
  imports: [CommonModule],
  selector: 'app-root',
  template: `
    <div *ngFor="let todo of todos">
      {{ todo.title }}
      {{ todo.completed }}
      <button (click)="update(todo)">Update</button>
      <button (click)="delete(todo)">Delete</button>
    </div>
  `,
  styles: [],
})
export class AppComponent implements OnInit {
  todos!: ITodo[];

  private service = inject(AppService);

  ngOnInit(): void {
    this.service.getTodos().subscribe((todos) => {
      console.log(todos);
      this.todos = todos;
    });
  }

  update(todo: ITodo) {
    this.service.updateTodo(todo).subscribe((todoUpdated: ITodo) => {
      this.todos[todoUpdated.id - 1] = todoUpdated;
    });
  }

  delete(todo: ITodo) {
    this.service.deleteTodo(todo.id).subscribe(() => {
      this.todos = this.todos.filter((t) => t.id !== todo.id);
    });
  }
}
