import { Directive, Input, TemplateRef, ViewContainerRef } from '@angular/core';
import { Role } from './user.model';
import { UserStore } from './user.store';

@Directive({
  standalone: true,
  selector: '[hasRole]',
})
export class HasRoleDirective {
  private hasView = false;

  user$ = this.userStore.user$;

  constructor(
    private templateRef: TemplateRef<any>,
    private viewContainer: ViewContainerRef,
    private userStore: UserStore,
  ) {}

  @Input() set hasRole(role: Role | Role[]) {
    let canShow = false;
    const roleArray = Array.isArray(role) ? role : [role];

    this.user$.subscribe((user) => {
      canShow = roleArray.some((r) => user?.roles.includes(r));

      if (canShow && !this.hasView) {
        this.viewContainer.createEmbeddedView(this.templateRef);
        this.hasView = true;
      } else if (!canShow && this.hasView) {
        this.viewContainer.clear();
        this.hasView = false;
      }
    });
  }
}
