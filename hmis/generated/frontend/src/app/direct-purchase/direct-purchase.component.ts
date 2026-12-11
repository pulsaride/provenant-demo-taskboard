import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { FacesMessages } from '../messages/faces-messages.service';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { ConversationContext } from '../api/conversation';
import { EnumControllerApi } from '../api/enum-controller.api';
import { PharmacyDirectPurchaseControllerApi } from '../api/pharmacy-direct-purchase-controller.api';
import { PharmacyDirectPurchaseControllerEditingBillItemView } from '../api/models';

@Component({
  selector: 'app-direct-purchase',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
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
      <div class="ui-growl ui-widget" id="msg">
        @for (message of facesMessages.list(); track $index) {
          <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
            <div class="ui-growl-item">
              <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
            </div>
          </div>
        }
      </div>
      <!-- TODO(widget): call bound to pageAdminController.navigateToPageAdmin not emitted: endpoint_not_available -->
      <button type="button" (click)="navigateToDirectPurchaseListToFinalize()" [disabled]="submitting()">Finalize List</button>
      <button type="button" (click)="navigateToDirectPurchaseListToApprove()" [disabled]="submitting()">Approve List</button>
      <button type="button" (click)="navigateToStartNewDirectPurchaseBill()" [disabled]="submitting()">New Direct Purchase Bill</button>
      <button type="button" (click)="saveDraftDirectPurchase()" [disabled]="submitting()">Save Draft</button>
      <button type="button" (click)="finalizeDraftDirectPurchase()" [disabled]="submitting()">Finalize</button>
      <button type="button" (click)="approveDirectPurchaseDraft()" [disabled]="submitting()">Approve</button>
      <button type="button" (click)="settleDirectPurchaseBillFinally()" [disabled]="submitting()">Settle</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="warningMessage" formControlName="warningMessage" class="text-warning w-100" readonly></textarea>
      <label class="w-100 m-1">Select Item</label>
      <!-- TODO(widget): p:autoComplete bound to item not emitted: widget_attributes_unsupported (maxResults, onkeydown) -->
      <label class="w-100 m-1">Quantity</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="quantity" type="text" formControlName="quantity" class="w-100 m-1 text-end" />
      <!-- TODO(widget-attributes): attributes bound to quantity not reproduced: autocomplete, onkeydown, onkeyup, widgetVar -->
      <label class="w-100 m-1">Free Quantity</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="freeQuantity" type="text" formControlName="freeQuantity" class="w-100 m-1 text-end" />
      <!-- TODO(widget-attributes): attributes bound to freeQuantity not reproduced: autocomplete, onkeydown, onkeyup, widgetVar -->
      <label class="w-100 m-1">Purchase Rate</label>
      <!-- TODO(widget): p:inputText bound to lineGrossRate not emitted: converter_custom (converter) -->
      <label class="w-100 m-1">Discount Rate</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="lineDiscountRate" type="text" formControlName="lineDiscountRate" class="w-100 m-1 text-end" />
      <!-- TODO(widget-attributes): attributes bound to lineDiscountRate not reproduced: autocomplete, onfocus, onkeydown, onkeyup, widgetVar -->
      <label class="w-100 m-1">Retail Rate</label>
      <!-- TODO(widget): p:inputText bound to retailSaleRate not emitted: converter_number_unsupported (child:f:convertNumber) -->
      <label class="w-100 m-1">Wholesale Rate</label>
      <!-- TODO(widget): p:inputText bound to wholesaleRate not emitted: converter_number_unsupported (child:f:convertNumber) -->
      <label class="w-100 m-1">Date of Expiry</label>
      <!-- TODO(widget): p:calendar bound to doe not emitted: widget_type_unproven (inputStyleClass) -->
      <label class="w-100 m-1">Batch No</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="stringValue" type="text" formControlName="stringValue" class="w-100 m-1" />
      <!-- TODO(widget-attributes): attributes bound to stringValue not reproduced: autocomplete, onkeydown, onkeyup, widgetVar -->
      <label class="w-100 m-1">&#160;</label>
      <button type="button" (click)="addItem()" [disabled]="submitting()">Add</button>
      <label class="w-100 m-1">Pack or Unit</label>
      <label class="w-100 m-1">Units per pack</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="dblValue" type="text" formControlName="dblValue" class="w-100 m-1 text-end" />
      <!-- TODO(widget-attributes): attributes bound to dblValue not reproduced: autocomplete -->
      <label class="w-100 m-1">Purchase Value</label>
      <!-- TODO(widget): p:inputText bound to lineGrossTotal not emitted: converter_custom (converter) -->
      <label class="w-100 m-1">Discount</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="lineDiscount" type="text" formControlName="lineDiscount" class="w-100 m-1 text-end" />
      <!-- TODO(widget-attributes): attributes bound to lineDiscount not reproduced: autocomplete -->
      <label class="w-100 m-1">Net Value</label>
      <!-- TODO(widget): p:inputText bound to lineNetTotal not emitted: converter_number_unsupported (child:f:convertNumber) -->
      <label class="w-100 m-1">Retail Value</label>
      <label class="w-100 m-1">Cost Value</label>
      <!-- TODO(widget): p:inputText bound to lineCost not emitted: converter_number_unsupported (child:f:convertNumber) -->
      <!-- TODO(widget): p:dataTable bound to pharmacyDirectPurchaseController.billItems not emitted: endpoint_not_available -->
      <dialog id="dlg_dlgEditBillItem">
        <header>Edit Item</header>
        <span>{{ displayValues.name }}</span>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="quantity" type="text" formControlName="quantity" class="w-100 text-end" />
        <!-- TODO(widget-attributes): attributes bound to quantity not reproduced: autocomplete, onfocus -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="freeQuantity" type="text" formControlName="freeQuantity" class="w-100 text-end" />
        <!-- TODO(widget-attributes): attributes bound to freeQuantity not reproduced: autocomplete, onfocus -->
        <!-- TODO(widget): p:inputText bound to lineGrossRate not emitted: converter_custom (converter) -->
        <!-- TODO(widget): p:inputText bound to lineDiscountRate not emitted: converter_number_unsupported (child:f:convertNumber) -->
        <!-- TODO(widget): p:inputText bound to retailSaleRate not emitted: converter_number_unsupported (child:f:convertNumber) -->
        <!-- TODO(widget): p:inputText bound to wholesaleRate not emitted: converter_number_unsupported (child:f:convertNumber) -->
        <!-- TODO(widget): p:calendar bound to editDoe not emitted: widget_type_unproven (inputStyleClass) -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="editBatch" type="text" formControlName="editBatch" class="w-100" />
        <!-- TODO(widget-attributes): attributes bound to editBatch not reproduced: autocomplete -->
        <button type="button" (click)="updateBillItem()" [disabled]="submitting()">Save</button>
        <button type="button" (click)="hide_dlgEditBillItem()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:dynamic -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:style -->
      <label class="w-100 m-1">Select Expense</label>
      <!-- TODO(widget): p:autoComplete bound to item not emitted: widget_attributes_unsupported (onkeydown, queryDelay) -->
      <label class="w-100 m-1">Value</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="rate" type="text" formControlName="rate" class="numericTxt" />
      <!-- TODO(widget-attributes): attributes bound to rate not reproduced: autocomplete, onfocus, onkeydown, onkeyup -->
      <label class="w-100 m-1">Description</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="descreption" type="text" formControlName="descreption" class="w-100 m-1" />
      <!-- TODO(widget-attributes): attributes bound to descreption not reproduced: maxlength, onkeydown, onkeyup -->
      <label class="w-100 m-1">Considered for Costing</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="consideredForCosting" type="checkbox" formControlName="consideredForCosting" />
      <label class="w-100 m-1">&#160;</label>
      <button type="button" (click)="addExpense()" [disabled]="submitting()">Add</button>
      <!-- TODO(widget): p:dataTable bound to pharmacyDirectPurchaseController.billExpenses not emitted: endpoint_not_available -->
      <label>Select Supplier</label>
      <!-- TODO(widget): p:autoComplete bound to fromInstitution not emitted: entity_converter_not_proven:converter_attribute (converter, maxResults, onkeydown) -->
      <label>Purchasing Institution</label>
      <!-- TODO(widget): p:autoComplete bound to referenceInstitution not emitted: widget_attributes_unsupported (onkeydown) -->
      <label>Invoice No</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="invoiceNumber" type="text" formControlName="invoiceNumber" (keyup)="ajax_invoiceNumber_keyup()" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to invoiceNumber not reproduced: autocomplete -->
      <label>Invoice Date</label>
      <!-- TODO(widget): p:calendar bound to invoiceDate not emitted: widget_type_unproven (inputStyleClass) -->
      <label class="mb-2">Payment Method</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentMethod" formControlName="paymentMethod" (change)="ajax_paymentMethod_change()">
        <option [ngValue]="null">Select Payment Method</option>
        @for (item of paymentMethodsForGrnOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget): p:selectOneMenu bound to departmentType not emitted: widget_attributes_unsupported (disabled) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="consignment" type="checkbox" formControlName="consignment" />
      <label for="consignment">Consignment</label>
      <span>{{ displayValues.total }}</span>
      <!-- TODO(widget): p:inputText bound to tax not emitted: converter_number_unsupported (child:f:convertNumber) -->
      <!-- TODO(widget): p:inputText bound to discount not emitted: converter_number_unsupported (child:f:convertNumber) -->
      <span>{{ displayValues.expensesTotalConsideredForCosting }}</span>
      <span>{{ displayValues.netTotal }}</span>
      <span>{{ displayValues.expensesTotalNotConsideredForCosting }}</span>
      <span>{{ displayValues.saleValue }}</span>
      <button type="button" (click)="navigateToDirectPurchaseListToFinalize()" [disabled]="submitting()">Finalize List</button>
      <button type="button" (click)="navigateToDirectPurchaseListToApprove()" [disabled]="submitting()">Approve List</button>
      <button type="button" (click)="navigateToStartNewDirectPurchaseBill()" [disabled]="submitting()">New Bill</button>
      <dialog id="dlg_directPurchaseConfigDialog">
        <header>Direct Purchase Printer Configuration</header>
        <div class="row">
          <div class="col-12">
            <div class="card config-section">
              <div class="card-header">
                <h6><i class="fas fa-file-alt"></i> Direct Purchase Paper Settings</h6>
              </div>
              <div class="card-body">
                <div class="mb-3">
                  <label for="directPurchaseA4Paper" class="ms-2">A4 Paper Format</label>
                  <input id="directPurchaseA4Paper" type="checkbox" formControlName="directPurchaseA4Paper" />
                  <small class="form-text text-muted d-block">Standard A4 paper format for direct purchase bills</small>
                </div>
                <div class="mb-3">
                  <label for="directPurchaseA4PaperCustom1" class="ms-2">Direct Purchase Bill Print - A4 (Custom 1)</label>
                  <input id="directPurchaseA4PaperCustom1" type="checkbox" formControlName="directPurchaseA4PaperCustom1" />
                  <small class="form-text text-muted d-block">Standard A4 paper (Custom 1) format for direct purchase bills</small>
                </div>
                <div class="mb-3">
                  <label for="directPurchaseA4Details" class="ms-2">A4 Paper Format with Details</label>
                  <input id="directPurchaseA4Details" type="checkbox" formControlName="directPurchaseA4Details" />
                  <small class="form-text text-muted d-block">A4 format with detailed information display</small>
                </div>
                <div class="mb-3">
                  <label for="directPurchaseCustomLetter" class="ms-2">Custom Letter Format</label>
                  <input id="directPurchaseCustomLetter" type="checkbox" formControlName="directPurchaseCustomLetter" />
                  <small class="form-text text-muted d-block">Custom letter size paper format with costing details</small>
                </div>
                <div class="mb-3">
                  <label for="directPurchaseCustom1" class="ms-2">Custom Format 1</label>
                  <input id="directPurchaseCustom1" type="checkbox" formControlName="directPurchaseCustom1" />
                  <small class="form-text text-muted d-block">Custom paper format 1 with costing details</small>
                </div>
                <div class="mb-3">
                  <label for="directPurchaseCustom2" class="ms-2">Custom Format 2</label>
                  <input id="directPurchaseCustom2" type="checkbox" formControlName="directPurchaseCustom2" />
                  <small class="form-text text-muted d-block">Custom paper format 2 with costing details</small>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="row mt-4">
          <div class="col-12">
            <div class="card">
              <div class="card-body">
                <div class="ui-messages ui-widget" aria-live="polite" id="directPurchaseConfigMessages">
                  @for (message of facesMessages.list(); track $index) {
                    <div [class]="'ui-messages-' + message.severity.toLowerCase() + ' ui-corner-all'">
                      <ul><li><span [class]="'ui-messages-' + message.severity.toLowerCase() + '-summary'">{{ message.summary }}</span>@if (message.detail) {<span [class]="'ui-messages-' + message.severity.toLowerCase() + '-detail'">{{ message.detail }}</span>}</li></ul>
                    </div>
                  }
                </div>
                <div class="d-flex justify-content-between align-items-center">
                  <div class="d-flex gap-2">
                    <button type="button" (click)="saveDirectPurchaseConfig()" [disabled]="submitting()">Apply &amp; Close</button>
                    <!-- TODO(ui_text): command_text_not_carried -->
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <button type="button" (click)="hide_directPurchaseConfigDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:closeOnEscape -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:height -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:maximizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;pharmacyDirectPurchaseController.onItemSelect&#125; process=acItem update=txtQty txtFreeQty txtPrate txtLineDiscountRate txtLineDiscountValue                                                  txtRetailRate txtRetailValue txtUnitsPerPack txtPackOrUnit txtCostValue                                                 txtPurchaseValueMinusLineDiscountValue txtPurchaseValue) bound to pharmacyDirectPurchaseController.currentBillItem.item: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax async=true event=blur listener=#&#123;pharmacyDirectPurchaseController.onQuantityChange&#125; process=&#64;this update=txtLineDiscountValue txtPurchaseValueMinusLineDiscountValue                                                 txtRetailValue txtCostValue #&#123;pharmacyDirectPurchaseController.purchaseValueEntryEnabled ? &#39;txtPrate&#39; : &#39;&#39;&#125;                                                 txtPurchaseValue txtUnitsPerPack txtPackOrUnit &#64;this                                                 :#&#123;p:resolveFirstComponentWithId(&#39;billFinanceDetails&#39;, view).clientId&#125; msg) bound to quantity: ajax_attribute_unsupported:async -->
      <!-- TODO(p:ajax async=true event=blur listener=#&#123;pharmacyDirectPurchaseController.onFreeQuantityChange&#125; process=&#64;this update=txtLineDiscountValue txtPurchaseValueMinusLineDiscountValue txtRetailValue txtCostValue &#64;this                                                 :#&#123;p:resolveFirstComponentWithId(&#39;billFinanceDetails&#39;, view).clientId&#125; msg) bound to freeQuantity: ajax_attribute_unsupported:async -->
      <!-- TODO(p:ajax async=true disabled=#&#123;pharmacyDirectPurchaseController.purchaseValueEntryEnabled&#125; event=blur listener=#&#123;pharmacyDirectPurchaseController.onLineGrossRateChange&#125; process=&#64;this update=txtPurchaseValue txtLineDiscountValue txtPurchaseValueMinusLineDiscountValue                                                 txtRetailValue txtCostValue                                                 txtPackOrUnit txtUnitsPerPack                                                 :#&#123;p:resolveFirstComponentWithId(&#39;billFinanceDetails&#39;, view).clientId&#125;) bound to pharmacyDirectPurchaseController.currentBillItem.billItemFinanceDetails.lineGrossRate: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax disabled=#&#123;not pharmacyDirectPurchaseController.purchaseValueEntryEnabled&#125; event=change listener=#&#123;pharmacyDirectPurchaseController.onLineGrossRateChange&#125; process=&#64;this update=txtPurchaseValue txtLineDiscountValue txtPurchaseValueMinusLineDiscountValue                                                 txtRetailValue txtCostValue                                                 txtPackOrUnit txtUnitsPerPack                                                 :#&#123;p:resolveFirstComponentWithId(&#39;billFinanceDetails&#39;, view).clientId&#125;) bound to pharmacyDirectPurchaseController.currentBillItem.billItemFinanceDetails.lineGrossRate: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax async=true event=blur listener=#&#123;pharmacyDirectPurchaseController.onLineDiscountRateChange&#125; process=&#64;this update=txtLineDiscountValue txtPurchaseValueMinusLineDiscountValue                                                 txtRetailValue txtCostValue                                                 txtPurchaseValue txtUnitsPerPack txtPackOrUnit                                                 :#&#123;p:resolveFirstComponentWithId(&#39;billFinanceDetails&#39;, view).clientId&#125;) bound to lineDiscountRate: ajax_attribute_unsupported:async -->
      <!-- TODO(p:ajax async=true event=blur listener=#&#123;pharmacyDirectPurchaseController.onRetailSaleRateChange&#125; process=&#64;this update=txtRetailValue txtPackOrUnit txtUnitsPerPack                                                 :#&#123;p:resolveFirstComponentWithId(&#39;billFinanceDetails&#39;, view).clientId&#125;) bound to pharmacyDirectPurchaseController.currentBillItem.billItemFinanceDetails.retailSaleRate: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax async=true event=blur listener=#&#123;pharmacyDirectPurchaseController.onWholesaleRateChange&#125; process=&#64;this update=txtRetailValue txtPackOrUnit txtUnitsPerPack                                                 :#&#123;p:resolveFirstComponentWithId(&#39;billFinanceDetails&#39;, view).clientId&#125;) bound to pharmacyDirectPurchaseController.currentBillItem.billItemFinanceDetails.wholesaleRate: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=dateSelect listener=#&#123;pharmacyDirectPurchaseController.setBatch()&#125; process=&#64;this tmp update=tmp) bound to pharmacyDirectPurchaseController.currentBillItem.pharmaceuticalBillItem.doe: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-success w-100 event=action process=&#64;this itemselectgrid :#&#123;p:resolveFirstComponentWithId(&#39;selDepartmentType&#39;,view).clientId&#125; update=itemList itemselectgrid tot focusItem :#&#123;p:resolveFirstComponentWithId(&#39;lblGrossTotal&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;saleValue&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;billFinanceDetails&#39;, view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;selDepartmentType&#39;,view).clientId&#125; msg) bound to pharmacyDirectPurchaseController.addItem: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event=change listener=#&#123;pharmacyDirectPurchaseController.onPurchaseValueChange&#125; process=&#64;this update=txtPrate txtLineDiscountValue txtPurchaseValueMinusLineDiscountValue                                                 txtRetailValue txtCostValue &#64;this                                                 :#&#123;p:resolveFirstComponentWithId(&#39;billFinanceDetails&#39;, view).clientId&#125; msg) bound to pharmacyDirectPurchaseController.currentBillItem.billItemFinanceDetails.lineGrossTotal: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=:bill:tot :bill:purchaseHistory) bound to pharmacyDirectPurchaseController.displayItemDetails: ajax_update_target_static:purchaseHistory -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=:bill:tot :bill:purchaseHistory) bound to pharmacyDirectPurchaseController.displayItemDetails: ajax_owner_not_emitted -->
      <!-- TODO(p:commandLink event=action oncomplete=PF(&#39;dialog#&#123;i&#125;&#39;).show() process=&#64;this update=&#64;none) bound to offset:39935: ajax_owner_not_emitted -->
      <!-- TODO(p:commandLink event=action oncomplete=PF(&#39;dialog#&#123;i&#125;&#39;).show() process=&#64;this update=&#64;none) bound to offset:39935: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:commandButton event=action onclick=dpResetDatepickerState(); oncomplete=dpResetDatepickerState(); PF(&#39;dlgEditBillItem&#39;).show() process=&#64;this update=:bill:dlgEditBillItem) bound to pharmacyDirectPurchaseController.prepareEditBillItem: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:commandButton event=action onclick=dpResetDatepickerState(); oncomplete=dpResetDatepickerState(); PF(&#39;dlgEditBillItem&#39;).show() process=&#64;this update=:bill:dlgEditBillItem) bound to pharmacyDirectPurchaseController.prepareEditBillItem: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=dateSelect listener=#&#123;pharmacyDirectPurchaseController.setEditingBatch&#125; process=&#64;this editBatch update=editBatch) bound to pharmacyDirectPurchaseController.editDoe: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action oncomplete=if (!args.validationFailed) &#123; PF(&#39;dlgEditBillItem&#39;).hide(); &#125; dpResetDatepickerState(); process=:bill:dlgEditBillItem update=:bill:itemList :bill:tot :bill:billFinanceDetails :#&#123;p:resolveFirstComponentWithId(&#39;msg&#39;,view).clientId&#125;) bound to pharmacyDirectPurchaseController.updateBillItem: ajax_process_target_unresolved::bill:dlgEditBillItem -->
      <!-- TODO(p:commandButton event=action oncomplete=if (!args.validationFailed) &#123; PF(&#39;dlgEditBillItem&#39;).hide(); &#125; dpResetDatepickerState(); process=:bill:dlgEditBillItem update=:bill:itemList :bill:tot :bill:billFinanceDetails :#&#123;p:resolveFirstComponentWithId(&#39;msg&#39;,view).clientId&#125;) bound to pharmacyDirectPurchaseController.updateBillItem: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;dlgEditBillItem&#39;).hide(); return false;) bound to offset:54555: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;dlgEditBillItem&#39;).hide(); return false;) bound to offset:54555: ajax_script_not_carried:onclick -->
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;pharmacyDirectPurchaseController.onExpenseItemSelect&#125; process=acExpense update=billExpenseGrid) bound to pharmacyDirectPurchaseController.currentExpense.item: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change listener=#&#123;pharmacyDirectPurchaseController.updateExpenseCosting(be)&#125; update=&#64;parent) bound to consideredForCosting: ajax_listener_unresolved -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=tblExpenses :#&#123;p:resolveFirstComponentWithId(&#39;billExpenseGrid&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;tot&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;billFinanceDetails&#39;,view).clientId&#125;) bound to pharmacyDirectPurchaseController.removeExpense: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;billExpenseGrid&#39; -->
      <!-- TODO(p:ajax event= process=&#64;this) bound to pharmacyDirectPurchaseController.bill.invoiceDate: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change process=&#64;this update=acItem) bound to pharmacyDirectPurchaseController.bill.departmentType: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;pharmacyDirectPurchaseController.billDiscountChangedByUser()&#125; process=tx update=:#&#123;p:resolveFirstComponentWithId(&#39;lblNetTotal&#39;, view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;totalBillValue&#39;, view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;billFinanceDetails&#39;, view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;billExpensesTotal&#39;, view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;expensesConsidered&#39;, view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;expensesNotConsidered&#39;, view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;saleValue&#39;, view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;itemList&#39;, view).clientId&#125;) bound to pharmacyDirectPurchaseController.bill.tax: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax async=true event=blur listener=#&#123;pharmacyDirectPurchaseController.billDiscountChangedByUser()&#125; process=tx update=:#&#123;p:resolveFirstComponentWithId(&#39;lblNetTotal&#39;, view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;totalBillValue&#39;, view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;billFinanceDetails&#39;, view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;billExpensesTotal&#39;, view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;expensesConsidered&#39;, view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;expensesNotConsidered&#39;, view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;saleValue&#39;, view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;itemList&#39;, view).clientId&#125;) bound to pharmacyDirectPurchaseController.bill.tax: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;pharmacyDirectPurchaseController.billDiscountChangedByUser()&#125; process=dis update=:#&#123;p:resolveFirstComponentWithId(&#39;lblNetTotal&#39;, view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;totalBillValue&#39;, view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;billFinanceDetails&#39;, view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;billExpensesTotal&#39;, view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;expensesConsidered&#39;, view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;expensesNotConsidered&#39;, view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;saleValue&#39;, view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;itemList&#39;, view).clientId&#125;) bound to pharmacyDirectPurchaseController.bill.discount: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax async=true event=blur listener=#&#123;pharmacyDirectPurchaseController.billDiscountChangedByUser()&#125; process=dis update=:#&#123;p:resolveFirstComponentWithId(&#39;lblNetTotal&#39;, view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;totalBillValue&#39;, view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;billFinanceDetails&#39;, view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;billExpensesTotal&#39;, view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;expensesConsidered&#39;, view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;expensesNotConsidered&#39;, view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;saleValue&#39;, view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;itemList&#39;, view).clientId&#125;) bound to pharmacyDirectPurchaseController.bill.discount: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;directPurchaseConfigDialog&#39;).show();) bound to offset:81620: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=open listener=#&#123;pharmacyConfigController.loadCurrentConfig&#125; update=directPurchaseConfigForm) bound to offset:89219: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;directPurchaseConfigDialog&#39;).hide(); return false;) bound to offset:94717: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;directPurchaseConfigDialog&#39;).hide(); return false;) bound to offset:94717: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class DirectPurchaseComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsForGrnOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string; total: number; expensesTotalConsideredForCosting: number; netTotal: number; expensesTotalNotConsideredForCosting: number; saleValue: number } = { name: '', total: 0, expensesTotalConsideredForCosting: 0, netTotal: 0, expensesTotalNotConsideredForCosting: 0, saleValue: 0 };
  protected readonly form = this.fb.nonNullable.group({
    warningMessage: [''],
    quantity: [0],
    freeQuantity: [0],
    lineDiscountRate: [0],
    stringValue: [''],
    dblValue: [{ value: 0, disabled: true }],
    lineDiscount: [{ value: 0, disabled: true }],
    editBatch: [''],
    rate: [0],
    descreption: [''],
    consideredForCosting: [false],
    invoiceNumber: [''],
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    consignment: [false],
    directPurchaseA4Paper: [false],
    directPurchaseA4PaperCustom1: [false],
    directPurchaseA4Details: [false],
    directPurchaseCustomLetter: [false],
    directPurchaseCustom1: [false],
    directPurchaseCustom2: [false],
  });


  protected pharmacyDirectPurchaseController: { warningMessage: string | null; editingBillItem: PharmacyDirectPurchaseControllerEditingBillItemView | null; editDoe: string | null; editBatch: string | null } = { warningMessage: null, editingBillItem: null, editDoe: null, editBatch: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly pharmacyDirectPurchaseControllerApi: PharmacyDirectPurchaseControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/pharmacy/direct_purchase.xhtml@64170)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/pharmacy/direct_purchase.xhtml@84503)
  // TODO(nav): outcome "/admin/page_configuration_view?faces-redirect=true" -> /page-configuration-view; action method navigateToPageAdmin(literal): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/pharmacy/direct_purchase.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-direct-purchase-xhtml');
    this.pharmacyDirectPurchaseControllerApi.getWarningMessage().subscribe({
      next: (value) => { this.pharmacyDirectPurchaseController.warningMessage = value;  },
      error: (error: unknown) => { console.error('pharmacyDirectPurchaseController.warningMessage', error); },
    });
    this.pharmacyDirectPurchaseControllerApi.getEditingBillItem().subscribe({
      next: (value) => { this.pharmacyDirectPurchaseController.editingBillItem = value;  },
      error: (error: unknown) => { console.error('pharmacyDirectPurchaseController.editingBillItem', error); },
    });
    this.pharmacyDirectPurchaseControllerApi.getEditDoe().subscribe({
      next: (value) => { this.pharmacyDirectPurchaseController.editDoe = value; /* TODO(read): scalar_control_not_proven: pharmacyDirectPurchaseController.editDoe */ },
      error: (error: unknown) => { console.error('pharmacyDirectPurchaseController.editDoe', error); },
    });
    this.pharmacyDirectPurchaseControllerApi.getEditBatch().subscribe({
      next: (value) => { this.pharmacyDirectPurchaseController.editBatch = value; if (value != null) { this.form.patchValue({ editBatch: value }); } },
      error: (error: unknown) => { console.error('pharmacyDirectPurchaseController.editBatch', error); },
    });
    this.enumControllerApi.getPaymentMethodsForGrn$2().subscribe({
      next: (value) => { this.paymentMethodsForGrnOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForGrn~2 items', error); },
    });
  }

  protected navigateToDirectPurchaseListToFinalize(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: searchController.navigateToDirectPurchaseListToFinalize
    // business logic not yet extracted for navigateToDirectPurchaseListToFinalize — see eir::uir's module docs
    console.warn("navigateToDirectPurchaseListToFinalize: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /pharmacy-direct-purchase-list-to-finalize; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/pharmacy/direct_purchase.xhtml)
    this.submitting.set(false);
  }

  protected navigateToDirectPurchaseListToApprove(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: searchController.navigateToDirectPurchaseListToApprove
    // business logic not yet extracted for navigateToDirectPurchaseListToApprove — see eir::uir's module docs
    console.warn("navigateToDirectPurchaseListToApprove: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /pharmacy-direct-purchase-list-to-approve; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/pharmacy/direct_purchase.xhtml)
    this.submitting.set(false);
  }

  protected navigateToStartNewDirectPurchaseBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyDirectPurchaseControllerApi.navigateToStartNewDirectPurchaseBill().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/direct-purchase');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToStartNewDirectPurchaseBill', error);
        this.submitting.set(false);
      },
    });
  }

  protected saveDraftDirectPurchase(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: pharmacyDirectPurchaseController.saveDraftDirectPurchase
    // business logic not yet extracted for saveDraftDirectPurchase — see eir::uir's module docs
    console.warn("saveDraftDirectPurchase: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected finalizeDraftDirectPurchase(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: pharmacyDirectPurchaseController.finalizeDraftDirectPurchase
    // business logic not yet extracted for finalizeDraftDirectPurchase — see eir::uir's module docs
    console.warn("finalizeDraftDirectPurchase: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected approveDirectPurchaseDraft(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: pharmacyDirectPurchaseController.approveDirectPurchaseDraft
    // business logic not yet extracted for approveDirectPurchaseDraft — see eir::uir's module docs
    console.warn("approveDirectPurchaseDraft: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected settleDirectPurchaseBillFinally(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: pharmacyDirectPurchaseController.settleDirectPurchaseBillFinally
    // business logic not yet extracted for settleDirectPurchaseBillFinally — see eir::uir's module docs
    console.warn("settleDirectPurchaseBillFinally: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addItem(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: pharmacyDirectPurchaseController.addItem
    // business logic not yet extracted for addItem — see eir::uir's module docs
    console.warn("addItem: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected updateBillItem(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): ajax_process_target_unresolved::bill:dlgEditBillItem: pharmacyDirectPurchaseController.updateBillItem
    // business logic not yet extracted for updateBillItem — see eir::uir's module docs
    console.warn("updateBillItem: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addExpense(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: pharmacyDirectPurchaseController.addExpense
    // business logic not yet extracted for addExpense — see eir::uir's module docs
    console.warn("addExpense: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected saveDirectPurchaseConfig(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: pharmacyConfigController.saveDirectPurchaseConfig
    // business logic not yet extracted for saveDirectPurchaseConfig — see eir::uir's module docs
    console.warn("saveDirectPurchaseConfig: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_invoiceNumber_keyup(): void {
    if (this.form.controls['invoiceNumber'].invalid) {
      this.form.controls['invoiceNumber'].markAsTouched();
      return;
    }
  }

  protected ajax_paymentMethod_change(): void {
    if (this.form.controls['paymentMethod'].invalid) {
      this.form.controls['paymentMethod'].markAsTouched();
      return;
    }
  }

  protected show_dlgEditBillItem(): void {
    (document.getElementById('dlg_dlgEditBillItem') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_dlgEditBillItem(): void {
    (document.getElementById('dlg_dlgEditBillItem') as HTMLDialogElement | null)?.close();
  }

  protected show_directPurchaseConfigDialog(): void {
    (document.getElementById('dlg_directPurchaseConfigDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_directPurchaseConfigDialog(): void {
    (document.getElementById('dlg_directPurchaseConfigDialog') as HTMLDialogElement | null)?.close();
  }
}
