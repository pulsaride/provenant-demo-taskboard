import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { FinancialTransactionControllerApi } from '../api/financial-transaction-controller.api';

@Component({
  selector: 'app-fund-transfer-bill-cancel',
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
      <button type="button" (click)="navigateBackToMyFloatOuts()" [disabled]="submitting()">Back to My Float Outs</button>
      <!-- TODO(widget): output bound to financialTransactionController.fundTransferBillToCancel.deptId not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.fundTransferBillToCancel.fromWebUser.webUserPerson.nameWithTitle not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.fundTransferBillToCancel.toWebUser.webUserPerson.nameWithTitle not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.fundTransferBillToCancel.createdAt not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.fundTransferBillToCancel.comments not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.fundTransferBillToCancel.absoluteNetTotalTransient not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to financialTransactionController.fundTransferBillToCancel.payments not emitted: endpoint_not_available -->
      <label for="fundTransferCancellationReason" class="fw-bold">Cancellation Reason *</label>
      <textarea id="fundTransferCancellationReason" formControlName="fundTransferCancellationReason" class="w-100" placeholder="Please provide a reason for cancelling this float transfer..." rows="3"></textarea>
      <!-- TODO(widget-attributes): attributes bound to fundTransferCancellationReason not reproduced: validation_message:requiredMessage -->
      <button type="button" (click)="cancelFundTransferBill()" [disabled]="submitting()">Confirm Cancellation</button>
    </form>
  `,
})
export class FundTransferBillCancelComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fundTransferCancellationReason: ['', [Validators.required]],
  });


  protected financialTransactionController: { fundTransferCancellationReason: string | null } = { fundTransferCancellationReason: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    private readonly financialTransactionControllerApi: FinancialTransactionControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.financialTransactionControllerApi.getFundTransferCancellationReason().subscribe({
      next: (value) => { this.financialTransactionController.fundTransferCancellationReason = value; if (value != null) { this.form.patchValue({ fundTransferCancellationReason: value }); } },
      error: (error: unknown) => { console.error('financialTransactionController.fundTransferCancellationReason', error); },
    });
  }

  protected navigateBackToMyFloatOuts(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body: string = this.form.getRawValue().fundTransferCancellationReason;
    this.financialTransactionControllerApi.navigateBackToMyFloatOuts(body).subscribe({
      next: () => {
        void this.router.navigateByUrl('/fund-transfer-bills-my-float-outs');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateBackToMyFloatOuts', error);
        this.submitting.set(false);
      },
    });
  }

  protected cancelFundTransferBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/cashier/fund_transfer_bill_cancel.xhtml)
    const body: string = this.form.getRawValue().fundTransferCancellationReason;
    this.financialTransactionControllerApi.cancelFundTransferBill(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('cancelFundTransferBill', error);
        this.submitting.set(false);
      },
    });
  }
}
