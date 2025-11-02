import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { ITodo } from './Itodo';
import * as TodoActions from './store/todo.actions';
import {
  selectAllTodos,
  selectTodosError,
  selectTodosLoading,
} from './store/todo.selectors';

@Component({
  imports: [CommonModule],
  selector: 'app-root',
  template: `
    <div *ngIf="loading$ | async">Loading...</div>
    <div *ngIf="error$ | async as error" style="color: red">
      Error: {{ error }}
    </div>
    <div *ngFor="let todo of todos$ | async">
      {{ todo.title }}
      {{ todo.completed }}
      <button (click)="update(todo)">Update</button>
      <button (click)="delete(todo)">Delete</button>
    </div>
  `,
  styles: [],
})
export class AppComponent implements OnInit {
  todos$: Observable<ITodo[]>;
  loading$: Observable<boolean>;
  error$: Observable<string | null>;

  private store = inject(Store);

  constructor() {
    this.todos$ = this.store.select(selectAllTodos);
    this.loading$ = this.store.select(selectTodosLoading);
    this.error$ = this.store.select(selectTodosError);
  }

  ngOnInit(): void {
    this.store.dispatch(TodoActions.loadTodos());
  }

  update(todo: ITodo): void {
    this.store.dispatch(TodoActions.updateTodo({ todo }));
  }

  delete(todo: ITodo): void {
    this.store.dispatch(TodoActions.deleteTodo({ id: todo.id }));
  }
}
