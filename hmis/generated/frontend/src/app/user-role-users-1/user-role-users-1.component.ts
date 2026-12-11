import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { WebUserRoleControllerApi } from '../api/web-user-role-controller.api';
import { WebUserRoleUserControllerApi } from '../api/web-user-role-user-controller.api';

@Component({
  selector: 'app-user-role-users-1',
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
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1520') && gates.gate('g1526')) {
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <label>User</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="webUser" formControlName="webUser">
          @for (item of usersOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget-attributes): attributes bound to webUser not reproduced: autoWidth, class, filter, filterMatchMode -->
        <label>Role</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="webUserRole" formControlName="webUserRole">
          <option [ngValue]="null">Select</option>
          @for (item of itemsOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <label>Institution</label>
        <!-- TODO(widget): p:autoComplete bound to institution not emitted: entity_converter_not_proven:force_selection_absent -->
        <label>Department</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="department" formControlName="department">
          <option [ngValue]="null">Select</option>
          <!-- TODO(options): not emitted: item_attributes_unsupported -->
        </select>
        <button type="button" (click)="fillUsers()" [disabled]="submitting()">List Users</button>
        <button type="button" (click)="fillDepartment()" [disabled]="submitting()">List Department</button>
        <label>Department</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="department" formControlName="department">
          <option [ngValue]="null">All</option>
          @for (item of departmentsOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget-attributes): attributes bound to department not reproduced: autoWidth, class, filter, placeholder -->
        <button type="button" (click)="addUsers()" [disabled]="submitting()">Add User</button>
      <!-- TODO(widget): p:dataTable bound to webUserRoleUserController.roleUsers not emitted: endpoint_not_available -->
      }
      <!-- TODO(p:ajax event=itemSelect update=gpDept) bound to webUserRoleUserController.institution: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-danger event=action update=tbl) bound to webUserRoleUserController.removeUser: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= process=&#64;this update=tbl) bound to webUserRoleUserController.removeUser: ajax_owner_not_emitted -->
    </form>
  `,
})
export class UserRoleUsers1Component implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly usersOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly itemsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly departmentsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    webUser: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    webUserRole: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected webUserRoleController: { items: Record<string, string>[] } = { items: [] };

  protected webUserRoleUserController: { users: Record<string, string>[]; departments: Record<string, string>[] } = { users: [], departments: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly webUserRoleControllerApi: WebUserRoleControllerApi,
    private readonly webUserRoleUserControllerApi: WebUserRoleUserControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-admin-users-user-role-users-1-xhtml');
    this.webUserRoleUserControllerApi.getUsers().subscribe({
      next: (value) => { this.webUserRoleUserController.users = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('webUserRoleUserController.users', error); },
    });
    this.webUserRoleControllerApi.getItems().subscribe({
      next: (value) => { this.webUserRoleController.items = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('webUserRoleController.items', error); },
    });
    this.webUserRoleUserControllerApi.getDepartments().subscribe({
      next: (value) => { this.webUserRoleUserController.departments = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('webUserRoleUserController.departments', error); },
    });
    this.webUserRoleUserControllerApi.getUsers().subscribe({
      next: (value) => { this.usersOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('webUserRoleUserController.users items', error); },
    });
    this.webUserRoleControllerApi.getItems().subscribe({
      next: (value) => { this.itemsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('webUserRoleController.items items', error); },
    });
    this.webUserRoleUserControllerApi.getDepartments().subscribe({
      next: (value) => { this.departmentsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('webUserRoleUserController.departments items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('webUser', this.usersOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected fillUsers(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: record_component_conflict: webUserRoleUserController.fillUsers
    // business logic not yet extracted for fillUsers — see eir::uir's module docs
    console.warn("fillUsers: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected fillDepartment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: record_component_conflict: webUserRoleUserController.fillDepartment
    // business logic not yet extracted for fillDepartment — see eir::uir's module docs
    console.warn("fillDepartment: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addUsers(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: record_component_conflict: webUserRoleUserController.addUsers
    // business logic not yet extracted for addUsers — see eir::uir's module docs
    console.warn("addUsers: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
