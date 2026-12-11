import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { FacesMessages } from '../messages/faces-messages.service';
import { SearchControllerApi } from '../api/search-controller.api';
import { TransferRequestControllerApi } from '../api/transfer-request-controller.api';

@Component({
  selector: 'app-pharmacy-transfer-request-approval',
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
      <div class="ui-messages ui-widget" aria-live="polite" id="messages">
        @for (message of facesMessages.list(); track $index) {
          <div [class]="'ui-messages-' + message.severity.toLowerCase() + ' ui-corner-all'">
            <ul><li><span [class]="'ui-messages-' + message.severity.toLowerCase() + '-summary'">{{ message.summary }}</span>@if (message.detail) {<span [class]="'ui-messages-' + message.severity.toLowerCase() + '-detail'">{{ message.detail }}</span>}</li></ul>
          </div>
        }
      </div>
      <!-- TODO(widget): call bound to pageAdminController.navigateToPageAdmin not emitted: endpoint_not_available -->
      <button type="button" (click)="approveTransferRequestBill()" [disabled]="submitting()">Approve</button>
      <!-- TODO(widget): p:dataTable bound to transferRequestController.billItems not emitted: table_attributes_unsupported (column:class, editable) -->
      <label>Request From</label>
      <label>: &#160;</label>
      <span>{{ displayValues.name }}</span>
      <label>Request To</label>
      <label>: &#160;</label>
      <span>{{ displayValues.name }}</span>
      <label>Approximate Transfer Value</label>
      <label>: &#160;</label>
      <span>{{ displayValues.netTotal }}</span>
      <button type="button" (click)="navigateToApproveRequests()" [disabled]="submitting()">Back</button>
      <dialog id="dlg_transferRequestRejectDialog">
        <header>Reject Transfer Request</header>
        <p> Rejecting closes this request. It will not be sent on to the supplying department, and it cannot be approved afterwards. </p>
        <!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown -->
        <label>Reason for rejection</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <textarea id="rejectionReason" formControlName="rejectionReason" class="w-100 mt-1" maxlength="255" placeholder="Why is this request being rejected?" rows="3"></textarea>
        <!-- TODO(widget-attributes): attributes bound to rejectionReason not reproduced: autoResize, counter, counterTemplate -->
        <div class="d-flex justify-content-end mt-3">
          <button type="button" (click)="rejectTransferRequestBill()" [disabled]="submitting()">Reject Request</button>
          <!-- TODO(ui_text): command_text_not_carried -->
        </div>
        <button type="button" (click)="hide_transferRequestRejectDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:closeOnEscape -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <dialog id="dlg_transferRequestConfigDialog">
        <header>Transfer Request Receipt Printer Configuration</header>
        <div class="row">
          <div class="col-12">
            <div class="card config-section">
              <div class="card-header">
                <h6><i class="fas fa-file-alt"></i> Transfer Request Receipt Paper Settings</h6>
              </div>
              <div class="card-body">
                <div class="mb-3">
                  <label for="transferRequestA4" class="ms-2">A4 Receipt Format</label>
                  <input id="transferRequestA4" type="checkbox" formControlName="transferRequestA4" />
                  <small class="form-text text-muted d-block">Standard A4 size paper format for transfer request receipts</small>
                </div>
                <div class="mb-3">
                  <label for="transferRequestCustom1" class="ms-2">Custom Format 1</label>
                  <input id="transferRequestCustom1" type="checkbox" formControlName="transferRequestCustom1" />
                  <small class="form-text text-muted d-block">Custom transfer request receipt template design 1</small>
                </div>
                <div class="mb-3">
                  <label for="transferRequestCustom2" class="ms-2">Custom Format 2</label>
                  <input id="transferRequestCustom2" type="checkbox" formControlName="transferRequestCustom2" />
                  <small class="form-text text-muted d-block">Custom transfer request receipt template design 2</small>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="row mt-4">
          <div class="col-12">
            <div class="card">
              <div class="card-body">
                <div class="ui-messages ui-widget" aria-live="polite" id="transferRequestConfigMessages">
                  @for (message of facesMessages.list(); track $index) {
                    <div [class]="'ui-messages-' + message.severity.toLowerCase() + ' ui-corner-all'">
                      <ul><li><span [class]="'ui-messages-' + message.severity.toLowerCase() + '-summary'">{{ message.summary }}</span>@if (message.detail) {<span [class]="'ui-messages-' + message.severity.toLowerCase() + '-detail'">{{ message.detail }}</span>}</li></ul>
                    </div>
                  }
                </div>
                <div class="d-flex justify-content-between align-items-center">
                  <div class="d-flex gap-2">
                    <button type="button" (click)="saveConfig()" [disabled]="submitting()">Apply &amp; Close</button>
                    <!-- TODO(ui_text): command_text_not_carried -->
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <button type="button" (click)="hide_transferRequestConfigDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:closeOnEscape -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:height -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:maximizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;transferRequestRejectDialog&#39;).show();) bound to offset:2874: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-icon-only mx-3 event=action process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;tab&#39;,view).clientId&#125;) bound to transferRequestController.displayItemDetails: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-secondary mx-1 event=action onclick=PF(&#39;transferRequestConfigDialog&#39;).show();) bound to offset:11888: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;transferRequestRejectDialog&#39;).hide();) bound to offset:15871: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=open listener=#&#123;pharmacyConfigController.loadCurrentConfig&#125; update=transferRequestConfigForm) bound to offset:16213: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;transferRequestConfigDialog&#39;).hide(); return false;) bound to offset:20141: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;transferRequestConfigDialog&#39;).hide(); return false;) bound to offset:20141: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class PharmacyTransferRequestApprovalComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string; netTotal: number } = { name: '', netTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    rejectionReason: [''],
    transferRequestA4: [false],
    transferRequestCustom1: [false],
    transferRequestCustom2: [false],
  });


  protected transferRequestController: { rejectionReason: string | null } = { rejectionReason: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly facesMessages: FacesMessages,
    private readonly searchControllerApi: SearchControllerApi,
    private readonly transferRequestControllerApi: TransferRequestControllerApi,
  ) {}
  // TODO(nav): outcome "/admin/page_configuration_view?faces-redirect=true" -> /page-configuration-view; action method navigateToPageAdmin(literal): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/pharmacy/pharmacy_transfer_request_approval.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.transferRequestControllerApi.getRejectionReason().subscribe({
      next: (value) => { this.transferRequestController.rejectionReason = value; if (value != null) { this.form.patchValue({ rejectionReason: value }); } },
      error: (error: unknown) => { console.error('transferRequestController.rejectionReason', error); },
    });
  }

  protected approveTransferRequestBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body: string = this.form.getRawValue().rejectionReason;
    this.transferRequestControllerApi.approveTransferRequestBill(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('approveTransferRequestBill', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToApproveRequests(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToApproveRequests().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/pharmacy-transfer-request-list-to-approve');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToApproveRequests', error);
        this.submitting.set(false);
      },
    });
  }

  protected rejectTransferRequestBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/pharmacy/pharmacy_transfer_request_approval.xhtml)
    const body: string = this.form.getRawValue().rejectionReason;
    this.transferRequestControllerApi.rejectTransferRequestBill(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('rejectTransferRequestBill', error);
        this.submitting.set(false);
      },
    });
  }

  protected saveConfig(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: pharmacyConfigController.saveConfig
    // business logic not yet extracted for saveConfig — see eir::uir's module docs
    console.warn("saveConfig: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected show_transferRequestRejectDialog(): void {
    (document.getElementById('dlg_transferRequestRejectDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_transferRequestRejectDialog(): void {
    (document.getElementById('dlg_transferRequestRejectDialog') as HTMLDialogElement | null)?.close();
  }

  protected show_transferRequestConfigDialog(): void {
    (document.getElementById('dlg_transferRequestConfigDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_transferRequestConfigDialog(): void {
    (document.getElementById('dlg_transferRequestConfigDialog') as HTMLDialogElement | null)?.close();
  }
}
