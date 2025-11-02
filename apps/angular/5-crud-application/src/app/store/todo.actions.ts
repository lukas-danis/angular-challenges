import { createAction, props } from '@ngrx/store';
import { ITodo } from '../Itodo';

// Load Todos
export const loadTodos = createAction('[Todo] Load Todos');

export const loadTodosSuccess = createAction(
  '[Todo] Load Todos Success',
  props<{ todos: ITodo[] }>(),
);

export const loadTodosFailure = createAction(
  '[Todo] Load Todos Failure',
  props<{ error: string }>(),
);

// Update Todo
export const updateTodo = createAction(
  '[Todo] Update Todo',
  props<{ todo: ITodo }>(),
);

export const updateTodoSuccess = createAction(
  '[Todo] Update Todo Success',
  props<{ todo: ITodo }>(),
);

export const updateTodoFailure = createAction(
  '[Todo] Update Todo Failure',
  props<{ error: string }>(),
);

// Delete Todo
export const deleteTodo = createAction(
  '[Todo] Delete Todo',
  props<{ id: number }>(),
);

export const deleteTodoSuccess = createAction(
  '[Todo] Delete Todo Success',
  props<{ id: number }>(),
);

export const deleteTodoFailure = createAction(
  '[Todo] Delete Todo Failure',
  props<{ error: string }>(),
);
