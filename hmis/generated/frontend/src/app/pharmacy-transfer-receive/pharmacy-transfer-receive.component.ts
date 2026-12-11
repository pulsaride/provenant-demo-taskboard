import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { FacesMessages } from '../messages/faces-messages.service';

@Component({
  selector: 'app-pharmacy-transfer-receive',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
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
      <button type="button" (click)="settle()" [disabled]="submitting()">Receive</button>
      <!-- TODO(widget): p:dataTable bound to transferReceiveController.receivedBill.billItems not emitted: table_attributes_unsupported (column:rendered, editable, sortBy) -->
      <label>Issued From</label>
      <span>{{ displayValues.name }}</span>
      <label>Issued To</label>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.absoluteNetTotal }}</span>
      <span>{{ displayValues.displayReceivedNetTotal }}</span>
      <label>Staff</label>
      <span>{{ displayValues.nameWithTitle }}</span>
      <label>Comments</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="comments" formControlName="comments" class="w-100" rows="3"></textarea>
      <!-- TODO(widget-attributes): attributes bound to comments not reproduced: validation_message:requiredMessage -->
      <dialog id="dlg_batchDetailsDialog">
        <header>Batch Details</header>
      <!-- TODO(widget): output bound to transferReceiveController.selectedBillItem.item.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to transferReceiveController.selectedBillItem.pharmaceuticalBillItem.itemBatch.batchNo not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to transferReceiveController.selectedBillItem.pharmaceuticalBillItem.itemBatch.dateOfExpire not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to transferReceiveController.selectedBillItem.pharmaceuticalBillItem.itemBatch.purcahseRate not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to transferReceiveController.selectedBillItem.pharmaceuticalBillItem.itemBatch.retailsaleRate not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to transferReceiveController.selectedBillItem.pharmaceuticalBillItem.itemBatch.costRate not emitted: endpoint_not_available -->
        <button type="button" (click)="hide_batchDetailsDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:appendTo -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:fitViewport -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:position -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <button type="button" (click)="makeNull()" [disabled]="submitting()">Issued List</button>
      <dialog id="dlg_transferReceiveConfigDialog">
        <header>Transfer Receive Receipt Printer Configuration</header>
        <div class="row">
          <div class="col-12">
            <div class="card config-section">
              <div class="card-header">
                <h6><i class="fas fa-file-alt"></i> Transfer Receive Receipt Paper Settings</h6>
              </div>
              <div class="card-body">
                <div class="mb-3">
                  <label for="transferReceiveA4" class="ms-2">A4 Receipt Format</label>
                  <input id="transferReceiveA4" type="checkbox" formControlName="transferReceiveA4" />
                  <small class="form-text text-muted d-block">Standard A4 size paper format for transfer receive receipts</small>
                </div>
                <div class="mb-3">
                  <label for="transferReceiveTemplate" class="ms-2">Template Bill Format</label>
                  <input id="transferReceiveTemplate" type="checkbox" formControlName="transferReceiveTemplate" />
                  <small class="form-text text-muted d-block">Template-based receipt format for transfer receive bills</small>
                </div>
                <div class="mb-3">
                  <label for="transferReceiveCustom1" class="ms-2">Letter Paper Format Custom 1</label>
                  <input id="transferReceiveCustom1" type="checkbox" formControlName="transferReceiveCustom1" />
                  <small class="form-text text-muted d-block">Custom letter size receipt format for transfer receive bills</small>
                </div>
                <div class="mb-3">
                  <label for="transferReceiveA4Detailed" class="ms-2">A4 Detailed Receipt</label>
                  <input id="transferReceiveA4Detailed" type="checkbox" formControlName="transferReceiveA4Detailed" />
                  <small class="form-text text-muted d-block">Detailed A4 format with comprehensive transfer information</small>
                </div>
                <div class="mb-3">
                  <label for="transferReceiveA4Custom1" class="ms-2">A4 Custom Format 1</label>
                  <input id="transferReceiveA4Custom1" type="checkbox" formControlName="transferReceiveA4Custom1" />
                  <small class="form-text text-muted d-block">Custom A4 transfer receive receipt template design 1</small>
                </div>
                <div class="mb-3">
                  <label for="transferReceiveA4Custom2" class="ms-2">A4 Custom Format 2</label>
                  <input id="transferReceiveA4Custom2" type="checkbox" formControlName="transferReceiveA4Custom2" />
                  <small class="form-text text-muted d-block">Custom A4 transfer receive receipt template design 2</small>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="row mt-4">
          <div class="col-12">
            <div class="card">
              <div class="card-body">
                <div class="ui-messages ui-widget" aria-live="polite" id="transferReceiveConfigMessages">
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
        <button type="button" (click)="hide_transferReceiveConfigDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:closeOnEscape -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:height -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:maximizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <button type="button" routerLink="/pharmacy-transfer-issued-list">pharmacy-transfer-issued-list</button>
      <!-- TODO(p:commandButton ariaLabel=View Item Details class=ui-button-icon-only mx-3 event=action process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;tab&#39;,view).clientId&#125;) bound to transferReceiveController.displayItemDetails: ajax_attribute_unsupported:ariaLabel -->
      <!-- TODO(p:commandButton ariaLabel=View Batch Details class=ui-button-info ui-button-icon-only mx-1 event=action oncomplete=PF(&#39;batchDetailsDialog&#39;).show(); process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;batchDetailsForm&#39;,view).clientId&#125;) bound to offset:4756: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;transferReceiveController.onQuantityChangeForTransferReceive(ph)&#125; process=&#64;this update=value :#&#123;p:resolveFirstComponentWithId(&#39;txtReceivingNetTotal&#39;,view).clientId&#125;) bound to ph.billItemFinanceDetails.quantity: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary mx-1 event=action onclick=PF(&#39;transferReceiveConfigDialog&#39;).show();) bound to offset:15789: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=open listener=#&#123;pharmacyConfigController.loadCurrentConfig&#125; update=transferReceiveConfigForm) bound to offset:19069: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;transferReceiveConfigDialog&#39;).hide(); return false;) bound to offset:24906: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;transferReceiveConfigDialog&#39;).hide(); return false;) bound to offset:24906: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class PharmacyTransferReceiveComponent {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string; absoluteNetTotal: number; displayReceivedNetTotal: number; nameWithTitle: string } = { name: '', absoluteNetTotal: 0, displayReceivedNetTotal: 0, nameWithTitle: '' };
  protected readonly form = this.fb.nonNullable.group({
    comments: ['', [Validators.required]],
    transferReceiveA4: [false],
    transferReceiveTemplate: [false],
    transferReceiveCustom1: [false],
    transferReceiveA4Detailed: [false],
    transferReceiveA4Custom1: [false],
    transferReceiveA4Custom2: [false],
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/pharmacy/pharmacy_transfer_receive.xhtml@16232)
  // TODO(nav): outcome "/admin/page_configuration_view?faces-redirect=true" -> /page-configuration-view; action method navigateToPageAdmin(literal): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/pharmacy/pharmacy_transfer_receive.xhtml)

  protected settle(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: transferReceiveController.settle
    // business logic not yet extracted for settle — see eir::uir's module docs
    console.warn("settle: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected makeNull(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: transferReceiveController.makeNull
    // business logic not yet extracted for makeNull — see eir::uir's module docs
    console.warn("makeNull: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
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

  protected show_batchDetailsDialog(): void {
    (document.getElementById('dlg_batchDetailsDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_batchDetailsDialog(): void {
    (document.getElementById('dlg_batchDetailsDialog') as HTMLDialogElement | null)?.close();
  }

  protected show_transferReceiveConfigDialog(): void {
    (document.getElementById('dlg_transferReceiveConfigDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_transferReceiveConfigDialog(): void {
    (document.getElementById('dlg_transferReceiveConfigDialog') as HTMLDialogElement | null)?.close();
  }
}
