import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { StaffLoanControllerApi } from '../api/staff-loan-controller.api';

@Component({
  selector: 'app-hr-staff-loan-installment',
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
      <select id="paysheetComponent" formControlName="paysheetComponent">
        <option [ngValue]="null">Select Component</option>
        @for (item of compnentOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: inputStyleClass, navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: inputStyleClass, navigator, pattern -->
      <!-- TODO(widget): hr:completeStaff bound to staff not emitted: widget_not_proven -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="loanNo" type="text" formControlName="loanNo" />
      <!-- TODO(widget-attributes): attributes bound to loanNo not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="accountNo" type="text" formControlName="accountNo" />
      <!-- TODO(widget-attributes): attributes bound to accountNo not reproduced: autocomplete -->
      <!-- TODO(widget): hr:completeBank_Branch bound to bankBranch not emitted: widget_not_proven -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="startingBalance" type="text" formControlName="startingBalance" />
      <!-- TODO(widget-attributes): attributes bound to startingBalance not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="loanFullAmount" type="text" formControlName="loanFullAmount" />
      <!-- TODO(widget-attributes): attributes bound to loanFullAmount not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="staffPaySheetComponentValue" type="text" formControlName="staffPaySheetComponentValue" />
      <!-- TODO(widget-attributes): attributes bound to staffPaySheetComponentValue not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="comment" type="text" formControlName="comment" />
      <!-- TODO(widget-attributes): attributes bound to comment not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="sheduleForPaid" type="checkbox" formControlName="sheduleForPaid" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="completed" type="checkbox" formControlName="completed" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="completedAt" type="text" formControlName="completedAt" />
      <!-- TODO(widget-attributes): attributes bound to completedAt not reproduced: inputStyleClass, navigator, pattern -->
      <button type="button" class="ui-button-warning" (click)="save()" [disabled]="submitting()">Save</button>
      <button type="button" class="ui-button-secondary" (click)="makeNull()" [disabled]="submitting()">Clear</button>
      <button type="button" class="ui-button-danger" (click)="remove()" [disabled]="submitting()">Remove</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: inputStyleClass, navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paysheetComponent" formControlName="paysheetComponent">
        <option [ngValue]="null">Select Component</option>
        @for (item of compnentOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget): hr:completeStaff bound to staff not emitted: widget_not_proven -->
      <!-- TODO(widget): hr:department bound to department not emitted: widget_not_proven -->
      <!-- TODO(widget): hr:institution bound to institution not emitted: widget_not_proven -->
      <!-- TODO(widget): hr:completeStaffCategory bound to staffCategory not emitted: widget_not_proven -->
      <!-- TODO(widget): hr:completeDesignation bound to designation not emitted: widget_not_proven -->
      <!-- TODO(widget): hr:completeRoster bound to roster not emitted: widget_not_proven -->
      <button type="button" class="ui-button-warning" (click)="createLones()" [disabled]="submitting()">Fill</button>
      <button type="button" class="ui-button-warning" (click)="createLonesDeleted()" [disabled]="submitting()">Fill Deleted</button>
      <button type="button" class="ui-button-warning" (click)="createsheduleForPaidLones()" [disabled]="submitting()">Fill For Paid</button>
      <!-- TODO(widget): p:dataTable bound to staffLoanController.paysheetComponents not emitted: table_attributes_unsupported (column:rendered, column:sortBy, selection, selectionMode) -->
      <!-- TODO(f:ajax event=change process=&#64;this update=calComplete) bound to completed: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class HrStaffLoanInstallmentComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<PaysheetComponent>); not extracted yet
  protected readonly compnentOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    paysheetComponent: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    fromDate: [null as string | null],
    toDate: [null as string | null],
    loanNo: [''],
    accountNo: [''],
    startingBalance: [0],
    loanFullAmount: [0],
    staffPaySheetComponentValue: [0],
    comment: [''],
    sheduleForPaid: [false],
    completed: [false],
    completedAt: [null as string | null],
  });


  protected staffLoanController: { fromDate: string | null } = { fromDate: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly staffLoanControllerApi: StaffLoanControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/hr/hr_staff_loan_installment.xhtml@14516)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.staffLoanControllerApi.getFromDate().subscribe({
      next: (value) => { this.staffLoanController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('staffLoanController.fromDate', error); },
    });
  }

  protected save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: staffLoanController.save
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
    this.staffLoanControllerApi.makeNull().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('makeNull', error);
        this.submitting.set(false);
      },
    });
  }

  protected remove(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: staffLoanController.remove
    // business logic not yet extracted for remove — see eir::uir's module docs
    console.warn("remove: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createLones(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: staffLoanController.createLones
    // business logic not yet extracted for createLones — see eir::uir's module docs
    console.warn("createLones: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createLonesDeleted(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: staffLoanController.createLonesDeleted
    // business logic not yet extracted for createLonesDeleted — see eir::uir's module docs
    console.warn("createLonesDeleted: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createsheduleForPaidLones(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: staffLoanController.createsheduleForPaidLones
    // business logic not yet extracted for createsheduleForPaidLones — see eir::uir's module docs
    console.warn("createsheduleForPaidLones: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
