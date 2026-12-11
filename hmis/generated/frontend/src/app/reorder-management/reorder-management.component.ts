import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DepartmentControllerApi } from '../api/department-controller.api';

@Component({
  selector: 'app-reorder-management',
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
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="institution" type="text" formControlName="institution" />
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: autocomplete_columns_not_carried, class, inputStyleClass -->
      <button type="button" (click)="createReOrdersByInstituion()" [disabled]="submitting()">Create Reorders</button>
      <button type="button" (click)="fillReordersBySelectedInstitution()" [disabled]="submitting()">List Reorders by Institution</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="department" type="text" autocomplete="off" [value]="label_department()" (input)="suggest_department($any($event.target).value)" (blur)="blur_department()" />
      <ul role="listbox" [hidden]="suggestions_department().length === 0">@for (suggestion of suggestions_department(); track suggestion['value']) {<li role="option" (mousedown)="pick_department(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: autocomplete_columns_not_carried, class, inputStyleClass -->
      <button type="button" (click)="createReOrdersByDepartment()" [disabled]="submitting()">Create Reorders</button>
      <button type="button" (click)="fillReordersBySelectedDepartment()" [disabled]="submitting()">List Reorders by Department</button>
      <!-- TODO(widget): p:dataTable bound to reorderController.reorders not emitted: table_attributes_unsupported (column:headerText, column:sortBy, editMode, editable) -->
      <!-- TODO(f:ajax event=itemSelect process=creditCom) bound to institution: ajax_event_unsupported:itemSelect -->
      <!-- TODO(p:commandButton event=action process=lir update=tbl) bound to reorderController.fillReordersBySelectedInstitution: ajax_process_target_unresolved:lir -->
      <!-- TODO(f:ajax event=itemSelect process=creditCom) bound to department: ajax_event_unsupported:itemSelect -->
      <!-- TODO(p:commandButton event=action process=ldr update=tbl) bound to reorderController.fillReordersBySelectedDepartment: ajax_process_target_unresolved:ldr -->
      <!-- TODO(p:ajax event=blur listener=#&#123;reorderController.updateReorder(ro)&#125; process=txtRol update=txtRol) bound to rol: ajax_listener_unresolved -->
      <!-- TODO(p:ajax event=blur listener=#&#123;reorderController.updateReorder(ro)&#125; process=txtRoq update=txtRoq) bound to roq: ajax_listener_unresolved -->
      <!-- TODO(p:ajax event=blur listener=#&#123;reorderController.updateReorder(ro)&#125; process=txtBs update=txtBs) bound to bufferStocks: ajax_listener_unresolved -->
      <!-- TODO(p:commandButton class=ui-button-danger event=action process=rem update=&#64;this) bound to reorderController.removeReOrder: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class ReorderManagementComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    institution: [''],
    department: [''],
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly departmentControllerApi: DepartmentControllerApi,
  ) {}

  protected createReOrdersByInstituion(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: reorderController.createReOrdersByInstituion
    // business logic not yet extracted for createReOrdersByInstituion — see eir::uir's module docs
    console.warn("createReOrdersByInstituion: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected fillReordersBySelectedInstitution(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): return_type_unsupported: reorderController.fillReordersBySelectedInstitution
    // business logic not yet extracted for fillReordersBySelectedInstitution — see eir::uir's module docs
    console.warn("fillReordersBySelectedInstitution: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_return_type_not_string (source: src/main/webapp/pharmacy/reorder_management.xhtml)
    this.submitting.set(false);
  }

  protected createReOrdersByDepartment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: reorderController.createReOrdersByDepartment
    // business logic not yet extracted for createReOrdersByDepartment — see eir::uir's module docs
    console.warn("createReOrdersByDepartment: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected fillReordersBySelectedDepartment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): return_type_unsupported: reorderController.fillReordersBySelectedDepartment
    // business logic not yet extracted for fillReordersBySelectedDepartment — see eir::uir's module docs
    console.warn("fillReordersBySelectedDepartment: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_return_type_not_string (source: src/main/webapp/pharmacy/reorder_management.xhtml)
    this.submitting.set(false);
  }

  protected readonly suggestions_department = signal<readonly Record<string, string>[]>([]);
  protected readonly label_department = signal<string>('');

  protected suggest_department(text: string): void {
    this.label_department.set(text);
    this.form.get('department')?.setValue('');
    if (text.length < 1) {
      this.suggestions_department.set([]);
      return;
    }
    this.departmentControllerApi.getCompleteDept({ query: text }).subscribe({
      next: (list) => this.suggestions_department.set(list ?? []),
      error: (error: unknown) => console.error('completeDept', error),
    });
  }

  protected pick_department(suggestion: Record<string, string>): void {
    this.label_department.set(suggestion['label']);
    this.form.get('department')?.setValue(suggestion['value']);
    this.suggestions_department.set([]);
  }

  protected blur_department(): void {
    this.suggestions_department.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('department')?.value === '') {
      this.label_department.set('');
    }
  }
}
