import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { FinancialTransactionControllerApi } from '../api/financial-transaction-controller.api';

@Component({
  selector: 'app-fund-transfer-bill-decline',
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
      <button type="button" (click)="navigateBackToMyFloatIns()" [disabled]="submitting()">Back to My Float Ins</button>
      <!-- TODO(widget): output bound to financialTransactionController.fundTransferBillToDecline.deptId not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.fundTransferBillToDecline.fromWebUser.webUserPerson.nameWithTitle not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.fundTransferBillToDecline.toWebUser.webUserPerson.nameWithTitle not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.fundTransferBillToDecline.createdAt not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.fundTransferBillToDecline.comments not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.fundTransferBillToDecline.absoluteNetTotalTransient not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to financialTransactionController.fundTransferBillToDecline.payments not emitted: endpoint_not_available -->
      <label for="fundTransferDeclineReason" class="fw-bold">Decline Reason *</label>
      <textarea id="fundTransferDeclineReason" formControlName="fundTransferDeclineReason" class="w-100" placeholder="Please provide a reason for declining this float transfer..." rows="3"></textarea>
      <!-- TODO(widget-attributes): attributes bound to fundTransferDeclineReason not reproduced: validation_message:requiredMessage -->
      <button type="button" (click)="declineFundTransferBill()" [disabled]="submitting()">Confirm Decline</button>
    </form>
  `,
})
export class FundTransferBillDeclineComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fundTransferDeclineReason: ['', [Validators.required]],
  });


  protected financialTransactionController: { fundTransferDeclineReason: string | null } = { fundTransferDeclineReason: null };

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
    this.financialTransactionControllerApi.getFundTransferDeclineReason().subscribe({
      next: (value) => { this.financialTransactionController.fundTransferDeclineReason = value; if (value != null) { this.form.patchValue({ fundTransferDeclineReason: value }); } },
      error: (error: unknown) => { console.error('financialTransactionController.fundTransferDeclineReason', error); },
    });
  }

  protected navigateBackToMyFloatIns(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body: string = this.form.getRawValue().fundTransferDeclineReason;
    this.financialTransactionControllerApi.navigateBackToMyFloatIns(body).subscribe({
      next: () => {
        void this.router.navigateByUrl('/fund-transfer-bills-for-me-to-receive');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateBackToMyFloatIns', error);
        this.submitting.set(false);
      },
    });
  }

  protected declineFundTransferBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/cashier/fund_transfer_bill_decline.xhtml)
    const body: string = this.form.getRawValue().fundTransferDeclineReason;
    this.financialTransactionControllerApi.declineFundTransferBill(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('declineFundTransferBill', error);
        this.submitting.set(false);
      },
    });
  }
}
