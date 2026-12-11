import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { StaffPaySheetComponentAllPerformanceAllowanceControllerApi } from '../api/staff-pay-sheet-component-all-performance-allowance-controller.api';
import { StaffPaySheetComponentAllPerformanceAllowanceControllerPaysheetComponentView } from '../api/models';

@Component({
  selector: 'app-hr-staff-paysheet-component-all-performance-allovance',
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
      <span>{{ staffPaySheetComponentAllPerformanceAllowanceController.paysheetComponent?.name }}</span>
      <span>{{ staffPaySheetComponentAllPerformanceAllowanceController.paysheetComponent?.name }}</span>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="staffPaySheetComponentValue" type="text" formControlName="staffPaySheetComponentValue" />
      <!-- TODO(widget-attributes): attributes bound to staffPaySheetComponentValue not reproduced: autocomplete -->
      <button type="button" class="m-1" (click)="save()" [disabled]="submitting()">Add</button>
      <button type="button" class="m-1" (click)="makeNull()" [disabled]="submitting()">Clear</button>
      <!-- TODO(widget): hr:completeStaff bound to staff not emitted: widget_not_proven -->
      <!-- TODO(widget): hr:department bound to department not emitted: widget_not_proven -->
      <!-- TODO(widget): hr:institution bound to institution not emitted: widget_not_proven -->
      <!-- TODO(widget): hr:completeStaffCategory bound to staffCategory not emitted: widget_not_proven -->
      <!-- TODO(widget): hr:completeDesignation bound to designation not emitted: widget_not_proven -->
      <!-- TODO(widget): hr:completeRoster bound to roster not emitted: widget_not_proven -->
      <button type="button" class="m-1" (click)="createActiveStaffTable()" [disabled]="submitting()">Fill Staff</button>
      <!-- TODO(widget): p:dataTable bound to staffController.staffWithCode not emitted: table_attributes_unsupported (filteredValue, selection, selectionMode) -->
      <span>{{ staffPaySheetComponentAllPerformanceAllowanceController.paysheetComponent?.name }}</span>
      <button type="button" class="noPrintButton" (click)="removeAll()" [disabled]="submitting()">Remove Selected</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: navigator, pattern -->
      <!-- TODO(widget): hr:completeStaff bound to staff not emitted: widget_not_proven -->
      <!-- TODO(widget): hr:department bound to department not emitted: widget_not_proven -->
      <!-- TODO(widget): hr:institution bound to institution not emitted: widget_not_proven -->
      <!-- TODO(widget): hr:completeStaffCategory bound to staffCategory not emitted: widget_not_proven -->
      <!-- TODO(widget): hr:completeDesignation bound to designation not emitted: widget_not_proven -->
      <!-- TODO(widget): hr:completeRoster bound to roster not emitted: widget_not_proven -->
      <button type="button" class="m-1" (click)="createStaffPaysheetComponent()" [disabled]="submitting()">Fill</button>
      <!-- TODO(widget): p:dataTable bound to staffPaySheetComponentAllPerformanceAllowanceController.items not emitted: table_attributes_unsupported (ajax, column:sortBy, editable, selection, selectionMode) -->
      <!-- TODO(f:ajax event=dateSelect process=&#64;this update=#&#123;p:resolveFirstComponentWithId(&#39;frm&#39;,view).clientId&#125;) bound to fromDate: ajax_update_target_unresolved:#&#123;p:resolveFirstComponentWithId(&#39;frm&#39; -->
      <!-- TODO(p:ajax event=rowEdit listener=#&#123;staffPaySheetComponentAllPerformanceAllowanceController.onEdit&#125;) bound to staffPaySheetComponentAllPerformanceAllowanceController.items: ajax_owner_not_emitted -->
    </form>
  `,
})
export class HrStaffPaysheetComponentAllPerformanceAllovanceComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    staffPaySheetComponentValue: [0],
  });


  protected staffPaySheetComponentAllPerformanceAllowanceController: { paysheetComponent: StaffPaySheetComponentAllPerformanceAllowanceControllerPaysheetComponentView | null; fromDate: string | null; toDate: string | null; staffPaySheetComponentValue: number | null } = { paysheetComponent: null, fromDate: null, toDate: null, staffPaySheetComponentValue: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly staffPaySheetComponentAllPerformanceAllowanceControllerApi: StaffPaySheetComponentAllPerformanceAllowanceControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.staffPaySheetComponentAllPerformanceAllowanceControllerApi.getPaysheetComponent().subscribe({
      next: (value) => { this.staffPaySheetComponentAllPerformanceAllowanceController.paysheetComponent = value;  },
      error: (error: unknown) => { console.error('staffPaySheetComponentAllPerformanceAllowanceController.paysheetComponent', error); },
    });
    this.staffPaySheetComponentAllPerformanceAllowanceControllerApi.getFromDate().subscribe({
      next: (value) => { this.staffPaySheetComponentAllPerformanceAllowanceController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('staffPaySheetComponentAllPerformanceAllowanceController.fromDate', error); },
    });
    this.staffPaySheetComponentAllPerformanceAllowanceControllerApi.getToDate().subscribe({
      next: (value) => { this.staffPaySheetComponentAllPerformanceAllowanceController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('staffPaySheetComponentAllPerformanceAllowanceController.toDate', error); },
    });
    this.staffPaySheetComponentAllPerformanceAllowanceControllerApi.getStaffPaySheetComponentValue().subscribe({
      next: (value) => { this.staffPaySheetComponentAllPerformanceAllowanceController.staffPaySheetComponentValue = value; /* TODO(read): scalar_control_not_proven: staffPaySheetComponentAllPerformanceAllowanceController.staffPaySheetComponentValue */ },
      error: (error: unknown) => { console.error('staffPaySheetComponentAllPerformanceAllowanceController.staffPaySheetComponentValue', error); },
    });
  }

  protected save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: staffPaySheetComponentAllPerformanceAllowanceController.save
    // business logic not yet extracted for save — see eir::uir's module docs
    console.warn("save: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected makeNull(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: staffPaySheetComponentAllPerformanceAllowanceController.makeNull
    // business logic not yet extracted for makeNull — see eir::uir's module docs
    console.warn("makeNull: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createActiveStaffTable(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): argument_from_bean_state: staffController.createActiveStaffTable
    // business logic not yet extracted for createActiveStaffTable — see eir::uir's module docs
    console.warn("createActiveStaffTable: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected removeAll(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: staffPaySheetComponentAllPerformanceAllowanceController.removeAll
    // business logic not yet extracted for removeAll — see eir::uir's module docs
    console.warn("removeAll: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createStaffPaysheetComponent(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: staffPaySheetComponentAllPerformanceAllowanceController.createStaffPaysheetComponent
    // business logic not yet extracted for createStaffPaysheetComponent — see eir::uir's module docs
    console.warn("createStaffPaysheetComponent: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
