import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ConversationContext } from '../api/conversation';
import { FinancialTransactionControllerApi } from '../api/financial-transaction-controller.api';

@Component({
  selector: 'app-handover-start-all-bill-type-details',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="navigateBackToPaymentHandoverCreate()" data-legacy-body>
      <!-- TODO(ui_text): head_not_carried:meta -->
      <!-- TODO(ui_text): head_not_carried:title -->
      <!-- TODO(widget): output bound to sessionController.loggedUser.institution.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to sessionController.loggedUser.department.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to sessionController.loggedUser.webUserPerson.name not emitted: endpoint_not_available -->
      <!-- TODO(ui_text): script_not_carried -->
      <div class="container-fluid">
        <!-- TODO(ui_text): layout_attributes_unsupported:class -->
        <button type="submit" [disabled]="submitting()">Back</button>
        <div class="row">
          <div class="col"><!-- TODO(ui_text): layout_attributes_unsupported:layout --> Type: <!-- TODO(widget): output bound to financialTransactionController.selectedBundle.paymentHandover.description not emitted: endpoint_not_available --> Institution: <!-- TODO(ui_text): text_expression_not_carried --> Site: <!-- TODO(ui_text): text_expression_not_carried --> Department: <!-- TODO(ui_text): text_expression_not_carried --> User: <!-- TODO(widget): output bound to financialTransactionController.selectedBundle.user.webUserPerson.nameWithTitle not emitted: endpoint_not_available --> Date: <!-- TODO(widget): output bound to financialTransactionController.selectedBundle.date not emitted: endpoint_not_available --> Payment Methods: <!-- TODO(ui_text): conditional_rendering:content_not_static --><!-- TODO(ui_text): conditional_rendering:content_not_static --><!-- TODO(ui_text): conditional_rendering:content_not_static --><!-- TODO(ui_text): conditional_rendering:content_not_static --><!-- TODO(ui_text): conditional_rendering:content_not_static --><!-- TODO(ui_text): conditional_rendering:content_not_static --><!-- TODO(ui_text): conditional_rendering:content_not_static --><!-- TODO(ui_text): conditional_rendering:content_not_static --><!-- TODO(ui_text): conditional_rendering:content_not_static --><!-- TODO(ui_text): conditional_rendering:content_not_static --><!-- TODO(ui_text): conditional_rendering:content_not_static --><!-- TODO(ui_text): conditional_rendering:content_not_static --><!-- TODO(ui_text): conditional_rendering:content_not_static --></div>
          <div class="col"><!-- TODO(ui_text): layout_attributes_unsupported:layout --><!-- TODO(ui_text): conditional_rendering:content_not_static --><!-- TODO(ui_text): conditional_rendering:content_not_static --><!-- TODO(widget): output bound to financialTransactionController.selectedBundle.cashValue not emitted: endpoint_not_available --> <!-- TODO(ui_text): conditional_rendering:content_not_static --><!-- TODO(ui_text): conditional_rendering:content_not_static --><!-- TODO(widget): output bound to financialTransactionController.selectedBundle.cardValue not emitted: endpoint_not_available --> <!-- TODO(ui_text): conditional_rendering:content_not_static --><!-- TODO(ui_text): conditional_rendering:content_not_static --><!-- TODO(widget): output bound to financialTransactionController.selectedBundle.creditValue not emitted: endpoint_not_available --> <!-- TODO(ui_text): conditional_rendering:content_not_static --><!-- TODO(ui_text): conditional_rendering:content_not_static --><!-- TODO(widget): output bound to financialTransactionController.selectedBundle.staffValue not emitted: endpoint_not_available --> <!-- TODO(ui_text): conditional_rendering:content_not_static --><!-- TODO(ui_text): conditional_rendering:content_not_static --><!-- TODO(widget): output bound to financialTransactionController.selectedBundle.voucherValue not emitted: endpoint_not_available --> <!-- TODO(ui_text): conditional_rendering:content_not_static --><!-- TODO(ui_text): conditional_rendering:content_not_static --><!-- TODO(widget): output bound to financialTransactionController.selectedBundle.iouValue not emitted: endpoint_not_available --> <!-- TODO(ui_text): conditional_rendering:content_not_static --><!-- TODO(ui_text): conditional_rendering:content_not_static --><!-- TODO(widget): output bound to financialTransactionController.selectedBundle.agentValue not emitted: endpoint_not_available --> <!-- TODO(ui_text): conditional_rendering:content_not_static --><!-- TODO(ui_text): conditional_rendering:content_not_static --><!-- TODO(widget): output bound to financialTransactionController.selectedBundle.chequeValue not emitted: endpoint_not_available --> <!-- TODO(ui_text): conditional_rendering:content_not_static --><!-- TODO(ui_text): conditional_rendering:content_not_static --><!-- TODO(widget): output bound to financialTransactionController.selectedBundle.slipValue not emitted: endpoint_not_available --> <!-- TODO(ui_text): conditional_rendering:content_not_static --><!-- TODO(ui_text): conditional_rendering:content_not_static --><!-- TODO(widget): output bound to financialTransactionController.selectedBundle.ewalletValue not emitted: endpoint_not_available --> <!-- TODO(ui_text): conditional_rendering:content_not_static --><!-- TODO(ui_text): conditional_rendering:content_not_static --><!-- TODO(widget): output bound to financialTransactionController.selectedBundle.patientPointsValue not emitted: endpoint_not_available --> <!-- TODO(ui_text): conditional_rendering:content_not_static --><!-- TODO(ui_text): conditional_rendering:content_not_static --><!-- TODO(widget): output bound to financialTransactionController.selectedBundle.onlineSettlementValue not emitted: endpoint_not_available --> <!-- TODO(ui_text): conditional_rendering:content_not_static --><!-- TODO(ui_text): conditional_rendering:content_not_static --><!-- TODO(widget): output bound to financialTransactionController.selectedBundle.onCallValue not emitted: endpoint_not_available --> </div>
        </div>
      <!-- TODO(widget): p:dataTable bound to financialTransactionController.selectedBundle.reportTemplateRows not emitted: table_attributes_unsupported (column:class, column:rendered, column:sortBy, filterEvent, globalFilterOnly, sortBy) -->
      </div>
    </form>
  `,
})
export class HandoverStartAllBillTypeDetailsComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly conversation: ConversationContext,
    private readonly financialTransactionControllerApi: FinancialTransactionControllerApi,
  ) {}

  protected navigateBackToPaymentHandoverCreate(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.financialTransactionControllerApi.navigateBackToPaymentHandoverCreate().subscribe({
      next: () => {
        void this.router.navigateByUrl('/handover-start-all');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateBackToPaymentHandoverCreate', error);
        this.submitting.set(false);
      },
    });
  }
}
