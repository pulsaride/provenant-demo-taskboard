import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { UserIconControllerApi } from '../api/user-icon-controller.api';
import { Icon, UserIconControllerAddUserIconRequest, UserIconControllerFillDepartmentIconRequest, UserIconControllerSetDepartmentToLoggedUserRequest, UserIconControllerUserIconsView } from '../api/models';

@Component({
  selector: 'app-user-icons',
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
        <label>Department</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="department" formControlName="department">
          <option [ngValue]="null">Select</option>
          @for (item of departmentsOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget-attributes): attributes bound to department not reproduced: class, filter, placeholder -->
        <button type="button" (click)="setDepartmentToLoggedUser()" [disabled]="submitting()">setDepartmentToLoggedUser</button>
        <!-- TODO(ui_text): command_text_not_extracted -->
        <button type="button" (click)="fillDepartmentIcon()" [disabled]="submitting()">List Icon</button>
        <label>Icon to add</label>
        <!-- TODO(widget): p:autoComplete bound to icon not emitted: entity_converter_not_proven:source_shape -->
        <button type="button" (click)="addUserIcon()" [disabled]="submitting()">Add Icon</button>
      <!-- TODO(widget): p:dataTable bound to userIconController.userIcons not emitted: table_attributes_unsupported (column:rendered) -->
      }
      <!-- TODO(p:commandButton class=ui-button-success event=action update=cmbDepartment) bound to userIconController.setDepartmentToLoggedUser: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-warning event=action process=up update=tbl) bound to userIconController.moveSelectedUserIconUp: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=mx-2 ui-button-warning event=action process=down update=tbl) bound to userIconController.moveSelectedUserIconDown: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class UserIconsComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly departmentsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected userIconController: { departments: Record<string, string>[]; icon: Icon | null; userIcons: UserIconControllerUserIconsView[] } = { departments: [], icon: null, userIcons: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly userIconControllerApi: UserIconControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-admin-users-user-icons-xhtml');
    this.userIconControllerApi.getDepartments().subscribe({
      next: (value) => { this.userIconController.departments = value;  },
      error: (error: unknown) => { console.error('userIconController.departments', error); },
    });
    this.userIconControllerApi.getIcon().subscribe({
      next: (value) => { this.userIconController.icon = value;  },
      error: (error: unknown) => { console.error('userIconController.icon', error); },
    });
    this.userIconControllerApi.getUserIcons().subscribe({
      next: (value) => { this.userIconController.userIcons = value;  },
      error: (error: unknown) => { console.error('userIconController.userIcons', error); },
    });
    this.userIconControllerApi.getDepartments().subscribe({
      next: (value) => { this.departmentsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('userIconController.departments items', error); },
    });
  }

  protected setDepartmentToLoggedUser(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): record_control_not_proven: userIconController.setDepartmentToLoggedUser
    // business logic not yet extracted for setDepartmentToLoggedUser — see eir::uir's module docs
    console.warn("setDepartmentToLoggedUser: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected fillDepartmentIcon(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): record_control_not_proven: userIconController.fillDepartmentIcon
    // business logic not yet extracted for fillDepartmentIcon — see eir::uir's module docs
    console.warn("fillDepartmentIcon: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addUserIcon(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): record_control_not_proven: userIconController.addUserIcon
    // business logic not yet extracted for addUserIcon — see eir::uir's module docs
    console.warn("addUserIcon: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
