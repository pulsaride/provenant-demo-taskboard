import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { FacesMessages } from '../messages/faces-messages.service';
import { FinancialTransactionControllerApi } from '../api/financial-transaction-controller.api';

@Component({
  selector: 'app-fund-transfer-receive-bill-print',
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
      <button type="button" (click)="navigateToReceiveFundTransferBillsForMe()" [disabled]="submitting()">Incoming Float Transfers</button>
      <button type="button" (click)="navigateToFinancialTransactionIndex()" [disabled]="submitting()">Cashier Index</button>
      <!-- TODO(widget): output bound to financialTransactionController.currentBill.referenceBill.fromWebUser.webUserPerson.nameWithTitle not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.currentBill.referenceBill.createdAt not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.currentBill.creater.webUserPerson.nameWithTitle not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.currentBill.createdAt not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to financialTransactionController.currentBillPayments not emitted: table_attributes_unsupported (column:class) -->
      <dialog id="dlg_fundTransferReceiveConfigDialog">
        <header>Fund Transfer Receive Bill Printer Configuration</header>
        <div class="row">
          <div class="col-12">
            <div class="card config-section">
              <div class="card-header">
                <h6><i class="fas fa-file-alt"></i> Fund Transfer Receive Bill Paper Settings</h6>
              </div>
              <div class="card-body">
                <!-- TODO(ui_text): panel_group_attribute:id -->
                <div class="mb-3">
                  <label for="fundTransferReceivePosPaper" class="ms-2">POS Paper (with header)</label>
                  <input id="fundTransferReceivePosPaper" type="checkbox" formControlName="fundTransferReceivePosPaper" />
                  <small class="form-text text-muted d-block">POS thermal paper format with institutional header</small>
                </div>
                <div class="mb-3">
                  <label for="fundTransferReceivePosPrintedPaper" class="ms-2">POS Printed Paper (without header)</label>
                  <input id="fundTransferReceivePosPrintedPaper" type="checkbox" formControlName="fundTransferReceivePosPrintedPaper" />
                  <small class="form-text text-muted d-block">POS format for pre-printed paper without header</small>
                </div>
                <div class="mb-3">
                  <label for="fundTransferReceiveFiveFivePaper" class="ms-2">5x5 Paper (with header)</label>
                  <input id="fundTransferReceiveFiveFivePaper" type="checkbox" formControlName="fundTransferReceiveFiveFivePaper" />
                  <small class="form-text text-muted d-block">5x5 inch paper format with institutional header (Default)</small>
                </div>
                <div class="mb-3">
                  <label for="fundTransferReceiveFiveFivePrintedPaper" class="ms-2">5x5 Printed Paper (without header)</label>
                  <input id="fundTransferReceiveFiveFivePrintedPaper" type="checkbox" formControlName="fundTransferReceiveFiveFivePrintedPaper" />
                  <small class="form-text text-muted d-block">5x5 inch format for pre-printed paper without header</small>
                </div>
                <div class="mb-3">
                  <label for="fundTransferReceiveA4Paper" class="ms-2">A4 Paper (with header)</label>
                  <input id="fundTransferReceiveA4Paper" type="checkbox" formControlName="fundTransferReceiveA4Paper" />
                  <small class="form-text text-muted d-block">Standard A4 size paper format with institutional header</small>
                </div>
                <div class="mb-3">
                  <label for="fundTransferReceiveA4PrintedPaper" class="ms-2">A4 Printed Paper (without header)</label>
                  <input id="fundTransferReceiveA4PrintedPaper" type="checkbox" formControlName="fundTransferReceiveA4PrintedPaper" />
                  <small class="form-text text-muted d-block">A4 format for pre-printed paper without header</small>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="row mt-4">
          <div class="col-12">
            <div class="card">
              <div class="card-body">
                <div class="ui-messages ui-widget" aria-live="polite" id="fundTransferReceiveConfigMessages">
                  @for (message of facesMessages.list(); track $index) {
                    <div [class]="'ui-messages-' + message.severity.toLowerCase() + ' ui-corner-all'">
                      <ul><li><span [class]="'ui-messages-' + message.severity.toLowerCase() + '-summary'">{{ message.summary }}</span>@if (message.detail) {<span [class]="'ui-messages-' + message.severity.toLowerCase() + '-detail'">{{ message.detail }}</span>}</li></ul>
                    </div>
                  }
                </div>
                <div class="d-flex justify-content-between align-items-center">
                  <div class="d-flex gap-2">
                    <button type="button" (click)="saveFundTransferReceiveConfig()" [disabled]="submitting()">Apply &amp; Close</button>
                    <!-- TODO(ui_text): command_text_not_carried -->
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <button type="button" (click)="hide_fundTransferReceiveConfigDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:closeOnEscape -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:height -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:maximizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <!-- TODO(p:commandButton class=float-end m-1 ui-button-secondary event=action onclick=PF(&#39;fundTransferReceiveConfigDialog&#39;).show();) bound to offset:794: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=open listener=#&#123;pharmacyConfigController.loadCurrentConfig&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;fundTransferReceiveCheckboxes&#39;,view).clientId&#125;) bound to offset:8621: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;fundTransferReceiveConfigDialog&#39;).hide(); return false;) bound to offset:15693: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;fundTransferReceiveConfigDialog&#39;).hide(); return false;) bound to offset:15693: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class FundTransferReceiveBillPrintComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fundTransferReceivePosPaper: [false],
    fundTransferReceivePosPrintedPaper: [false],
    fundTransferReceiveFiveFivePaper: [false],
    fundTransferReceiveFiveFivePrintedPaper: [false],
    fundTransferReceiveA4Paper: [false],
    fundTransferReceiveA4PrintedPaper: [false],
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly facesMessages: FacesMessages,
    private readonly financialTransactionControllerApi: FinancialTransactionControllerApi,
  ) {}

  protected navigateToReceiveFundTransferBillsForMe(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: financialTransactionController.navigateToReceiveFundTransferBillsForMe
    // business logic not yet extracted for navigateToReceiveFundTransferBillsForMe — see eir::uir's module docs
    console.warn("navigateToReceiveFundTransferBillsForMe: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /fund-transfer-bills-for-me-to-receive; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/cashier/fund_transfer_receive_bill_print.xhtml)
    this.submitting.set(false);
  }

  protected navigateToFinancialTransactionIndex(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.financialTransactionControllerApi.navigateToFinancialTransactionIndex().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/webapp-cashier-index');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToFinancialTransactionIndex', error);
        this.submitting.set(false);
      },
    });
  }

  protected saveFundTransferReceiveConfig(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: pharmacyConfigController.saveFundTransferReceiveConfig
    // business logic not yet extracted for saveFundTransferReceiveConfig — see eir::uir's module docs
    console.warn("saveFundTransferReceiveConfig: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected show_fundTransferReceiveConfigDialog(): void {
    (document.getElementById('dlg_fundTransferReceiveConfigDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_fundTransferReceiveConfigDialog(): void {
    (document.getElementById('dlg_fundTransferReceiveConfigDialog') as HTMLDialogElement | null)?.close();
  }
}
