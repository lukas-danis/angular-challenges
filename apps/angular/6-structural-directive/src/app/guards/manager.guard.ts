import { inject } from '@angular/core';
import { CanMatchFn } from '@angular/router';
import { map, take } from 'rxjs/operators';
import { User } from '../user.model';
import { UserStore } from '../user.store';

export const managerGuard: CanMatchFn = (route, segments) => {
  const userStore = inject(UserStore) as UserStore;

  return userStore.user$.pipe(
    take(1),
    map((user: User | undefined) => user?.roles?.includes('MANAGER') || false),
  );
};
