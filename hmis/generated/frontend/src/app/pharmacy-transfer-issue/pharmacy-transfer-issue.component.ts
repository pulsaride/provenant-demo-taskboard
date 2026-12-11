import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { FacesMessages } from '../messages/faces-messages.service';
import { SearchControllerApi } from '../api/search-controller.api';
import { TransferIssueForRequestsControllerApi } from '../api/transfer-issue-for-requests-controller.api';
import { TransferIssueForRequestsControllerRequestedBillView } from '../api/models';

@Component({
  selector: 'app-pharmacy-transfer-issue',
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
      <!-- TODO(widget): p:dataTable bound to transferIssueForRequestsController.billItems not emitted: table_attributes_unsupported (ajax, column:class, column:rendered, editable, sortBy) -->
      <button type="button" (click)="settle()" [disabled]="submitting()">Issue</button>
      <button type="button" (click)="saveDraftIssue()" [disabled]="submitting()">Save Draft</button>
      <button type="button" (click)="finalizeDraftIssue()" [disabled]="submitting()">Finalize</button>
      <button type="button" (click)="approveDraftIssue()" [disabled]="submitting()">Approve</button>
      <button type="button" (click)="cancelPendingIssue()" [disabled]="submitting()">Cancel Draft</button>
      <label>Items will be issued from &#160;</label>
      <span>{{ displayValues.name }}</span>
      <label>Items will be issued to</label>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.label }}</span>
      <span>{{ displayValues.netTotal }}</span>
      <label>Select Staff Name</label>
      <!-- TODO(widget): p:autoComplete bound to toStaff not emitted: entity_converter_not_proven:source_shape (maxResults, queryDelay) -->
      <label>Comment</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="comments" formControlName="comments" class="w-100" rows="3"></textarea>
      <!-- TODO(widget-attributes): attributes bound to comments not reproduced: validation_message:requiredMessage -->
      <dialog id="dlg_substituteDialog">
        <header>Select a Substitute Stock</header>
      <!-- TODO(widget): output bound to transferIssueForRequestsController.itemForSubstitution.referanceBillItem.item.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to transferIssueForRequestsController.substituteStocks not emitted: table_attributes_unsupported (ajax, column:rendered, column:width) -->
        <button type="button" (click)="hide_substituteDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:appendTo -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:fitViewport -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:height -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:position -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <dialog id="dlg_batchDetailsDialog">
        <header>Batch Details</header>
      <!-- TODO(widget): output bound to transferIssueForRequestsController.selectedBillItem.item.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to transferIssueForRequestsController.selectedBillItem.pharmaceuticalBillItem.itemBatch.batchNo not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to transferIssueForRequestsController.selectedBillItem.pharmaceuticalBillItem.itemBatch.dateOfExpire not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to transferIssueForRequestsController.selectedBillItem.pharmaceuticalBillItem.itemBatch.purcahseRate not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to transferIssueForRequestsController.selectedBillItem.pharmaceuticalBillItem.itemBatch.retailsaleRate not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to transferIssueForRequestsController.selectedBillItem.pharmaceuticalBillItem.itemBatch.costRate not emitted: endpoint_not_available -->
        <button type="button" (click)="hide_batchDetailsDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:appendTo -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:fitViewport -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:position -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <button type="button" (click)="navigateToRequestListAndRefresh()" [disabled]="submitting()">Requested List</button>
      <button type="button" (click)="makeNull()" [disabled]="submitting()">Requested List</button>
      <dialog id="dlg_transferIssueConfigDialog">
        <header>Transfer Issue Receipt Printer Configuration</header>
        <div class="row">
          <div class="col-12">
            <div class="card config-section">
              <div class="card-header">
                <h6><i class="fas fa-file-alt"></i> Transfer Issue Receipt Paper Settings</h6>
              </div>
              <div class="card-body">
                <!-- TODO(ui_text): panel_group_attribute:id -->
                <div class="mb-3">
                  <label for="transferIssueA4Paper" class="ms-2">A4 Paper Format</label>
                  <input id="transferIssueA4Paper" type="checkbox" formControlName="transferIssueA4Paper" />
                  <small class="form-text text-muted d-block">Standard A4 size paper format (transferIssue component)</small>
                </div>
                <div class="mb-3">
                  <label for="transferIssueA4PaperDetailed" class="ms-2">A4 Paper Format (Detailed)</label>
                  <input id="transferIssueA4PaperDetailed" type="checkbox" formControlName="transferIssueA4PaperDetailed" />
                  <small class="form-text text-muted d-block">A4 format with detailed item information (transferIssue_detailed component)</small>
                </div>
                <div class="mb-3">
                  <label for="transferIssueCustom1" class="ms-2">Letter Paper Format Custom 1</label>
                  <input id="transferIssueCustom1" type="checkbox" formControlName="transferIssueCustom1" />
                  <small class="form-text text-muted d-block">Custom Letter size paper format (transferIssue_custom_1_letter component)</small>
                </div>
                <div class="mb-3">
                  <label for="transferIssuePosPaper" class="ms-2">POS Paper Format</label>
                  <input id="transferIssuePosPaper" type="checkbox" formControlName="transferIssuePosPaper" />
                  <small class="form-text text-muted d-block">Point of Sale receipt format (Pharmacy_department_Issue_pos_bill component)</small>
                </div>
                <div class="mb-3">
                  <label for="transferIssuePosHeaderPaper" class="ms-2">POS Paper with Header</label>
                  <input id="transferIssuePosHeaderPaper" type="checkbox" formControlName="transferIssuePosHeaderPaper" />
                  <small class="form-text text-muted d-block">POS format with institutional header (saleBill_Header_Transfer component)</small>
                </div>
                <div class="mb-3">
                  <label for="transferIssueTemplate" class="ms-2">Template Format</label>
                  <input id="transferIssueTemplate" type="checkbox" formControlName="transferIssueTemplate" />
                  <small class="form-text text-muted d-block">Custom template receipt format (pharmacy_transfer_issue_receipt component)</small>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="row mt-4">
          <div class="col-12">
            <div class="card">
              <div class="card-body">
                <div class="ui-messages ui-widget" aria-live="polite" id="transferIssueConfigMessages">
                  @for (message of facesMessages.list(); track $index) {
                    <div [class]="'ui-messages-' + message.severity.toLowerCase() + ' ui-corner-all'">
                      <ul><li><span [class]="'ui-messages-' + message.severity.toLowerCase() + '-summary'">{{ message.summary }}</span>@if (message.detail) {<span [class]="'ui-messages-' + message.severity.toLowerCase() + '-detail'">{{ message.detail }}</span>}</li></ul>
                    </div>
                  }
                </div>
                <div class="d-flex justify-content-between align-items-center">
                  <div class="d-flex gap-2">
                    <button type="button" (click)="saveTransferIssueConfig()" [disabled]="submitting()">Apply &amp; Close</button>
                    <!-- TODO(ui_text): command_text_not_carried -->
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <button type="button" (click)="hide_transferIssueConfigDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:closeOnEscape -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:height -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:maximizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <!-- TODO(p:ajax event=rowEdit listener=#&#123;transferIssueForRequestsController.onEditDepartmentTransfer(bItm)&#125;) bound to transferIssueForRequestsController.billItems: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowEditCancel listener=#&#123;transferIssueForRequestsController.onEditDepartmentTransfer(bItm)&#125;) bound to transferIssueForRequestsController.billItems: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-warning ui-button-icon-only mx-1 event=action oncomplete=PF(&#39;substituteDialog&#39;).show(); process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;substituteDlg&#39;,view).clientId&#125;) bound to transferIssueForRequestsController.prepareSubstitute: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-secondary ui-button-icon-only mx-1 event=action process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;tab&#39;,view).clientId&#125;) bound to transferIssueForRequestsController.displayItemDetails: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-info ui-button-icon-only mx-1 event=action oncomplete=PF(&#39;batchDetailsDialog&#39;).show(); process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;batchDetailsForm&#39;,view).clientId&#125;) bound to offset:4306: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;transferIssueForRequestsController.onQuantityChangeForTransferIssue(bItm)&#125; process=&#64;this update=netValue :#&#123;p:resolveFirstComponentWithId(&#39;billDetails&#39;, view).clientId&#125;) bound to bItm.billItemFinanceDetails.quantity: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;transferIssueForRequestsController.onLineGrossRateChangeForTransferIssue(bItm)&#125; process=&#64;this update=netValue :#&#123;p:resolveFirstComponentWithId(&#39;billDetails&#39;, view).clientId&#125;) bound to bItm.billItemFinanceDetails.lineGrossRate: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowSelect update=:#&#123;p:resolveFirstComponentWithId(&#39;btnReplace&#39;,view).clientId&#125;) bound to transferIssueForRequestsController.substituteStocks: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;substituteDialog&#39;).hide(); process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;itemList&#39;,view).clientId&#125;) bound to transferIssueForRequestsController.replaceSelectedSubstitute: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;itemList&#39; -->
      <!-- TODO(p:commandButton class=ui-button-secondary mx-1 event=action onclick=PF(&#39;transferIssueConfigDialog&#39;).show();) bound to offset:29315: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=open listener=#&#123;pharmacyConfigController.loadCurrentConfig&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;transferIssueCheckboxes&#39;,view).clientId&#125;) bound to offset:32074: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;transferIssueConfigDialog&#39;).hide(); return false;) bound to offset:38376: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;transferIssueConfigDialog&#39;).hide(); return false;) bound to offset:38376: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class PharmacyTransferIssueComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string; label: string; netTotal: number } = { name: '', label: '', netTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    comments: ['', [Validators.required]],
    transferIssueA4Paper: [false],
    transferIssueA4PaperDetailed: [false],
    transferIssueCustom1: [false],
    transferIssuePosPaper: [false],
    transferIssuePosHeaderPaper: [false],
    transferIssueTemplate: [false],
  });


  protected transferIssueForRequestsController: { requestedBill: TransferIssueForRequestsControllerRequestedBillView | null } = { requestedBill: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly facesMessages: FacesMessages,
    private readonly searchControllerApi: SearchControllerApi,
    private readonly transferIssueForRequestsControllerApi: TransferIssueForRequestsControllerApi,
  ) {}
  // TODO(nav): outcome "/admin/page_configuration_view?faces-redirect=true" -> /page-configuration-view; action method navigateToPageAdmin(literal): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/pharmacy/pharmacy_transfer_issue.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.transferIssueForRequestsControllerApi.getRequestedBill().subscribe({
      next: (value) => { this.transferIssueForRequestsController.requestedBill = value;  },
      error: (error: unknown) => { console.error('transferIssueForRequestsController.requestedBill', error); },
    });
  }

  protected settle(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: transferIssueForRequestsController.settle
    // business logic not yet extracted for settle — see eir::uir's module docs
    console.warn("settle: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected saveDraftIssue(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: transferIssueForRequestsController.saveDraftIssue
    // business logic not yet extracted for saveDraftIssue — see eir::uir's module docs
    console.warn("saveDraftIssue: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected finalizeDraftIssue(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: transferIssueForRequestsController.finalizeDraftIssue
    // business logic not yet extracted for finalizeDraftIssue — see eir::uir's module docs
    console.warn("finalizeDraftIssue: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected approveDraftIssue(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: transferIssueForRequestsController.approveDraftIssue
    // business logic not yet extracted for approveDraftIssue — see eir::uir's module docs
    console.warn("approveDraftIssue: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected cancelPendingIssue(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: transferIssueForRequestsController.cancelPendingIssue
    // business logic not yet extracted for cancelPendingIssue — see eir::uir's module docs
    console.warn("cancelPendingIssue: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToRequestListAndRefresh(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToRequestListAndRefresh().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/pharmacy-transfer-request-list');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToRequestListAndRefresh', error);
        this.submitting.set(false);
      },
    });
  }

  protected makeNull(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: transferIssueForRequestsController.makeNull
    // business logic not yet extracted for makeNull — see eir::uir's module docs
    console.warn("makeNull: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected saveTransferIssueConfig(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: pharmacyConfigController.saveTransferIssueConfig
    // business logic not yet extracted for saveTransferIssueConfig — see eir::uir's module docs
    console.warn("saveTransferIssueConfig: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected show_substituteDialog(): void {
    (document.getElementById('dlg_substituteDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_substituteDialog(): void {
    (document.getElementById('dlg_substituteDialog') as HTMLDialogElement | null)?.close();
  }

  protected show_batchDetailsDialog(): void {
    (document.getElementById('dlg_batchDetailsDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_batchDetailsDialog(): void {
    (document.getElementById('dlg_batchDetailsDialog') as HTMLDialogElement | null)?.close();
  }

  protected show_transferIssueConfigDialog(): void {
    (document.getElementById('dlg_transferIssueConfigDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_transferIssueConfigDialog(): void {
    (document.getElementById('dlg_transferIssueConfigDialog') as HTMLDialogElement | null)?.close();
  }
}
