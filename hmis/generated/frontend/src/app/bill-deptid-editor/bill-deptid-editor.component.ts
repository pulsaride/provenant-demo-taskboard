import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { BillDeptIdEditorControllerApi } from '../api/bill-dept-id-editor-controller.api';
import { BillDeptIdEditorControllerBillsView } from '../api/models';

@Component({
  selector: 'app-bill-deptid-editor',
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
      <button type="button" class="ui-button-secondary mx-1" (click)="listBills()" [disabled]="submitting()">Search</button>
      <button type="button" class="ui-button-success mx-1" (click)="saveDeptIds()" [disabled]="submitting()">Save</button>
      <!-- TODO(widget): p:dataTable bound to billDeptIdEditorController.bills not emitted: table_attributes_unsupported (column:sortBy) -->
      <!-- TODO(p:commandButton event=action update=tbl) bound to billDeptIdEditorController.listBills: ajax_owner_not_emitted -->
    </form>
  `,
})
export class BillDeptidEditorComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected billDeptIdEditorController: { bills: BillDeptIdEditorControllerBillsView[] } = { bills: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly billDeptIdEditorControllerApi: BillDeptIdEditorControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.billDeptIdEditorControllerApi.getBills().subscribe({
      next: (value) => { this.billDeptIdEditorController.bills = value;  },
      error: (error: unknown) => { console.error('billDeptIdEditorController.bills', error); },
    });
  }

  protected listBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: billDeptIdEditorController.listBills
    // business logic not yet extracted for listBills — see eir::uir's module docs
    console.warn("listBills: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected saveDeptIds(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: billDeptIdEditorController.saveDeptIds
    // business logic not yet extracted for saveDeptIds — see eir::uir's module docs
    console.warn("saveDeptIds: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
