import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { FacesMessages } from '../messages/faces-messages.service';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { EnumControllerApi } from '../api/enum-controller.api';
import { GrnCostingNativeSqlControllerApi } from '../api/grn-costing-native-sql-controller.api';
import { SearchControllerApi } from '../api/search-controller.api';

@Component({
  selector: 'app-pharmacy-grn-costing-native',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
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
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g59') && gates.gate('g1')) {
        <app-ezcomp-login></app-ezcomp-login>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g61')) {
        <app-menu></app-menu>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g60')) {
        <app-admin-change-password></app-admin-change-password>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1521')) {
        <app-my-authenticator></app-my-authenticator>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1518')) {
        <app-select-department></app-select-department>
      }
      @if (gates.gate('g66') && gates.gate('g1515')) {
        <app-first-login></app-first-login>
      }
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:content -->
      <button type="button" (click)="makeListNull()" [disabled]="submitting()">To PO List</button>
      <button type="button" (click)="makeListNull()" [disabled]="submitting()">To Finalize GRNs</button>
      <button type="button" (click)="makeListNull()" [disabled]="submitting()">To Approve GRNs</button>
      <!-- TODO(widget): call bound to pageAdminController.navigateToPageAdmin not emitted: endpoint_not_available -->
      <button type="button" (click)="navigateToLegacyView()" [disabled]="submitting()">Legacy View</button>
      <!-- TODO(widget): p:dataTable bound to grnCostingNativeSqlController.billItems not emitted: table_attributes_unsupported (column:rendered, column:selectionBox, editable, selection, selectionMode) -->
      <!-- TODO(widget): p:autoComplete bound to freeItemToAdd not emitted: widget_attributes_unsupported (maxResults, queryDelay) -->
      <label class="w-100 m-1">&#160;</label>
      <button type="button" (click)="addFreeItemNotInPo()" [disabled]="submitting()">Add Free Item</button>
      <label class="w-100 m-1">Select Expense</label>
      <!-- TODO(widget): p:autoComplete bound to item not emitted: widget_attributes_unsupported (queryDelay) -->
      <label class="w-100 m-1">Value</label>
      <!-- TODO(widget): p:inputText bound to rate not emitted: converter_number_unsupported (child:f:convertNumber) -->
      <label class="w-100 m-1">Description</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="descreption" type="text" formControlName="descreption" class="w-100 m-1" />
      <!-- TODO(widget-attributes): attributes bound to descreption not reproduced: maxlength -->
      <label class="w-100 m-1">Considered for Costing</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="consideredForCosting" type="checkbox" formControlName="consideredForCosting" />
      <label class="w-100 m-1">&#160;</label>
      <button type="button" (click)="addExpense()" [disabled]="submitting()">Add</button>
      <!-- TODO(widget): p:dataTable bound to grnCostingNativeSqlController.currentGrnBillPre.billExpenses not emitted: endpoint_not_available -->
      <button type="button" (click)="requestWithSaveApprove()" [disabled]="submitting()">Save</button>
      <button type="button" (click)="finalizeGrnWithSaveApprove()" [disabled]="submitting()">Finalize</button>
      <button type="button" (click)="approveGrnWithSaveApprove()" [disabled]="submitting()">Approve</button>
      <label>Supplier</label>
      <!-- TODO(widget): p:autoComplete bound to fromInstitution not emitted: entity_converter_not_proven:converter_attribute (converter) -->
      <label>GRN Institution</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="referenceInstitution" type="text" formControlName="referenceInstitution" />
      <!-- TODO(widget-attributes): attributes bound to referenceInstitution not reproduced: class, inputStyleClass -->
      <label>Payment Method</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentMethod" formControlName="paymentMethod">
        <option [ngValue]="null">SelectPayment method</option>
        @for (item of paymentMethodsForPoOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="creditDuration" type="text" formControlName="creditDuration" class="ms-1" />
      <label class="ms-2">Days</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="consignment" type="checkbox" formControlName="consignment" />
      <label for="consignment">Consignment</label>
      <label>Comment</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="comments" type="text" formControlName="comments" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to comments not reproduced: autocomplete, onfocus -->
      <label>Invoice No </label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="invoiceNumber" type="text" formControlName="invoiceNumber" (keyup)="ajax_invoiceNumber_keyup()" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to invoiceNumber not reproduced: autocomplete -->
      <label>Invoice Date</label>
      <!-- TODO(widget): p:calendar bound to invoiceDate not emitted: widget_type_unproven (inputStyleClass) -->
      <label>Invoice Total</label>
      <!-- TODO(widget): p:inputText bound to insTotal not emitted: converter_number_unsupported (child:f:convertNumber) -->
      <label>Difference</label>
      <!-- TODO(widget): p:inputText bound to difference not emitted: converter_number_unsupported (child:f:convertNumber) -->
      <span>{{ displayValues.total }}</span>
      <!-- TODO(widget): p:inputText bound to tax not emitted: converter_number_unsupported (child:f:convertNumber) -->
      <!-- TODO(widget): p:inputText bound to discount not emitted: converter_number_unsupported (child:f:convertNumber) -->
      <span>{{ displayValues.expensesTotalConsideredForCosting }}</span>
      <span>{{ displayValues.netTotal }}</span>
      <span>{{ displayValues.expensesTotalNotConsideredForCosting }}</span>
      <span>{{ displayValues.saleValue }}</span>
      <button type="button" (click)="makeListNull()" [disabled]="submitting()">To PO List</button>
      <button type="button" (click)="makeListNull()" [disabled]="submitting()">To Finalize GRNs</button>
      <button type="button" (click)="makeListNull()" [disabled]="submitting()">To Approve GRNs</button>
      <!-- TODO(widget): call bound to pageAdminController.navigateToPageAdmin not emitted: endpoint_not_available -->
      <button type="button" (click)="navigateToLegacyView()" [disabled]="submitting()">Legacy View</button>
      <dialog id="dlg_dlgConfirmDuplicateGrnRow">
        <header>Confirm Duplicate Row</header>
        <!-- TODO(ui_text): panel_group_attribute:class -->
        Splitting this item into a second batch/line. Please state why:
        <!-- TODO(ui_text): label_not_extracted -->
        <textarea id="duplicateComment" formControlName="duplicateComment" class="w-100" placeholder="e.g. remaining quantity received in a different batch" rows="3"></textarea>
        <!-- TODO(ui_text): panel_group_attribute:class -->
        <!-- TODO(ui_text): command_attribute_not_carried:oncomplete -->
        <button type="button" (click)="cancelDuplicatePrompt()" [disabled]="submitting()">Cancel</button>
        <button type="button" (click)="confirmDuplicateItem()" [disabled]="submitting()">Confirm Duplicate</button>
        <button type="button" (click)="hide_dlgConfirmDuplicateGrnRow()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:closeOnEscape -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <dialog id="dlg_grnConfigDialog">
        <header>GRN Printer Configuration</header>
        <div class="row">
          <div class="col-md-12">
            <div class="card config-section">
              <div class="card-header">
                <h6><i class="fas fa-file-alt"></i> GRN Receipt Paper Settings</h6>
              </div>
              <div class="card-body">
                <div class="mb-3">
                  <label for="grnReceiptA4One" class="ms-2">A4 Paper Format One</label>
                  <input id="grnReceiptA4One" type="checkbox" formControlName="grnReceiptA4One" />
                  <small class="form-text text-muted d-block">Standard A4 GRN receipt format One</small>
                </div>
                <div class="mb-3">
                  <label for="grnReceiptA4Two" class="ms-2">A4 Paper Format Two</label>
                  <input id="grnReceiptA4Two" type="checkbox" formControlName="grnReceiptA4Two" />
                  <small class="form-text text-muted d-block">Standard A4 GRN receipt format Two</small>
                </div>
                <div class="mb-3">
                  <label for="grnReceiptCustom1" class="ms-2">Custom Format 1</label>
                  <input id="grnReceiptCustom1" type="checkbox" formControlName="grnReceiptCustom1" />
                  <small class="form-text text-muted d-block">Custom GRN receipt format 1</small>
                </div>
                <div class="mb-3">
                  <label for="grnReceiptCustom2" class="ms-2">Custom Format 2</label>
                  <input id="grnReceiptCustom2" type="checkbox" formControlName="grnReceiptCustom2" />
                  <small class="form-text text-muted d-block">Custom GRN receipt format 2</small>
                </div>
                <div class="mb-3">
                  <label for="grnReceiptCustom3" class="ms-2">Custom Format 3</label>
                  <input id="grnReceiptCustom3" type="checkbox" formControlName="grnReceiptCustom3" />
                  <small class="form-text text-muted d-block">Custom GRN receipt format 3</small>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="row mt-4">
          <div class="col-12">
            <div class="card">
              <div class="card-body">
                <div class="ui-messages ui-widget" aria-live="polite" id="grnConfigMessages">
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
        <button type="button" (click)="hide_grnConfigDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:closeOnEscape -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:height -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:maximizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <button type="button" routerLink="/pharmacy-grn-list-to-approve">pharmacy-grn-list-to-approve</button>
      <button type="button" routerLink="/pharmacy-grn-list-to-finalize">pharmacy-grn-list-to-finalize</button>
      <button type="button" routerLink="/pharmacy-purchase-order-list-for-recieve-dto">pharmacy-purchase-order-list-for-recieve-dto</button>
      <!-- TODO(p:commandLink event=action oncomplete=PF(&#39;dialog#&#123;i&#125;&#39;).show() process=&#64;this update=&#64;none) bound to offset:7828: ajax_owner_not_emitted -->
      <!-- TODO(p:commandLink event=action oncomplete=PF(&#39;dialog#&#123;i&#125;&#39;).show() process=&#64;this update=&#64;none) bound to offset:7828: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:commandButton class=ui-button-info mx-1 event=action process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;tab&#39;,view).clientId&#125;) bound to pharmacyController.selectItemForHistory: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event=blur listener=#&#123;grnCostingNativeSqlController.qtyChangedListner(bi)&#125; process=txtQty update=:#&#123;p:resolveFirstComponentWithId(&#39;panelBillDetails&#39;,view).clientId&#125; total #&#123;grnCostingNativeSqlController.purchaseValueEntryEnabled ? &#39;pRate pValue&#39; : &#39;&#39;&#125; profMargin diff :#&#123;p:resolveFirstComponentWithId(&#39;billFinanceDetails&#39;, view).clientId&#125; &#64;this :#&#123;p:resolveFirstComponentWithId(&#39;messages&#39;,view).clientId&#125;) bound to bi.billItemFinanceDetails.quantity: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=blur listener=#&#123;grnCostingNativeSqlController.freeQtyChangedListner(bi)&#125; process=freeQty update=:#&#123;p:resolveFirstComponentWithId(&#39;panelBillDetails&#39;,view).clientId&#125; profMargin :#&#123;p:resolveFirstComponentWithId(&#39;billFinanceDetails&#39;, view).clientId&#125; &#64;this :#&#123;p:resolveFirstComponentWithId(&#39;messages&#39;,view).clientId&#125;) bound to freeQuantity: ajax_listener_unresolved -->
      <!-- TODO(f:ajax disabled=#&#123;grnCostingNativeSqlController.purchaseValueEntryEnabled&#125; event=blur listener=#&#123;grnCostingNativeSqlController.purchaseRateChangedListner(bi)&#125; process=pRate update=:#&#123;p:resolveFirstComponentWithId(&#39;panelBillDetails&#39;,view).clientId&#125; txtQty total #&#123;grnCostingNativeSqlController.purchaseValueEntryEnabled ? &#39;pValue&#39; : &#39;&#39;&#125; doeDateOnlyShort profMargin batch pRate rRate diff :#&#123;p:resolveFirstComponentWithId(&#39;txtBillNetTotal&#39;, view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;billFinanceDetails&#39;, view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;messages&#39;,view).clientId&#125;) bound to bi.billItemFinanceDetails.lineGrossRate: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax disabled=#&#123;not grnCostingNativeSqlController.purchaseValueEntryEnabled&#125; event=change listener=#&#123;grnCostingNativeSqlController.purchaseRateChangedListner(bi)&#125; process=pRate update=:#&#123;p:resolveFirstComponentWithId(&#39;panelBillDetails&#39;,view).clientId&#125; txtQty total #&#123;grnCostingNativeSqlController.purchaseValueEntryEnabled ? &#39;pValue&#39; : &#39;&#39;&#125; doeDateOnlyShort profMargin batch pRate rRate diff :#&#123;p:resolveFirstComponentWithId(&#39;txtBillNetTotal&#39;, view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;billFinanceDetails&#39;, view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;messages&#39;,view).clientId&#125;) bound to bi.billItemFinanceDetails.lineGrossRate: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=change listener=#&#123;grnCostingNativeSqlController.purchaseValueChangedListner(bi)&#125; process=pValue update=:#&#123;p:resolveFirstComponentWithId(&#39;panelBillDetails&#39;,view).clientId&#125; txtQty total pValue doeDateOnlyShort profMargin batch pRate rRate diff :#&#123;p:resolveFirstComponentWithId(&#39;txtBillNetTotal&#39;, view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;billFinanceDetails&#39;, view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;messages&#39;,view).clientId&#125;) bound to bi.billItemFinanceDetails.lineGrossTotal: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=change listener=#&#123;grnCostingNativeSqlController.lineDiscountRateChangedListner(bi)&#125; process=dRate update=:#&#123;p:resolveFirstComponentWithId(&#39;panelBillDetails&#39;,view).clientId&#125; colItem dialog total profMargin :#&#123;p:resolveFirstComponentWithId(&#39;diff&#39;, view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;txtBillNetTotal&#39;, view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;billFinanceDetails&#39;, view).clientId&#125;) bound to bi.billItemFinanceDetails.lineDiscountRate: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=blur listener=#&#123;grnCostingNativeSqlController.retailRateChangedListner(bi)&#125; process=rRate update=:#&#123;p:resolveFirstComponentWithId(&#39;panelBillDetails&#39;,view).clientId&#125; total profMargin diff :#&#123;p:resolveFirstComponentWithId(&#39;txtBillNetTotal&#39;, view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;billFinanceDetails&#39;, view).clientId&#125;) bound to bi.billItemFinanceDetails.retailSaleRate: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=blur listener=#&#123;grnCostingNativeSqlController.wholesaleRateChangedListner(bi)&#125; process=wRate update=:#&#123;p:resolveFirstComponentWithId(&#39;panelBillDetails&#39;,view).clientId&#125; total profMargin diff :#&#123;p:resolveFirstComponentWithId(&#39;txtBillNetTotal&#39;, view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;billFinanceDetails&#39;, view).clientId&#125;) bound to bi.billItemFinanceDetails.wholesaleRate: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=dateSelect listener=#&#123;grnCostingNativeSqlController.setBatch(bi)&#125; process=doeDateOnlyShort batch update=itemList) bound to doe: ajax_listener_unresolved -->
      <!-- TODO(p:commandButton class=ui-button-warning mx-1 event=action oncomplete=if (!args.validationFailed) PF(&#39;dlgConfirmDuplicateGrnRow&#39;).show() process=:#&#123;p:resolveFirstComponentWithId(&#39;itemList&#39;,view).clientId&#125; update=:#&#123;p:resolveFirstComponentWithId(&#39;txtDuplicateComment&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;messages&#39;,view).clientId&#125;) bound to grnCostingNativeSqlController.promptDuplicateItem: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-warning mx-1 event=action oncomplete=if (!args.validationFailed) PF(&#39;dlgConfirmDuplicateGrnRow&#39;).show() process=:#&#123;p:resolveFirstComponentWithId(&#39;itemList&#39;,view).clientId&#125; update=:#&#123;p:resolveFirstComponentWithId(&#39;txtDuplicateComment&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;messages&#39;,view).clientId&#125;) bound to grnCostingNativeSqlController.promptDuplicateItem: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;grnCostingNativeSqlController.onExpenseItemSelect&#125; process=acExpense update=billExpenseGrid) bound to grnCostingNativeSqlController.currentExpense.item: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=tblExpenses :#&#123;p:resolveFirstComponentWithId(&#39;billExpenseGrid&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;grn&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;billFinanceDetails&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;txtBillExpenses&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;txtBillNetTotal&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;expensesConsidered&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;expensesNotConsidered&#39;,view).clientId&#125;) bound to grnCostingNativeSqlController.removeExpense: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;billExpenseGrid&#39; -->
      <!-- TODO(p:ajax event=change process=&#64;this update=grn) bound to paymentMethod: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=itemSelect process=&#64;this update=duration) bound to paymentMethod: ajax_event_unsupported:itemSelect -->
      <!-- TODO(p:ajax event= process=&#64;this) bound to grnCostingNativeSqlController.currentGrnBillPre.invoiceDate: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;grnCostingNativeSqlController.calDifference()&#125; process=&#64;this update=diff) bound to grnCostingNativeSqlController.insTotal: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;grnConfigDialog&#39;).show();) bound to offset:61701: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary mx-1 event=action oncomplete=PF(&#39;dlgConfirmDuplicateGrnRow&#39;).hide(); process=&#64;this) bound to grnCostingNativeSqlController.cancelDuplicatePrompt: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-warning mx-1 event=action process=&#64;this txtDuplicateComment update=:#&#123;p:resolveFirstComponentWithId(&#39;panelBillDetails&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;itemList&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;messages&#39;,view).clientId&#125;) bound to grnCostingNativeSqlController.confirmDuplicateItem: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event=open listener=#&#123;pharmacyConfigController.loadCurrentConfig&#125; update=grnConfigForm) bound to offset:69612: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;grnConfigDialog&#39;).hide(); return false;) bound to offset:74247: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;grnConfigDialog&#39;).hide(); return false;) bound to offset:74247: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class PharmacyGrnCostingNativeComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsForPoOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { total: number; expensesTotalConsideredForCosting: number; netTotal: number; expensesTotalNotConsideredForCosting: number; saleValue: number } = { total: 0, expensesTotalConsideredForCosting: 0, netTotal: 0, expensesTotalNotConsideredForCosting: 0, saleValue: 0 };
  protected readonly form = this.fb.nonNullable.group({
    descreption: [''],
    consideredForCosting: [false],
    referenceInstitution: [''],
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    creditDuration: [0],
    consignment: [false],
    comments: [''],
    invoiceNumber: [''],
    duplicateComment: [''],
    grnReceiptA4One: [false],
    grnReceiptA4Two: [false],
    grnReceiptCustom1: [false],
    grnReceiptCustom2: [false],
    grnReceiptCustom3: [false],
  });


  protected enumController: { paymentMethodsForPo: Record<string, string>[] } = { paymentMethodsForPo: [] };

  protected grnCostingNativeSqlController: { insTotal: number | null; difference: number | null; duplicateComment: string | null } = { insTotal: null, difference: null, duplicateComment: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly grnCostingNativeSqlControllerApi: GrnCostingNativeSqlControllerApi,
    private readonly searchControllerApi: SearchControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/pharmacy/pharmacy_grn_costing_native.xhtml@65255)
  // TODO(nav): outcome "/admin/page_configuration_view?faces-redirect=true" -> /page-configuration-view; action method navigateToPageAdmin(literal): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/pharmacy/pharmacy_grn_costing_native.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-pharmacy-grn-costing-native-xhtml');
    this.enumControllerApi.getPaymentMethodsForPo().subscribe({
      next: (value) => { this.enumController.paymentMethodsForPo = value;  },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForPo', error); },
    });
    this.grnCostingNativeSqlControllerApi.getInsTotal().subscribe({
      next: (value) => { this.grnCostingNativeSqlController.insTotal = value; /* TODO(read): scalar_control_not_proven: grnCostingNativeSqlController.insTotal */ },
      error: (error: unknown) => { console.error('grnCostingNativeSqlController.insTotal', error); },
    });
    this.grnCostingNativeSqlControllerApi.getDifference().subscribe({
      next: (value) => { this.grnCostingNativeSqlController.difference = value;  },
      error: (error: unknown) => { console.error('grnCostingNativeSqlController.difference', error); },
    });
    this.grnCostingNativeSqlControllerApi.getDuplicateComment().subscribe({
      next: (value) => { this.grnCostingNativeSqlController.duplicateComment = value; if (value != null) { this.form.patchValue({ duplicateComment: value }); } },
      error: (error: unknown) => { console.error('grnCostingNativeSqlController.duplicateComment', error); },
    });
    this.enumControllerApi.getPaymentMethodsForPo().subscribe({
      next: (value) => { this.paymentMethodsForPoOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForPo items', error); },
    });
  }

  protected makeListNull(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.makeListNull().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('makeListNull', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToLegacyView(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: grnCostingNativeSqlController.navigateToLegacyView
    // business logic not yet extracted for navigateToLegacyView — see eir::uir's module docs
    console.warn("navigateToLegacyView: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/pharmacy/pharmacy_grn_costing_native.xhtml)
    this.submitting.set(false);
  }

  protected addFreeItemNotInPo(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: grnCostingNativeSqlController.addFreeItemNotInPo
    // business logic not yet extracted for addFreeItemNotInPo — see eir::uir's module docs
    console.warn("addFreeItemNotInPo: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addExpense(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: grnCostingNativeSqlController.addExpense
    // business logic not yet extracted for addExpense — see eir::uir's module docs
    console.warn("addExpense: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected requestWithSaveApprove(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: grnCostingNativeSqlController.requestWithSaveApprove
    // business logic not yet extracted for requestWithSaveApprove — see eir::uir's module docs
    console.warn("requestWithSaveApprove: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected finalizeGrnWithSaveApprove(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: grnCostingNativeSqlController.finalizeGrnWithSaveApprove
    // business logic not yet extracted for finalizeGrnWithSaveApprove — see eir::uir's module docs
    console.warn("finalizeGrnWithSaveApprove: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected approveGrnWithSaveApprove(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: grnCostingNativeSqlController.approveGrnWithSaveApprove
    // business logic not yet extracted for approveGrnWithSaveApprove — see eir::uir's module docs
    console.warn("approveGrnWithSaveApprove: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected cancelDuplicatePrompt(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: grnCostingNativeSqlController.cancelDuplicatePrompt
    // business logic not yet extracted for cancelDuplicatePrompt — see eir::uir's module docs
    console.warn("cancelDuplicatePrompt: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected confirmDuplicateItem(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: grnCostingNativeSqlController.confirmDuplicateItem
    // business logic not yet extracted for confirmDuplicateItem — see eir::uir's module docs
    console.warn("confirmDuplicateItem: business logic not yet extracted — see eir::uir's module docs");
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

  protected ajax_invoiceNumber_keyup(): void {
    if (this.form.controls['invoiceNumber'].invalid) {
      this.form.controls['invoiceNumber'].markAsTouched();
      return;
    }
  }

  protected show_dlgConfirmDuplicateGrnRow(): void {
    (document.getElementById('dlg_dlgConfirmDuplicateGrnRow') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_dlgConfirmDuplicateGrnRow(): void {
    (document.getElementById('dlg_dlgConfirmDuplicateGrnRow') as HTMLDialogElement | null)?.close();
  }

  protected show_grnConfigDialog(): void {
    (document.getElementById('dlg_grnConfigDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_grnConfigDialog(): void {
    (document.getElementById('dlg_grnConfigDialog') as HTMLDialogElement | null)?.close();
  }
}
