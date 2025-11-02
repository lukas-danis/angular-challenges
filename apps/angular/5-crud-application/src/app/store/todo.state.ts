import { ITodo } from '../Itodo';

export interface TodoState {
  todos: ITodo[];
  loading: boolean;
  error: string | null;
}

export const initialState: TodoState = {
  todos: [],
  loading: false,
  error: null,
};
