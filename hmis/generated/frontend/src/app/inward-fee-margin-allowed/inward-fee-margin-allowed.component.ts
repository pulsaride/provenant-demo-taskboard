import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { DepartmentControllerApi } from '../api/department-controller.api';

@Component({
  selector: 'app-inward-fee-margin-allowed',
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
      <input id="department" type="text" autocomplete="off" placeholder="Select Department" [value]="label_department()" (input)="suggest_department($any($event.target).value)" (blur)="blur_department()" />
      <ul role="listbox" [hidden]="suggestions_department().length === 0">@for (suggestion of suggestions_department(); track suggestion['value']) {<li role="option" (mousedown)="pick_department(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: autocomplete_columns_not_carried, inputStyleClass -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="itemType" formControlName="itemType">
        <option value="Service">Service</option>
        <option value="Investigation">Investigation</option>
      </select>
      <button type="button" (click)="process()" [disabled]="submitting()">Process</button>
      <button type="button" (click)="selectAll()" [disabled]="submitting()">Select All</button>
      <button type="button" (click)="deselectAll()" [disabled]="submitting()">Clear</button>
      <button type="button" (click)="updateSelectedFees()" [disabled]="submitting()">Update Fees</button>
      <!-- TODO(widget): p:dataTable bound to feeMarginAllowedController.groups not emitted: table_attributes_unsupported (column:class) -->
      <!-- TODO(p:ajax event= listener=#&#123;g.toggleAllFees&#125; update=&#64;(.fee-margin-table)) bound to allSelected: ajax_update_search_expression:&#64;(.fee-margin-table) -->
    </form>
  `,
})
export class InwardFeeMarginAllowedComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    department: [''],
    itemType: [''],
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
    private readonly departmentControllerApi: DepartmentControllerApi,
  ) {}

  protected process(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: feeMarginAllowedController.process
    // business logic not yet extracted for process — see eir::uir's module docs
    console.warn("process: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected selectAll(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: feeMarginAllowedController.selectAll
    // business logic not yet extracted for selectAll — see eir::uir's module docs
    console.warn("selectAll: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected deselectAll(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: feeMarginAllowedController.deselectAll
    // business logic not yet extracted for deselectAll — see eir::uir's module docs
    console.warn("deselectAll: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected updateSelectedFees(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: feeMarginAllowedController.updateSelectedFees
    // business logic not yet extracted for updateSelectedFees — see eir::uir's module docs
    console.warn("updateSelectedFees: business logic not yet extracted — see eir::uir's module docs");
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
