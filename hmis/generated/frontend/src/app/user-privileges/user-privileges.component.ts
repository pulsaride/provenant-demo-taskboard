import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { UserPrivilageControllerApi } from '../api/user-privilage-controller.api';
import { UserPrivilageControllerSavePrivilegesRequest } from '../api/models';

@Component({
  selector: 'app-user-privileges',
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
        <label>User Name</label>
        <label>:</label>
        <span>{{ displayValues.name }}</span>
        <label>Department</label>
        <label>:</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="department" formControlName="department" (change)="ajax_department_change()">
          <option [ngValue]="null">Select Department</option>
          @for (item of departmentsOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget-attributes): attributes bound to department not reproduced: class, filter, filterMatchMode, placeholder, validation_message:requiredMessage -->
      <!-- TODO(widget): output bound to userPrivilageController.department.name not emitted: endpoint_not_available -->
        <button type="button" (click)="fillUserPrivileges()" [disabled]="submitting()">List Privileges</button>
        <button type="button" (click)="savePrivileges()" [disabled]="submitting()">Update User Privileges</button>
      <!-- TODO(widget): output bound to userPrivilageController.currentWebUser.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to userPrivilageController.department.name not emitted: endpoint_not_available -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="searchText" type="text" formControlName="searchText" class="m-1" />
        <!-- TODO(widget-attributes): attributes bound to searchText not reproduced: autocomplete -->
        <!-- TODO(widget): p:tree bound to rootTreeNode not emitted: widget_not_proven -->
      }
      <!-- TODO(p:ajax event=keyup listener=#&#123;userPrivilageController.filterPrivileges&#125; oncomplete=PF(&#39;privTree&#39;).filter() process=&#64;this tree update=tree) bound to searchText: ajax_process_target_unresolved:tree -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;userPrivilageController.filterPrivileges&#125; oncomplete=PF(&#39;privTree&#39;).filter() process=&#64;this tree update=tree) bound to searchText: ajax_script_not_carried:oncomplete -->
    </form>
  `,
})
export class UserPrivilegesComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly departmentsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string } = { name: '' };
  protected readonly form = this.fb.nonNullable.group({
    department: [null, [Validators.required]], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    searchText: [''],
  });


  protected userPrivilageController: { departments: Record<string, string>[]; searchText: string | null } = { departments: [], searchText: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly userPrivilageControllerApi: UserPrivilageControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-admin-users-user-privileges-xhtml');
    this.userPrivilageControllerApi.getDepartments().subscribe({
      next: (value) => { this.userPrivilageController.departments = value;  },
      error: (error: unknown) => { console.error('userPrivilageController.departments', error); },
    });
    this.userPrivilageControllerApi.getSearchText().subscribe({
      next: (value) => { this.userPrivilageController.searchText = value; if (value != null) { this.form.patchValue({ searchText: value }); } },
      error: (error: unknown) => { console.error('userPrivilageController.searchText', error); },
    });
    this.userPrivilageControllerApi.getDepartments().subscribe({
      next: (value) => { this.departmentsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('userPrivilageController.departments items', error); },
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
    const body = { department: this.form.getRawValue().department, searchText: this.form.getRawValue().searchText } as unknown as UserPrivilageControllerSavePrivilegesRequest;
    this.userPrivilageControllerApi.savePrivileges(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('savePrivileges', error);
        this.submitting.set(false);
      },
    });
  }

  protected ajax_department_change(): void {
    if (this.form.controls['department'].invalid) {
      this.form.controls['department'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_not_available for userPrivilageController.makePrivilegesNeededToBeReloaded
  }
}
