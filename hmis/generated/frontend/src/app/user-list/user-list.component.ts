import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { WebUserControllerApi } from '../api/web-user-controller.api';

@Component({
  selector: 'app-user-list',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(call): enter_default_command_not_proven: several commands, Enter runs none -->
      <!-- TODO(ui_text): head_not_carried:meta -->
      <!-- TODO(ui_text): html_element_not_carried:script -->
      <!-- TODO(ui_text): html_element_not_carried:script -->
      <!-- TODO(ui_text): head_not_carried:title -->
      <!-- TODO(ui_text): script_not_carried -->
      <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(ui_text): html_element_not_carried:style -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <div class="d-flex justify-content-center align-items-center"><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --></div>
      <br>
      <br>
      <br>
      <br>
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:content -->
      <!-- TODO(widget): p:dataTable bound to webUserController.webUseLights not emitted: table_attributes_unsupported (ajax, column:rendered, column:sortBy, selection, selectionMode) -->
      <button type="button" (click)="removeUser()" [disabled]="submitting()">Remove</button>
      <button type="button" (click)="navigateToEditUser()" [disabled]="submitting()">Manage User</button>
      <button type="button" (click)="navigateToEditPasswordByAdmin()" [disabled]="submitting()">Manage Password</button>
      <button type="button" (click)="navigateToManageStaff()" [disabled]="submitting()">Manage Staff</button>
      <button type="button" (click)="navigateToManageDepartments()" [disabled]="submitting()">Manage User Departments</button>
      <button type="button" (click)="navigateToManageRoutes()" [disabled]="submitting()">Manage User Routes</button>
      <button type="button" (click)="navigateToManageUserRole()" [disabled]="submitting()">Manage User Role</button>
      <button type="button" (click)="navigateToManagePrivileges()" [disabled]="submitting()">Manage Privileges</button>
      <button type="button" (click)="navigateToManagePaymentSchemes()" [disabled]="submitting()">Manage User Payment Schemes</button>
      <button type="button" (click)="navigateToManageUserIcons()" [disabled]="submitting()">Manage User Icons</button>
      <button type="button" (click)="navigateToManageUserIconsTree()" [disabled]="submitting()">Manage User Icons (Bulk)</button>
      <button type="button" (click)="navigateToManageUserSubscriptions()" [disabled]="submitting()">Manage User Subscriptions</button>
      <button type="button" (click)="navigateToManageSignature()" [disabled]="submitting()">Manage Signature</button>
      <button type="button" (click)="toManageDashboards()" [disabled]="submitting()">Manage Dashboards</button>
      <button type="button" (click)="toManageDrawers()" [disabled]="submitting()">View Drawers</button>
      <button type="button" (click)="toManageUserPreferences()" [disabled]="submitting()">Manage Preferences</button>
      <!-- TODO(p:ajax event=rowSelect process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;actions&#39;,view).clientId&#125;) bound to webUserController.webUseLights: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowUnselect process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;actions&#39;,view).clientId&#125;) bound to webUserController.webUseLights: ajax_owner_not_emitted -->
    </form>
  `,
})
export class UserListComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly webUserControllerApi: WebUserControllerApi,
  ) {}

  protected removeUser(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.webUserControllerApi.removeUser().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('removeUser', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToEditUser(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/admin/users/user_list.xhtml)
    this.webUserControllerApi.navigateToEditUser().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToEditUser', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToEditPasswordByAdmin(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/admin/users/user_list.xhtml)
    this.webUserControllerApi.navigateToEditPasswordByAdmin().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToEditPasswordByAdmin', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManageStaff(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/admin/users/user_list.xhtml)
    this.webUserControllerApi.navigateToManageStaff().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageStaff', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManageDepartments(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/admin/users/user_list.xhtml)
    this.webUserControllerApi.navigateToManageDepartments().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageDepartments', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManageRoutes(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/admin/users/user_list.xhtml)
    this.webUserControllerApi.navigateToManageRoutes().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageRoutes', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManageUserRole(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/admin/users/user_list.xhtml)
    this.webUserControllerApi.navigateToManageUserRole().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageUserRole', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManagePrivileges(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/admin/users/user_list.xhtml)
    this.webUserControllerApi.navigateToManagePrivileges().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManagePrivileges', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManagePaymentSchemes(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/admin/users/user_list.xhtml)
    this.webUserControllerApi.navigateToManagePaymentSchemes().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManagePaymentSchemes', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManageUserIcons(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/admin/users/user_list.xhtml)
    this.webUserControllerApi.navigateToManageUserIcons().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageUserIcons', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManageUserIconsTree(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/admin/users/user_list.xhtml)
    this.webUserControllerApi.navigateToManageUserIconsTree().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageUserIconsTree', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManageUserSubscriptions(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/admin/users/user_list.xhtml)
    this.webUserControllerApi.navigateToManageUserSubscriptions().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageUserSubscriptions', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManageSignature(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/admin/users/user_list.xhtml)
    this.webUserControllerApi.navigateToManageSignature().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageSignature', error);
        this.submitting.set(false);
      },
    });
  }

  protected toManageDashboards(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/admin/users/user_list.xhtml)
    this.webUserControllerApi.toManageDashboards().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('toManageDashboards', error);
        this.submitting.set(false);
      },
    });
  }

  protected toManageDrawers(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/admin/users/user_list.xhtml)
    this.webUserControllerApi.toManageDrawers().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('toManageDrawers', error);
        this.submitting.set(false);
      },
    });
  }

  protected toManageUserPreferences(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/admin/users/user_list.xhtml)
    this.webUserControllerApi.toManageUserPreferences().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('toManageUserPreferences', error);
        this.submitting.set(false);
      },
    });
  }
}
