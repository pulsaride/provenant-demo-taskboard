import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { BhtSummeryControllerApi } from '../api/bht-summery-controller.api';
import { PatientControllerApi } from '../api/patient-controller.api';
import { PostFinalBillInwardPaymentControllerApi } from '../api/post-final-bill-inward-payment-controller.api';
import { PaymentMethod } from '../api/models';

@Component({
  selector: 'app-inward-bill-post-final-payment',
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
      <label>Final Bill Net Total</label>
      <label>:</label>
      <!-- TODO(widget): output bound to postFinalBillInwardPaymentController.current.patientEncounter.finalBill.netTotal not emitted: endpoint_not_available -->
      <label>Paid So Far</label>
      <label>:</label>
      <span>{{ displayValues.liveBalanceDue }}</span>
      <label class="mt-2">Payment Mode</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentMethod" formControlName="paymentMethod" (change)="ajax_paymentMethod_change()">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <option value="Cash">Cash</option>
        <option value="Card">Card</option>
        <option value="Cheque">Cheque</option>
        <option value="Slip">Slip</option>
        <option value="ewallet">e-Wallet</option>
        <option value="OnlineSettlement">Online Settlement</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to paymentMethod not reproduced: autoWidth, class -->
      <label class="mt-2">Paying Amount</label>
      <!-- TODO(widget): p:inputText bound to total not emitted: converter_number_unsupported (child:f:convertNumber) -->
      <label class="mt-2">Comments</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="comment" type="text" formControlName="comment" class="w-100" />
      <button type="button" (click)="pay()" [disabled]="submitting()">Pay</button>
      <button type="button" (click)="makeNull()" [disabled]="submitting()">Clear</button>
      <!-- TODO(widget): p:dataTable bound to postFinalBillInwardPaymentController.postFinalPaymentBillsForCurrentEncounter not emitted: table_attributes_unsupported (column:class) -->
      <button type="button" (click)="makeNull()" [disabled]="submitting()">New Payment</button>
      <!-- TODO(widget): call bound to postFinalBillInwardPaymentController.navigateToViewPostFinalPayment not emitted: endpoint_not_available -->
      <button type="button" (click)="navigateToIntrimBillRefreshFromPostFinalPayment()" [disabled]="submitting()">Interim Bill</button>
      <button type="button" (click)="navigateToInpationDashbord()" [disabled]="submitting()">Inpatient Dashboard</button>
      <dialog id="dlg_postFinalPaymentConfigDialog">
        <header>Inward Payment Bill Printer Configuration</header>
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
              <label for="inwardPaymentA4Paper" class="ms-2">A4 Paper</label>
              <input id="inwardPaymentA4Paper" type="checkbox" formControlName="inwardPaymentA4Paper" />
            </div>
          </div>
        </div>
        <div class="d-flex gap-2 mt-3">
          <button type="button" (click)="saveInwardPaymentConfig()" [disabled]="submitting()">Apply &amp; Close</button>
          <!-- TODO(ui_text): command_text_not_carried -->
        </div>
        <button type="button" (click)="hide_postFinalPaymentConfigDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:closeOnEscape -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;postFinalPaymentConfigDialog&#39;).show();) bound to offset:22303: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=open listener=#&#123;pharmacyConfigController.loadCurrentConfig&#125; update=postFinalPaymentConfigForm) bound to offset:25323: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;postFinalPaymentConfigDialog&#39;).hide(); return false;) bound to offset:27494: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;postFinalPaymentConfigDialog&#39;).hide(); return false;) bound to offset:27494: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class InwardBillPostFinalPaymentComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { liveBalanceDue: number } = { liveBalanceDue: 0 };
  protected readonly form = this.fb.nonNullable.group({
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    comment: [''],
    inwardPaymentPosPaper: [false],
    inwardPaymentFiveFivePaper: [false],
    inwardPaymentA4Paper: [false],
  });


  protected postFinalBillInwardPaymentController: { liveBalanceDue: number | null; paymentMethod: PaymentMethod | null; comment: string | null } = { liveBalanceDue: null, paymentMethod: null, comment: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    private readonly bhtSummeryControllerApi: BhtSummeryControllerApi,
    private readonly patientControllerApi: PatientControllerApi,
    private readonly postFinalBillInwardPaymentControllerApi: PostFinalBillInwardPaymentControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/inward/inward_bill_post_final_payment.xhtml@21329)
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method navigateToViewPostFinalPayment(path): argument binding unproven, no call emitted (source: src/main/webapp/inward/inward_bill_post_final_payment.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.postFinalBillInwardPaymentControllerApi.getLiveBalanceDue().subscribe({
      next: (value) => { this.postFinalBillInwardPaymentController.liveBalanceDue = value;  },
      error: (error: unknown) => { console.error('postFinalBillInwardPaymentController.liveBalanceDue', error); },
    });
    this.postFinalBillInwardPaymentControllerApi.getPaymentMethod().subscribe({
      next: (value) => { this.postFinalBillInwardPaymentController.paymentMethod = value;  },
      error: (error: unknown) => { console.error('postFinalBillInwardPaymentController.paymentMethod', error); },
    });
    this.postFinalBillInwardPaymentControllerApi.getComment().subscribe({
      next: (value) => { this.postFinalBillInwardPaymentController.comment = value; if (value != null) { this.form.patchValue({ comment: value }); } },
      error: (error: unknown) => { console.error('postFinalBillInwardPaymentController.comment', error); },
    });
  }

  protected bhtListener(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.postFinalBillInwardPaymentControllerApi.bhtListener().subscribe({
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
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_bill_post_final_payment.xhtml)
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
    // TODO(call): accessor_not_proven: postFinalBillInwardPaymentController.navigateToInpationDashbord
    // business logic not yet extracted for navigateToInpationDashbord — see eir::uir's module docs
    console.warn("navigateToInpationDashbord: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/inward/inward_bill_post_final_payment.xhtml)
    this.submitting.set(false);
  }

  protected pay(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: postFinalBillInwardPaymentController.pay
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
    // TODO(call): accessor_not_proven: postFinalBillInwardPaymentController.makeNull
    // business logic not yet extracted for makeNull — see eir::uir's module docs
    console.warn("makeNull: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToIntrimBillRefreshFromPostFinalPayment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_bill_post_final_payment.xhtml)
    this.bhtSummeryControllerApi.navigateToIntrimBillRefreshFromPostFinalPayment().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToIntrimBillRefreshFromPostFinalPayment', error);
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
    // TODO(call): endpoint_needs_form_body for postFinalBillInwardPaymentController.updatePaymentData
  }

  protected show_postFinalPaymentConfigDialog(): void {
    (document.getElementById('dlg_postFinalPaymentConfigDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_postFinalPaymentConfigDialog(): void {
    (document.getElementById('dlg_postFinalPaymentConfigDialog') as HTMLDialogElement | null)?.close();
  }
}
