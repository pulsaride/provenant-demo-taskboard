import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { UserRoleManagementControllerApi } from '../api/user-role-management-controller.api';

@Component({
  selector: 'app-user-role-bulk-operations',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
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
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g59') && gates.gate('g1')) {
        <app-ezcomp-login></app-ezcomp-login>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g61')) {
        <app-menu></app-menu>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g60')) {
        <app-admin-change-password></app-admin-change-password>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1521')) {
        <app-my-authenticator></app-my-authenticator>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1518')) {
        <app-select-department></app-select-department>
      }
      @if (gates.gate('g66') && gates.gate('g1515')) {
        <app-first-login></app-first-login>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1520')) {
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="filterRole" formControlName="filterRole">
          <option [ngValue]="null">Any Role</option>
          @for (item of rolesOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget-attributes): attributes bound to filterRole not reproduced: class, filter, filterMatchMode -->
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="filterDepartment" formControlName="filterDepartment">
          <option [ngValue]="null">Any Department</option>
          @for (item of allDepartmentsOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget-attributes): attributes bound to filterDepartment not reproduced: class, filter, filterMatchMode -->
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="filterInstitution" formControlName="filterInstitution">
          <option [ngValue]="null">Any Institution</option>
          @for (item of institutionsOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget-attributes): attributes bound to filterInstitution not reproduced: class, filter, filterMatchMode -->
        <button type="button" (click)="fillUsersByFilter()" [disabled]="submitting()">List Users</button>
        <button type="button" (click)="selectAllFilteredUsers()" [disabled]="submitting()">Select All</button>
      <!-- TODO(widget): p:dataTable bound to userRoleManagementController.filteredUsers not emitted: table_attributes_unsupported (column:selectionBox, selection, selectionMode, stickyHeader) -->
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="selectedRole" formControlName="selectedRole">
          <option [ngValue]="null">Select Role</option>
          @for (item of rolesOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget-attributes): attributes bound to selectedRole not reproduced: class, filter, filterMatchMode -->
        <!-- TODO(widget): p:selectManyCheckbox bound to selectedDepartments not emitted: converter_custom (converter) -->
        <label class="d-block">Aspects to Apply</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="aspectPrivileges" type="checkbox" formControlName="aspectPrivileges" />
      <label for="aspectPrivileges">Privileges</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="aspectIcons" type="checkbox" formControlName="aspectIcons" />
      <label for="aspectIcons">Icons</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="aspectSubscriptions" type="checkbox" formControlName="aspectSubscriptions" />
      <label for="aspectSubscriptions">Subscriptions</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="aspectLoginPage" type="checkbox" formControlName="aspectLoginPage" />
      <label for="aspectLoginPage">Default Login Page</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="updateUserRole" type="checkbox" formControlName="updateUserRole" />
      <label for="updateUserRole">Also set selected role as each user&#39;s role on reset</label>
      <!-- TODO(widget): call bound to userRoleManagementController.previewBulk not emitted: endpoint_not_available -->
      <!-- TODO(widget): call bound to userRoleManagementController.previewBulk not emitted: endpoint_not_available -->
      <!-- TODO(widget): call bound to userRoleManagementController.previewBulk not emitted: endpoint_not_available -->
        <span>{{ displayValues.previewText }}</span>
        <!-- TODO(widget): p:command bound to executeBulk not emitted: command_script_not_carried:onclick -->
        <!-- TODO(widget): p:command bound to executeBulk not emitted: command_script_not_carried:onclick -->
        <!-- TODO(widget): p:command bound to executeBulk not emitted: command_script_not_carried:onclick -->
        <!-- TODO(widget): p:dataTable bound to userRoleManagementController.results not emitted: repeat_source_unproven -->
      }
      <!-- TODO(p:commandButton class=ui-button-info w-100 mt-2 event=action process=&#64;this cmbFilterRole cmbFilterDepartment cmbFilterInstitution update=tblUsers messages) bound to userRoleManagementController.fillUsersByFilter: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action process=&#64;this tblUsers update=tblUsers messages) bound to userRoleManagementController.selectAllFilteredUsers: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-info ui-button-outlined event=action process=&#64;form update=opPreview messages) bound to userRoleManagementController.previewBulk: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-info ui-button-outlined event=action process=&#64;form update=opPreview messages) bound to userRoleManagementController.previewBulk: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-info ui-button-outlined event=action process=&#64;form update=opPreview messages) bound to userRoleManagementController.previewBulk: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-warning event=action onclick=return confirm(&#39;This rewrites the selected aspects for ALL selected users to the role template (their own role if none is selected here) in the selected departments. Existing records outside the template will be retired. Continue?&#39;); process=&#64;form update=bulkResultsWrap messages opPreview) bound to userRoleManagementController.executeBulk: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=return confirm(&#39;This adds the selected role&#92;&#39;s template records to ALL selected users in the selected departments. Existing extras are left untouched. Continue?&#39;); process=&#64;form update=bulkResultsWrap messages opPreview) bound to userRoleManagementController.executeBulk: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-danger event=action onclick=return confirm(&#39;This rewrites privileges for ALL selected users: records matching the selected role template will be RETIRED in the selected departments. Non-role records remain. Continue?&#39;); process=&#64;form update=bulkResultsWrap messages opPreview) bound to userRoleManagementController.executeBulk: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class UserRoleBulkOperationsComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly rolesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly allDepartmentsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly institutionsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { previewText: string } = { previewText: '' };
  protected readonly form = this.fb.nonNullable.group({
    filterRole: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    filterDepartment: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    filterInstitution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    selectedRole: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    aspectPrivileges: [false],
    aspectIcons: [false],
    aspectSubscriptions: [false],
    aspectLoginPage: [false],
    updateUserRole: [false],
  });


  protected userRoleManagementController: { roles: Record<string, string>[]; allDepartments: Record<string, string>[]; aspectPrivileges: boolean | null; aspectIcons: boolean | null; aspectSubscriptions: boolean | null; aspectLoginPage: boolean | null; updateUserRole: boolean | null; previewText: string | null } = { roles: [], allDepartments: [], aspectPrivileges: null, aspectIcons: null, aspectSubscriptions: null, aspectLoginPage: null, updateUserRole: null, previewText: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly userRoleManagementControllerApi: UserRoleManagementControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-admin-users-user-role-bulk-operations-xhtml');
    this.userRoleManagementControllerApi.getRoles().subscribe({
      next: (value) => { this.userRoleManagementController.roles = value;  },
      error: (error: unknown) => { console.error('userRoleManagementController.roles', error); },
    });
    this.userRoleManagementControllerApi.getAllDepartments().subscribe({
      next: (value) => { this.userRoleManagementController.allDepartments = value;  },
      error: (error: unknown) => { console.error('userRoleManagementController.allDepartments', error); },
    });
    this.userRoleManagementControllerApi.getAspectPrivileges().subscribe({
      next: (value) => { this.userRoleManagementController.aspectPrivileges = value; /* TODO(read): scalar_control_not_proven: userRoleManagementController.aspectPrivileges */ },
      error: (error: unknown) => { console.error('userRoleManagementController.aspectPrivileges', error); },
    });
    this.userRoleManagementControllerApi.getAspectIcons().subscribe({
      next: (value) => { this.userRoleManagementController.aspectIcons = value; /* TODO(read): scalar_control_not_proven: userRoleManagementController.aspectIcons */ },
      error: (error: unknown) => { console.error('userRoleManagementController.aspectIcons', error); },
    });
    this.userRoleManagementControllerApi.getAspectSubscriptions().subscribe({
      next: (value) => { this.userRoleManagementController.aspectSubscriptions = value; /* TODO(read): scalar_control_not_proven: userRoleManagementController.aspectSubscriptions */ },
      error: (error: unknown) => { console.error('userRoleManagementController.aspectSubscriptions', error); },
    });
    this.userRoleManagementControllerApi.getAspectLoginPage().subscribe({
      next: (value) => { this.userRoleManagementController.aspectLoginPage = value; /* TODO(read): scalar_control_not_proven: userRoleManagementController.aspectLoginPage */ },
      error: (error: unknown) => { console.error('userRoleManagementController.aspectLoginPage', error); },
    });
    this.userRoleManagementControllerApi.getUpdateUserRole().subscribe({
      next: (value) => { this.userRoleManagementController.updateUserRole = value; /* TODO(read): scalar_control_not_proven: userRoleManagementController.updateUserRole */ },
      error: (error: unknown) => { console.error('userRoleManagementController.updateUserRole', error); },
    });
    this.userRoleManagementControllerApi.getPreviewText().subscribe({
      next: (value) => { this.userRoleManagementController.previewText = value;  },
      error: (error: unknown) => { console.error('userRoleManagementController.previewText', error); },
    });
    this.userRoleManagementControllerApi.getRoles().subscribe({
      next: (value) => { this.rolesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('userRoleManagementController.roles items', error); },
    });
    this.userRoleManagementControllerApi.getAllDepartments().subscribe({
      next: (value) => { this.allDepartmentsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('userRoleManagementController.allDepartments items', error); },
    });
  }

  protected fillUsersByFilter(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: userRoleManagementController.fillUsersByFilter
    // business logic not yet extracted for fillUsersByFilter — see eir::uir's module docs
    console.warn("fillUsersByFilter: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected selectAllFilteredUsers(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: userRoleManagementController.selectAllFilteredUsers
    // business logic not yet extracted for selectAllFilteredUsers — see eir::uir's module docs
    console.warn("selectAllFilteredUsers: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
