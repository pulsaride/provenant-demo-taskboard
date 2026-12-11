import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { FinancialTransactionControllerApi } from '../api/financial-transaction-controller.api';
import { PaymentMethod } from '../api/models';

@Component({
  selector: 'app-handover-start-select',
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
      <button type="button" (click)="navigateBackToPaymentHandoverCreate()" [disabled]="submitting()">Back to Shift Handover</button>
      <!-- TODO(widget): p:badge bound to nameWithTitle not emitted: widget_not_proven -->
      <span>{{ displayValues.deptId }}</span>
      <span>{{ displayValues.createdAt }}</span>
      <label>Shift End Bill ID</label>
      <span>{{ displayValues.deptId }}</span>
      <label>Shift Ended At</label>
      <span>{{ displayValues.createdAt }}</span>
      <span>{{ displayValues.total }}</span>
      <!-- TODO(widget): output bound to financialTransactionController.selectedBundle.date not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.selectedPaymentMethod.label not emitted: read_property_of_non_record -->
      <!-- TODO(widget): output bound to financialTransactionController.selectedBundle.cashValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.selectedBundle.cardValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.selectedBundle.agentValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.selectedBundle.chequeValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.selectedBundle.creditValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.selectedBundle.iouValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.selectedBundle.multiplePaymentMethodsValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.selectedBundle.onlineSettlementValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.selectedBundle.patientDepositValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.selectedBundle.patientPointsValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.selectedBundle.slipValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.selectedBundle.staffValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.selectedBundle.staffWelfareValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.selectedBundle.voucherValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.selectedBundle.iouValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.selectedBundle.ewalletValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.selectedBundle.cashHandoverValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.selectedBundle.cardHandoverValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.selectedBundle.agentHandoverValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.selectedBundle.chequeHandoverValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.selectedBundle.creditHandoverValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.selectedBundle.iouHandoverValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.selectedBundle.multiplePaymentMethodsHandoverValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.selectedBundle.onlineSettlementHandoverValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.selectedBundle.patientDepositHandoverValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.selectedBundle.patientPointsHandoverValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.selectedBundle.slipHandoverValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.selectedBundle.staffHandoverValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.selectedBundle.staffWelfareHandoverValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.selectedBundle.voucherHandoverValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.selectedBundle.iouHandoverValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.selectedBundle.ewalletValue not emitted: endpoint_not_available -->
      <button type="button" (click)="updateForPaymentHandoverSelectionAtCreate()" [disabled]="submitting()">Update</button>
      <!-- TODO(widget): p:dataTable bound to financialTransactionController.selectedBundle.denominationTransactions not emitted: table_attributes_unsupported (column:title) -->
      <button type="button" (click)="selectAllForPaymentHandoverSelectionAtCreate()" [disabled]="submitting()">Select All</button>
      <button type="button" (click)="unselectAllForPaymentHandoverSelection()" [disabled]="submitting()">Unselect All</button>
      <button type="button" (click)="updateForPaymentHandoverSelectionAtCreate()" [disabled]="submitting()">Update</button>
      <!-- TODO(p:ajax event=blur listener=#&#123;financialTransactionController.selectedBundle.calculateTotalHandoverByDenominationQuantities()&#125; process=txtDenoQtyHandover update=:#&#123;p:resolveFirstComponentWithId(&#39;txtDenoVal&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;gpHandoverValues&#39;,view).clientId&#125; :growl) bound to deno.denominationQty: ajax_owner_not_emitted -->
    </form>
  `,
})
export class HandoverStartSelectComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { deptId: string; createdAt: string; total: number } = { deptId: '', createdAt: '', total: 0 };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected financialTransactionController: { selectedPaymentMethod: PaymentMethod | null } = { selectedPaymentMethod: null };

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
    this.financialTransactionControllerApi.getSelectedPaymentMethod().subscribe({
      next: (value) => { this.financialTransactionController.selectedPaymentMethod = value;  },
      error: (error: unknown) => { console.error('financialTransactionController.selectedPaymentMethod', error); },
    });
  }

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

  protected updateForPaymentHandoverSelectionAtCreate(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: financialTransactionController.updateForPaymentHandoverSelectionAtCreate
    // business logic not yet extracted for updateForPaymentHandoverSelectionAtCreate — see eir::uir's module docs
    console.warn("updateForPaymentHandoverSelectionAtCreate: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected selectAllForPaymentHandoverSelectionAtCreate(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: financialTransactionController.selectAllForPaymentHandoverSelectionAtCreate
    // business logic not yet extracted for selectAllForPaymentHandoverSelectionAtCreate — see eir::uir's module docs
    console.warn("selectAllForPaymentHandoverSelectionAtCreate: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected unselectAllForPaymentHandoverSelection(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: financialTransactionController.unselectAllForPaymentHandoverSelection
    // business logic not yet extracted for unselectAllForPaymentHandoverSelection — see eir::uir's module docs
    console.warn("unselectAllForPaymentHandoverSelection: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
