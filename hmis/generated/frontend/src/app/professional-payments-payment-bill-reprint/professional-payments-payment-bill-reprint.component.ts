import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { BillSearchApi } from '../api/bill-search.api';

@Component({
  selector: 'app-professional-payments-payment-bill-reprint',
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
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:opdPaymentContent -->
      <button type="button" (click)="navigateToCancelOpdProfessionalPaymentBill()" [disabled]="submitting()">To Cancel</button>
      <span>{{ displayValues.address }}</span>
      <span>{{ displayValues.ageAsString }}</span>
      <span>{{ displayValues.phone }}</span>
      <span>{{ displayValues.deptId }}</span>
      <span>{{ displayValues.paymentMethod }}</span>
      <!-- TODO(widget): call bound to pageAdminController.navigateToPageAdmin not emitted: endpoint_not_available -->
      <dialog id="dlg_opdDoctorPaymentReprintConfigDialog">
        <header>OPD Doctor Payment Printer Configuration</header>
        <div class="row">
          <div class="col-12">
            <div class="card config-section">
              <div class="card-header"><span class="h6">OPD Doctor Payment Paper Settings</span></div>
              <div class="card-body">
                <!-- TODO(ui_text): panel_group_attribute:id -->
                <div class="mb-3">
                  <label for="opdDoctorPaymentA4Paper" class="ms-2">A4 Paper Format</label>
                  <input id="opdDoctorPaymentA4Paper" type="checkbox" formControlName="opdDoctorPaymentA4Paper" />
                  <small class="form-text text-muted d-block">Standard A4 size paper format for OPD Doctor Payment voucher</small>
                </div>
                <div class="mb-3">
                  <label for="opdDoctorPaymentFiveFivePaper" class="ms-2">5x5 Paper Format</label>
                  <input id="opdDoctorPaymentFiveFivePaper" type="checkbox" formControlName="opdDoctorPaymentFiveFivePaper" />
                  <small class="form-text text-muted d-block">5x5 inch paper format with headings for OPD Doctor Payment voucher</small>
                </div>
                <div class="mb-3">
                  <label for="opdDoctorPaymentPosPaper" class="ms-2">POS Paper Format</label>
                  <input id="opdDoctorPaymentPosPaper" type="checkbox" formControlName="opdDoctorPaymentPosPaper" />
                  <small class="form-text text-muted d-block">Point of Sale receipt format for OPD Doctor Payment voucher</small>
                </div>
                <div class="mb-3">
                  <label for="opdDoctorPaymentHideDetails" class="ms-2">Hide Details</label>
                  <input id="opdDoctorPaymentHideDetails" type="checkbox" formControlName="opdDoctorPaymentHideDetails" />
                  <small class="form-text text-muted d-block">Hide the details on the OPD Doctor Payment Bill</small>
                </div>
                <div class="mb-3">
                  <label for="opdDoctorPaymentHideFiveFiveHeader" class="ms-2">Hide 5x5 Header</label>
                  <input id="opdDoctorPaymentHideFiveFiveHeader" type="checkbox" formControlName="opdDoctorPaymentHideFiveFiveHeader" />
                  <small class="form-text text-muted d-block">Hide the Header Details on the OPD Doctor Payment 5x5 Bill</small>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="row mt-4">
          <div class="col-12">
            <div class="card">
              <div class="card-body">
                <div class="ui-messages ui-widget" aria-live="polite" id="opdDoctorPaymentReprintConfigMessages">
                  @for (message of facesMessages.list(); track $index) {
                    <div [class]="'ui-messages-' + message.severity.toLowerCase() + ' ui-corner-all'">
                      <ul><li><span [class]="'ui-messages-' + message.severity.toLowerCase() + '-summary'">{{ message.summary }}</span>@if (message.detail) {<span [class]="'ui-messages-' + message.severity.toLowerCase() + '-detail'">{{ message.detail }}</span>}</li></ul>
                    </div>
                  }
                </div>
                <div class="d-flex justify-content-between align-items-center">
                  <div class="d-flex gap-2">
                    <button type="button" (click)="saveOpdDoctorPaymentConfig()" [disabled]="submitting()">Apply &amp; Close</button>
                    <!-- TODO(ui_text): command_text_not_carried -->
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <button type="button" (click)="hide_opdDoctorPaymentReprintConfigDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:closeOnEscape -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:height -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:maximizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <!-- TODO(p:commandButton class=ui-button-secondary mx-1 event=action onclick=PF(&#39;opdDoctorPaymentReprintConfigDialog&#39;).show();) bound to offset:8525: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=open listener=#&#123;pharmacyConfigController.loadCurrentConfig&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;opdDoctorPaymentReprintCheckboxes&#39;,view).clientId&#125;) bound to offset:16614: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;opdDoctorPaymentReprintConfigDialog&#39;).hide(); return false;) bound to offset:22537: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;opdDoctorPaymentReprintConfigDialog&#39;).hide(); return false;) bound to offset:22537: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class ProfessionalPaymentsPaymentBillReprintComponent {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { address: string; ageAsString: string; phone: string; deptId: string; paymentMethod: unknown } = { address: '', ageAsString: '', phone: '', deptId: '', paymentMethod: null };
  protected readonly form = this.fb.nonNullable.group({
    opdDoctorPaymentA4Paper: [false],
    opdDoctorPaymentFiveFivePaper: [false],
    opdDoctorPaymentPosPaper: [false],
    opdDoctorPaymentHideDetails: [false],
    opdDoctorPaymentHideFiveFiveHeader: [false],
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly billSearchApi: BillSearchApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/opd/professional_payments/payment_bill_reprint.xhtml@9677)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/opd/professional_payments/payment_bill_reprint.xhtml@11392)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/opd/professional_payments/payment_bill_reprint.xhtml@13107)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/opd/professional_payments/payment_bill_reprint.xhtml@14828)
  // TODO(nav): outcome "/admin/page_configuration_view?faces-redirect=true" -> /page-configuration-view; action method navigateToPageAdmin(literal): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/opd/professional_payments/payment_bill_reprint.xhtml)

  protected navigateToCancelOpdProfessionalPaymentBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/opd/professional_payments/payment_bill_reprint.xhtml)
    this.billSearchApi.navigateToCancelOpdProfessionalPaymentBill().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToCancelOpdProfessionalPaymentBill', error);
        this.submitting.set(false);
      },
    });
  }

  protected saveOpdDoctorPaymentConfig(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: pharmacyConfigController.saveOpdDoctorPaymentConfig
    // business logic not yet extracted for saveOpdDoctorPaymentConfig — see eir::uir's module docs
    console.warn("saveOpdDoctorPaymentConfig: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected show_opdDoctorPaymentReprintConfigDialog(): void {
    (document.getElementById('dlg_opdDoctorPaymentReprintConfigDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_opdDoctorPaymentReprintConfigDialog(): void {
    (document.getElementById('dlg_opdDoctorPaymentReprintConfigDialog') as HTMLDialogElement | null)?.close();
  }
}
