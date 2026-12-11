import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { UserPrivilageControllerApi } from '../api/user-privilage-controller.api';
import { WebUserControllerApi } from '../api/web-user-controller.api';
import { UserPrivilageControllerSavePrivilegesRequest } from '../api/models';

@Component({
  selector: 'app-fix',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(call): enter_default_command_not_proven: several commands, Enter runs none -->
      <div class="ui-menu ui-menubar ui-widget ui-widget-content ui-corner-all ui-helper-clearfix">
        <!-- TODO(ui_text): menubar_widget_behaviour_not_carried -->
        <ul class="ui-menu-list ui-helper-reset">
          <li class="ui-menuitem">
            <button type="button" (click)="navigateToManageUsers()" [disabled]="submitting()">Manage Users </button>
          </li>
        </ul>
      </div>
      <!-- TODO(ui_text): static_text_not_carried:inside_component -->
      <button type="button" (click)="navigateToListUsers()" [disabled]="submitting()">View Users</button>
      <!-- TODO(widget): p:dataTable bound to webUserController.webUseLights not emitted: table_attributes_unsupported (ajax, column:sortBy, selection, selectionMode) -->
      <button type="button" (click)="removeUser()" [disabled]="submitting()">Remove</button>
      <button type="button" (click)="navigateToEditUser()" [disabled]="submitting()">Manage User</button>
      <button type="button" (click)="navigateToEditPasswordByAdmin()" [disabled]="submitting()">Manage Password</button>
      <button type="button" (click)="navigateToManageStaff()" [disabled]="submitting()">Manage Staff</button>
      <button type="button" (click)="navigateToManageDepartments()" [disabled]="submitting()">Manage User Departments</button>
      <button type="button" (click)="navigateToManagePrivileges()" [disabled]="submitting()">Manage Privileges</button>
      <button type="button" (click)="navigateToManagePaymentSchemes()" [disabled]="submitting()">Manage User Payment Schemes</button>
      <button type="button" (click)="navigateToManageUserIcons()" [disabled]="submitting()">Manage User Icons</button>
      <button type="button" (click)="toManageSignature()" [disabled]="submitting()">Manage Signature</button>
      <button type="button" (click)="toManageDashboards()" [disabled]="submitting()">Manage Dashboards</button>
      <label>User Name</label>
      <label>:</label>
      <span>{{ displayValues.name }}</span>
      <label>Department</label>
      <label>:</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="department" formControlName="department">
        <option [ngValue]="null">All</option>
        @for (item of departmentsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: filter, placeholder -->
      <button type="button" (click)="fillUserPrivileges()" [disabled]="submitting()">List Privileges </button>
      <button type="button" (click)="savePrivileges()" [disabled]="submitting()">Update User Privilage </button>
      <!-- TODO(widget): p:tree bound to rootTreeNode not emitted: widget_not_proven -->
      <!-- TODO(ui_text): text_expression_not_carried -->
      <!-- TODO(p:ajax event=rowSelect process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;actions&#39;,view).clientId&#125;) bound to webUserController.webUseLights: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowUnselect process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;actions&#39;,view).clientId&#125;) bound to webUserController.webUseLights: ajax_owner_not_emitted -->
    </form>
  `,
})
export class FixComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly departmentsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string } = { name: '' };
  protected readonly form = this.fb.nonNullable.group({
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected userPrivilageController: { departments: Record<string, string>[] } = { departments: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    private readonly userPrivilageControllerApi: UserPrivilageControllerApi,
    private readonly webUserControllerApi: WebUserControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.userPrivilageControllerApi.getDepartments().subscribe({
      next: (value) => { this.userPrivilageController.departments = value;  },
      error: (error: unknown) => { console.error('userPrivilageController.departments', error); },
    });
    this.userPrivilageControllerApi.getDepartments().subscribe({
      next: (value) => { this.departmentsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('userPrivilageController.departments items', error); },
    });
  }

  protected navigateToManageUsers(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.webUserControllerApi.navigateToManageUsers().subscribe({
      next: () => {
        void this.router.navigateByUrl('/admin-users-index');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageUsers', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToListUsers(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.webUserControllerApi.navigateToListUsers().subscribe({
      next: () => {
        void this.router.navigateByUrl('/user-list');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToListUsers', error);
        this.submitting.set(false);
      },
    });
  }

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
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/fix.xhtml)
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
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/fix.xhtml)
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
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/fix.xhtml)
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
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/fix.xhtml)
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

  protected navigateToManagePrivileges(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/fix.xhtml)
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
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/fix.xhtml)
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
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/fix.xhtml)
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

  protected toManageSignature(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/fix.xhtml)
    this.webUserControllerApi.toManageSignature().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('toManageSignature', error);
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
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/fix.xhtml)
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

  protected fillUserPrivileges(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: userPrivilageController.fillUserPrivileges
    // business logic not yet extracted for fillUserPrivileges — see eir::uir's module docs
    console.warn("fillUserPrivileges: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected savePrivileges(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): record_control_not_proven: userPrivilageController.savePrivileges
    // business logic not yet extracted for savePrivileges — see eir::uir's module docs
    console.warn("savePrivileges: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
