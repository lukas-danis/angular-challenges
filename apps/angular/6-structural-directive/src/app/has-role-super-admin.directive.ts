import { Directive, Input, TemplateRef, ViewContainerRef } from '@angular/core';
import { UserStore } from './user.store';

@Directive({
  standalone: true,
  selector: '[hasRoleSuperAdmin]',
})
export class HasRoleSuperAdminDirective {
  private hasView = false;

  user$ = this.userStore.user$;

  constructor(
    private templateRef: TemplateRef<any>,
    private viewContainer: ViewContainerRef,
    private userStore: UserStore,
  ) {}

  @Input() set hasRoleSuperAdmin(condition: boolean) {
    let hasRoleSuperAdmin = false;

    this.user$.subscribe((user) => {
      hasRoleSuperAdmin = user?.isAdmin || false;
      if (hasRoleSuperAdmin && !this.hasView) {
        this.viewContainer.createEmbeddedView(this.templateRef);
        this.hasView = true;
      } else if (!hasRoleSuperAdmin && this.hasView) {
        this.viewContainer.clear();
        this.hasView = false;
      }
    });
  }
}
