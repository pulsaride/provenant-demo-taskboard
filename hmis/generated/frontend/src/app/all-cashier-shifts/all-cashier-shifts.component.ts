import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FinancialTransactionControllerApi } from '../api/financial-transaction-controller.api';

@Component({
  selector: 'app-all-cashier-shifts',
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
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: inputStyleClass, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: inputStyleClass, pattern -->
      <!-- TODO(widget): p:autoComplete bound to user not emitted: entity_converter_not_proven:force_selection_absent (scrollHeight) -->
      <button type="button" class="ui-button-success m-1" (click)="fillUserShifts()" [disabled]="submitting()">List Shifts</button>
      <button type="button" class="ui-button-success m-1" (click)="fillUserCompletedShifts()" [disabled]="submitting()">List Handover Completed Bills</button>
      <button type="button" class="ui-button-danger m-1" (click)="fillUserUncompletedShifts()" [disabled]="submitting()">List Handover Uncompleted Bills</button>
      <button type="button" class="ui-button-info ui-button-outlined m-1" (click)="navigateToHandoverStatusReport()" [disabled]="submitting()">Handover Status Report</button>
      <!-- TODO(widget): p:dataTable bound to financialTransactionController.bundle.reportTemplateRows not emitted: endpoint_not_available -->
    </form>
  `,
})
export class AllCashierShiftsComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected financialTransactionController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly financialTransactionControllerApi: FinancialTransactionControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.financialTransactionControllerApi.getFromDate().subscribe({
      next: (value) => { this.financialTransactionController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('financialTransactionController.fromDate', error); },
    });
    this.financialTransactionControllerApi.getToDate().subscribe({
      next: (value) => { this.financialTransactionController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('financialTransactionController.toDate', error); },
    });
  }

  protected fillUserShifts(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: financialTransactionController.fillUserShifts
    // business logic not yet extracted for fillUserShifts — see eir::uir's module docs
    console.warn("fillUserShifts: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected fillUserCompletedShifts(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: financialTransactionController.fillUserCompletedShifts
    // business logic not yet extracted for fillUserCompletedShifts — see eir::uir's module docs
    console.warn("fillUserCompletedShifts: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected fillUserUncompletedShifts(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: financialTransactionController.fillUserUncompletedShifts
    // business logic not yet extracted for fillUserUncompletedShifts — see eir::uir's module docs
    console.warn("fillUserUncompletedShifts: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToHandoverStatusReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: financialTransactionController.navigateToHandoverStatusReport
    // business logic not yet extracted for navigateToHandoverStatusReport — see eir::uir's module docs
    console.warn("navigateToHandoverStatusReport: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /handover-status-report; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/reports/cashier_reports/all_cashier_shifts.xhtml)
    this.submitting.set(false);
  }
}
