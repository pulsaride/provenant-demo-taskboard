import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FinancialTransactionControllerApi } from '../api/financial-transaction-controller.api';
import { FinancialTransactionControllerFillMyCompletedShiftsRequest, FinancialTransactionControllerFillMyShiftsRequest, FinancialTransactionControllerFillMyUncompletedShiftsRequest } from '../api/models';

@Component({
  selector: 'app-my-shifts',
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
      <button type="button" class="ui-button-success m-1" (click)="fillMyShifts()" [disabled]="submitting()">List All My Shifts</button>
      <button type="button" class="ui-button-success m-1" (click)="fillMyCompletedShifts()" [disabled]="submitting()">List Handover Completed Bills</button>
      <button type="button" class="ui-button-danger m-1" (click)="fillMyUncompletedShifts()" [disabled]="submitting()">List Handover Uncompleted Bills</button>
      <!-- TODO(widget): p:dataTable bound to financialTransactionController.bundle.reportTemplateRows not emitted: endpoint_not_available -->
    </form>
  `,
})
export class MyShiftsComponent implements OnInit {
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
  // TODO(nav): outcome null -> no navigation, the page is shown again; action method navigateToHandoverCreateBillForSelectedShift(path): argument binding unproven, no call emitted (source: src/main/webapp/cashier/my_shifts.xhtml)
  // TODO(nav): outcome "/cashier/handover_start_all?faces-redirect=true" -> /handover-start-all; action method navigateToHandoverCreateBillForSelectedShift(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/cashier/my_shifts.xhtml)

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

  protected fillMyShifts(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as FinancialTransactionControllerFillMyShiftsRequest;
    this.financialTransactionControllerApi.fillMyShifts(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('fillMyShifts', error);
        this.submitting.set(false);
      },
    });
  }

  protected fillMyCompletedShifts(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as FinancialTransactionControllerFillMyCompletedShiftsRequest;
    this.financialTransactionControllerApi.fillMyCompletedShifts(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('fillMyCompletedShifts', error);
        this.submitting.set(false);
      },
    });
  }

  protected fillMyUncompletedShifts(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as FinancialTransactionControllerFillMyUncompletedShiftsRequest;
    this.financialTransactionControllerApi.fillMyUncompletedShifts(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('fillMyUncompletedShifts', error);
        this.submitting.set(false);
      },
    });
  }
}
