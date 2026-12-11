import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { FinancialTransactionControllerApi } from '../api/financial-transaction-controller.api';

@Component({
  selector: 'app-fund-transfer-request-bill-print',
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
      <button type="button" (click)="navigateToFinancialTransactionIndex()" [disabled]="submitting()">Back to Cashier</button>
      <button type="button" (click)="navigateToMyFundTransferRequests()" [disabled]="submitting()">My Requests</button>
      <!-- TODO(widget): output bound to financialTransactionController.currentBill.fromWebUser.webUserPerson.nameWithTitle not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.currentBill.toWebUser.webUserPerson.nameWithTitle not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.currentBill.createdAt not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.currentBill.deptId not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.currentBill.netTotal not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.currentBill.comments not emitted: endpoint_not_available -->
    </form>
  `,
})
export class FundTransferRequestBillPrintComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    private readonly financialTransactionControllerApi: FinancialTransactionControllerApi,
  ) {}

  protected navigateToFinancialTransactionIndex(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.financialTransactionControllerApi.navigateToFinancialTransactionIndex().subscribe({
      next: () => {
        void this.router.navigateByUrl('/webapp-cashier-index');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToFinancialTransactionIndex', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToMyFundTransferRequests(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.financialTransactionControllerApi.navigateToMyFundTransferRequests().subscribe({
      next: () => {
        void this.router.navigateByUrl('/fund-transfer-my-requests');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToMyFundTransferRequests', error);
        this.submitting.set(false);
      },
    });
  }
}
