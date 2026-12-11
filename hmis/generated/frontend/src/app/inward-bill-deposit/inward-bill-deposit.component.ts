import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ConversationContext } from '../api/conversation';
import { BhtSummeryControllerApi } from '../api/bht-summery-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { InwardDepositControllerApi } from '../api/inward-deposit-controller.api';
import { InwardRawTextReceiptControllerApi } from '../api/inward-raw-text-receipt-controller.api';
import { InwardSearchApi } from '../api/inward-search.api';
import { PatientControllerApi } from '../api/patient-controller.api';
import { PaymentMethod } from '../api/models';

@Component({
  selector: 'app-inward-bill-deposit',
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
      <label class="mt-2">Type Patient Name or BHT : </label>
      <!-- TODO(widget): admcc:admission_search bound to patientEncounter not emitted: widget_not_proven -->
      <button type="button" (click)="bhtListener()" [disabled]="submitting()">select</button>
      <button type="button" (click)="navigateToSearchPatients()" [disabled]="submitting()">Lookup</button>
      <button type="button" (click)="navigateToOpdPatientProfile()" [disabled]="submitting()">Patient Profile</button>
      <!-- TODO(widget): f:setPropertyActionListener bound to patient not emitted: widget_not_proven -->
      <button type="button" (click)="navigateToInpationDashbord()" [disabled]="submitting()">Inpatient Dashboard</button>
      <label class="mt-2">Payment Mode</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentMethod" formControlName="paymentMethod" (change)="ajax_paymentMethod_change()">
        <option [ngValue]="null">Select Payment Method.</option>
        @for (item of paymentMethodsForIwardDepositOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to paymentMethod not reproduced: autoWidth, class -->
      <!-- TODO(widget): output bound to inwardDepositController.current.patientEncounter.lastProcessBy.webUserPerson.nameWithTitle not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to inwardDepositController.current.patientEncounter.lastProcessAt not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to inwardDepositController.current.patientEncounter.totalAtFinalProcessing not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to inwardDepositController.current.patientEncounter.discountAvailableAtFinalProcessing not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to inwardDepositController.current.patientEncounter.totalPatientPaidAtFinalProcessing not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to inwardDepositController.current.patientEncounter.totalCompanyPaidAtFinalProcessing not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to inwardDepositController.current.patientEncounter.amountDueAtFinalProcessing not emitted: endpoint_not_available -->
      <span>{{ displayValues.due }}</span>
      <label class="mt-2">Paying Amount</label>
      <!-- TODO(widget): p:inputText bound to total not emitted: converter_number_unsupported (child:f:convertNumber) -->
      <label class="mt-2">Comments</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="comment" type="text" formControlName="comment" class="w-100" />
      <label class="mt-2">Payment Type</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="comment" formControlName="comment">
        <option value="">Select Payment Type</option>
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to comment not reproduced: class, editable, filter, filterMatchMode, placeholder -->
      <button type="button" (click)="pay()" [disabled]="submitting()">Pay</button>
      <button type="button" (click)="makeNull()" [disabled]="submitting()">Clear</button>
      <button type="button" (click)="navigateToIntrimBillRefreshFromDeposit()" [disabled]="submitting()">Interim Bill</button>
      <button type="button" (click)="navigateToInpationDashbord()" [disabled]="submitting()">Inpatient Dashboard</button>
      <button type="button" (click)="navigateToDepositBillCancellation()" [disabled]="submitting()">To Cancel</button>
      <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
      <!-- TODO(widget): call bound to inwardRefundController.navigateToRefundFromDepositBill not emitted: endpoint_not_available -->
      <button type="button" (click)="makeNull()" [disabled]="submitting()">New Deposit</button>
      <button type="button" (click)="streamCurrentDepositReceiptAsRawText()" [disabled]="submitting()">Print (Raw Text)</button>
      <!-- TODO(widget): ui:param bound to current not emitted: widget_not_proven -->
      <!-- TODO(widget): ui:param bound to department not emitted: widget_not_proven -->
      <dialog id="dlg_inwardPaymentConfigDialog">
        <header>Inward Payment and Deposit Bill Printer Configuration</header>
        <div class="card config-section">
          <div class="card-header"><i class="fas fa-file-alt me-2"></i> Paper Format Settings </div>
          <div class="card-body">
            <div class="mb-3">
              <label for="inwardPaymentPosPaper" class="ms-2">POS Paper</label>
              <input id="inwardPaymentPosPaper" type="checkbox" formControlName="inwardPaymentPosPaper" />
            </div>
            <div class="mb-3">
              <label for="inwardPaymentFiveFivePaper" class="ms-2">5×5 Paper</label>
              <input id="inwardPaymentFiveFivePaper" type="checkbox" formControlName="inwardPaymentFiveFivePaper" />
            </div>
            <div class="mb-3">
              <label for="inwardPaymentFiveFiveCustom3Paper" class="ms-2">5×5 Custom 3 Paper</label>
              <input id="inwardPaymentFiveFiveCustom3Paper" type="checkbox" formControlName="inwardPaymentFiveFiveCustom3Paper" />
            </div>
            <div class="mb-3">
              <label for="inwardPaymentA4Paper" class="ms-2">A4 Paper</label>
              <input id="inwardPaymentA4Paper" type="checkbox" formControlName="inwardPaymentA4Paper" />
            </div>
            <div class="mb-3">
              <label for="inwardPaymentDotMatrixPaper" class="ms-2">Dot-Matrix Paper (LQ-310)</label>
              <input id="inwardPaymentDotMatrixPaper" type="checkbox" formControlName="inwardPaymentDotMatrixPaper" />
            </div>
          </div>
        </div>
        <!-- TODO(ui_text): include_not_carried -->
        <div class="d-flex gap-2 mt-3">
          <button type="button" (click)="saveSettings()" [disabled]="submitting()">Apply &amp; Close</button>
          <button type="button" (click)="saveInwardPaymentConfig()" [disabled]="submitting()">Apply &amp; Close</button>
          <!-- TODO(ui_text): command_text_not_carried -->
        </div>
        <button type="button" (click)="hide_inwardPaymentConfigDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:closeOnEscape -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;inwardPaymentConfigDialog&#39;).show();) bound to offset:28547: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=open listener=#&#123;pharmacyConfigController.loadCurrentConfig&#125; update=inwardPaymentConfigForm) bound to offset:36818: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;inwardPaymentConfigDialog&#39;).hide(); return false;) bound to offset:39867: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;inwardPaymentConfigDialog&#39;).hide(); return false;) bound to offset:39867: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class InwardBillDepositComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsForIwardDepositOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { due: number } = { due: 0 };
  // TODO(duplicate_control): comment is bound by widgets of different kind or type (text(readonly=false):string:-:disabled=false / select(multiple=false):string:-:disabled=false); the first defines the form control
  protected readonly form = this.fb.nonNullable.group({
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    comment: [''],
    inwardPaymentPosPaper: [false],
    inwardPaymentFiveFivePaper: [false],
    inwardPaymentFiveFiveCustom3Paper: [false],
    inwardPaymentA4Paper: [false],
    inwardPaymentDotMatrixPaper: [false],
  });


  protected inwardDepositController: { paymentMethod: PaymentMethod | null; due: number | null; comment: string | null } = { paymentMethod: null, due: null, comment: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly conversation: ConversationContext,
    private readonly bhtSummeryControllerApi: BhtSummeryControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly inwardDepositControllerApi: InwardDepositControllerApi,
    private readonly inwardRawTextReceiptControllerApi: InwardRawTextReceiptControllerApi,
    private readonly inwardSearchApi: InwardSearchApi,
    private readonly patientControllerApi: PatientControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/inward/inward_bill_deposit.xhtml@31925)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/inward/inward_bill_deposit.xhtml@32572)
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method navigateToRefundFromDepositBill(path): argument binding unproven, no call emitted (source: src/main/webapp/inward/inward_bill_deposit.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.inwardDepositControllerApi.getPaymentMethod().subscribe({
      next: (value) => { this.inwardDepositController.paymentMethod = value;  },
      error: (error: unknown) => { console.error('inwardDepositController.paymentMethod', error); },
    });
    this.inwardDepositControllerApi.getDue().subscribe({
      next: (value) => { this.inwardDepositController.due = value;  },
      error: (error: unknown) => { console.error('inwardDepositController.due', error); },
    });
    this.inwardDepositControllerApi.getComment().subscribe({
      next: (value) => { this.inwardDepositController.comment = value; if (value != null) { this.form.patchValue({ comment: value }); } },
      error: (error: unknown) => { console.error('inwardDepositController.comment', error); },
    });
    this.enumControllerApi.getPaymentMethodsForIwardDeposit$1().subscribe({
      next: (value) => { this.paymentMethodsForIwardDepositOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForIwardDeposit~1 items', error); },
    });
  }

  protected bhtListener(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.inwardDepositControllerApi.bhtListener().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('bhtListener', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToSearchPatients(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.patientControllerApi.navigateToSearchPatients().subscribe({
      next: () => {
        void this.router.navigateByUrl('/opd-patient-search');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToSearchPatients', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToOpdPatientProfile(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_bill_deposit.xhtml)
    this.patientControllerApi.navigateToOpdPatientProfile().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToOpdPatientProfile', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToInpationDashbord(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: inwardDepositController.navigateToInpationDashbord
    // business logic not yet extracted for navigateToInpationDashbord — see eir::uir's module docs
    console.warn("navigateToInpationDashbord: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/inward/inward_bill_deposit.xhtml)
    this.submitting.set(false);
  }

  protected pay(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: inwardDepositController.pay
    // business logic not yet extracted for pay — see eir::uir's module docs
    console.warn("pay: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected makeNull(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: inwardDepositController.makeNull
    // business logic not yet extracted for makeNull — see eir::uir's module docs
    console.warn("makeNull: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToIntrimBillRefreshFromDeposit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_bill_deposit.xhtml)
    this.bhtSummeryControllerApi.navigateToIntrimBillRefreshFromDeposit().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToIntrimBillRefreshFromDeposit', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToDepositBillCancellation(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_bill_deposit.xhtml)
    this.inwardSearchApi.navigateToDepositBillCancellation().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToDepositBillCancellation', error);
        this.submitting.set(false);
      },
    });
  }

  protected streamCurrentDepositReceiptAsRawText(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: inwardDepositController.streamCurrentDepositReceiptAsRawText
    // business logic not yet extracted for streamCurrentDepositReceiptAsRawText — see eir::uir's module docs
    console.warn("streamCurrentDepositReceiptAsRawText: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected saveSettings(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.inwardRawTextReceiptControllerApi.saveSettings().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('saveSettings', error);
        this.submitting.set(false);
      },
    });
  }

  protected saveInwardPaymentConfig(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: pharmacyConfigController.saveInwardPaymentConfig
    // business logic not yet extracted for saveInwardPaymentConfig — see eir::uir's module docs
    console.warn("saveInwardPaymentConfig: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_paymentMethod_change(): void {
    if (this.form.controls['paymentMethod'].invalid) {
      this.form.controls['paymentMethod'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_needs_form_body for inwardDepositController.updatePaymentData
  }

  protected show_inwardPaymentConfigDialog(): void {
    (document.getElementById('dlg_inwardPaymentConfigDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_inwardPaymentConfigDialog(): void {
    (document.getElementById('dlg_inwardPaymentConfigDialog') as HTMLDialogElement | null)?.close();
  }
}
