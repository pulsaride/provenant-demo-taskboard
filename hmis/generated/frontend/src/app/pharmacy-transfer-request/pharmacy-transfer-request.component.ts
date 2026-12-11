import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { FacesMessages } from '../messages/faces-messages.service';
import { ConversationContext } from '../api/conversation';
import { TransferRequestControllerApi } from '../api/transfer-request-controller.api';

@Component({
  selector: 'app-pharmacy-transfer-request',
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
      <label>Select a Department to Request : </label>
      <!-- TODO(widget): p:autoComplete bound to toDepartment not emitted: entity_converter_not_proven:source_shape -->
      <button type="button" (click)="processTransferRequest()" [disabled]="submitting()">Select</button>
      <!-- TODO(widget): ui:repeat bound to transferRequestController.recentToDepartments not emitted: repeat_source_unproven -->
      <button type="button" (click)="changeDepartment()" [disabled]="submitting()">Change Department</button>
      <button type="button" (click)="recreate()" [disabled]="submitting()">Clear &amp; Create A New Transfer Request Bill</button>
      <!-- TODO(widget): call bound to pageAdminController.navigateToPageAdmin not emitted: endpoint_not_available -->
      <button type="button" (click)="saveTranserRequestPreBill()" [disabled]="submitting()">Save</button>
      <button type="button" (click)="finalizeTranserRequestPreBill()" [disabled]="submitting()">Finalize</button>
      <!-- TODO(widget): p:autoComplete bound to currentItemDto not emitted: entity_converter_not_proven:source_shape (converter, maxResults, onkeydown, queryDelay) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="qty" type="text" formControlName="qty" (keyup)="ajax_qty_keyup()" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to qty not reproduced: autocomplete, onfocus, onkeydown, onkeyup -->
      <!-- TODO(widget): p:inputText bound to lineGrossRate not emitted: converter_number_unsupported (child:f:convertNumber) -->
      <!-- TODO(widget): p:inputText bound to lineNetTotal not emitted: converter_number_unsupported (child:f:convertNumber) -->
      <label>&#160;</label>
      <button type="button" (click)="addItem()" [disabled]="submitting()">Add Item</button>
      <!-- TODO(widget): p:dataTable bound to transferRequestController.billItems not emitted: table_attributes_unsupported (column:class, column:rendered, editable) -->
      <!-- TODO(widget): ui:repeat bound to transferRequestController.availableDepartmentTypesForDisplay not emitted: repeat_source_unproven -->
      <!-- TODO(widget): output bound to sessionController.department.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to transferRequestController.loggedDepartmentSupportedTypesForDisplay not emitted: repeat_source_unproven -->
      <!-- TODO(widget): ui:repeat bound to transferRequestController.toDepartmentSupportedTypesForDisplay not emitted: repeat_source_unproven -->
      <label>Request From</label>
      <label>: &#160;</label>
      <span>{{ displayValues.name }}</span>
      <label>Request To</label>
      <label>: &#160;</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="departmentType" formControlName="departmentType" (change)="ajax_departmentType_change()">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        @for (item of availableDepartmentTypesForTransferOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to departmentType not reproduced: class -->
      <span>{{ displayValues.netTotal }}</span>
      <button type="button" (click)="navigateToCreateANewTransferRequest()" [disabled]="submitting()">To Create a New Transfer Request</button>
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
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;transferRequestController.handleToDepartmentChange&#125; process=&#64;this update=btn departmentTypesInfo selDepartmentType) bound to transferRequestController.toDepartment: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;transferRequestController.populateRatesOnItemSelect&#125; update=txtLineCostRate panelRateInput panelValueInput requestTotals focusQty selDepartmentType) bound to transferRequestController.currentItemDto: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;transferRequestController.onCurrentLineGrossRateChange&#125; update=panelValueInput requestTotals) bound to transferRequestController.currentBillItem.billItemFinanceDetails.lineGrossRate: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-success w-100 event=action process=&#64;form update=itemAutoComplete txtQty panelRateInput panelValueInput itemList requestTotals focusItem) bound to transferRequestController.addItem: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-icon-only mx-3 event=action process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;tab&#39;,view).clientId&#125;) bound to transferRequestController.displayItemDetails: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event=blur listener=#&#123;transferRequestController.onEdit(bi)&#125; update=itemList requestTotals) bound to qty: ajax_listener_unresolved -->
      <!-- TODO(p:ajax event=blur listener=#&#123;transferRequestController.onLineGrossRateChange(bi)&#125; update=itemList requestTotals) bound to bi.billItemFinanceDetails.lineGrossRate: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary mx-1 event=action onclick=PF(&#39;transferRequestConfigDialog&#39;).show();) bound to offset:29670: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=open listener=#&#123;pharmacyConfigController.loadCurrentConfig&#125; update=transferRequestConfigForm) bound to offset:32234: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;transferRequestConfigDialog&#39;).hide(); return false;) bound to offset:35938: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;transferRequestConfigDialog&#39;).hide(); return false;) bound to offset:35938: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class PharmacyTransferRequestComponent {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<DepartmentType>); not extracted yet
  protected readonly availableDepartmentTypesForTransferOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string; netTotal: number } = { name: '', netTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    qty: [0],
    departmentType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    transferRequestA4: [false],
    transferRequestCustom1: [false],
    transferRequestCustom2: [false],
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly facesMessages: FacesMessages,
    protected readonly conversation: ConversationContext,
    private readonly transferRequestControllerApi: TransferRequestControllerApi,
  ) {}
  // TODO(nav): outcome "/admin/page_configuration_view?faces-redirect=true" -> /page-configuration-view; action method navigateToPageAdmin(literal): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/pharmacy/pharmacy_transfer_request.xhtml)
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method selectFromRecentDepartment(path): argument binding unproven, no call emitted (source: src/main/webapp/pharmacy/pharmacy_transfer_request.xhtml)

  protected processTransferRequest(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: transferRequestController.processTransferRequest
    // business logic not yet extracted for processTransferRequest — see eir::uir's module docs
    console.warn("processTransferRequest: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/pharmacy/pharmacy_transfer_request.xhtml)
    this.submitting.set(false);
  }

  protected changeDepartment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: transferRequestController.changeDepartment
    // business logic not yet extracted for changeDepartment — see eir::uir's module docs
    console.warn("changeDepartment: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected recreate(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: transferRequestController.recreate
    // business logic not yet extracted for recreate — see eir::uir's module docs
    console.warn("recreate: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected saveTranserRequestPreBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: transferRequestController.saveTranserRequestPreBill
    // business logic not yet extracted for saveTranserRequestPreBill — see eir::uir's module docs
    console.warn("saveTranserRequestPreBill: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected finalizeTranserRequestPreBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: transferRequestController.finalizeTranserRequestPreBill
    // business logic not yet extracted for finalizeTranserRequestPreBill — see eir::uir's module docs
    console.warn("finalizeTranserRequestPreBill: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addItem(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: transferRequestController.addItem
    // business logic not yet extracted for addItem — see eir::uir's module docs
    console.warn("addItem: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToCreateANewTransferRequest(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.transferRequestControllerApi.navigateToCreateANewTransferRequest().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/pharmacy-transfer-request');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToCreateANewTransferRequest', error);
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

  protected ajax_qty_keyup(): void {
    if (this.form.controls['qty'].invalid) {
      this.form.controls['qty'].markAsTouched();
      return;
    }
    this.transferRequestControllerApi.onCurrentQtyChange().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_panelValueInput();
        this.reload_requestTotals();
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('onCurrentQtyChange', error);
      },
    });
  }

  protected ajax_departmentType_change(): void {
    if (this.form.controls['departmentType'].invalid) {
      this.form.controls['departmentType'].markAsTouched();
      return;
    }
    this.transferRequestControllerApi.changeDepartmentType().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_departmentTypesInfo();
        this.reload_requestTotals();
        this.reload_itemAutoComplete();
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('changeDepartmentType', error);
      },
    });
  }

  private reload_departmentTypesInfo(): void {
  }

  private reload_itemAutoComplete(): void {
  }

  private reload_panelValueInput(): void {
  }

  private reload_requestTotals(): void {
  }

  protected show_transferRequestConfigDialog(): void {
    (document.getElementById('dlg_transferRequestConfigDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_transferRequestConfigDialog(): void {
    (document.getElementById('dlg_transferRequestConfigDialog') as HTMLDialogElement | null)?.close();
  }
}
