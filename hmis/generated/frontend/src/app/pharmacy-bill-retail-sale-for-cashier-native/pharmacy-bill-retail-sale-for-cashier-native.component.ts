import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { FacesMessages } from '../messages/faces-messages.service';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { AreaControllerApi } from '../api/area-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { OpdBillControllerApi } from '../api/opd-bill-controller.api';
import { PatientControllerApi } from '../api/patient-controller.api';
import { PaymentSchemeControllerApi } from '../api/payment-scheme-controller.api';
import { RetailSaleForCashierNativeSqlControllerApi } from '../api/retail-sale-for-cashier-native-sql-controller.api';
import { SearchControllerApi } from '../api/search-controller.api';
import { PaymentMethod, RetailSaleForCashierNativeSqlControllerBillItemDataListView, RetailSaleForCashierNativeSqlControllerBillItemView, RetailSaleForCashierNativeSqlControllerItemDataForSubstitutionView } from '../api/models';

@Component({
  selector: 'app-pharmacy-bill-retail-sale-for-cashier-native',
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
      <div class="ui-growl ui-widget" id="panelError">
        @for (message of facesMessages.list(); track $index) {
          <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
            <div class="ui-growl-item">
              <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
            </div>
          </div>
        }
      </div>
      <dialog id="dlg_findAMP">
        <header>Search Any Medicine...</header>
        <button type="button" (click)="hide_findAMP()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:closeOnEscape -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:minHeight -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:position -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <!-- TODO(widget): call bound to pageAdminController.navigateToPageAdmin not emitted: endpoint_not_available -->
      <button type="button" (click)="makeListNull()" [disabled]="submitting()">Search Sale for Cashier Bills</button>
      <button type="button" (click)="navigateToManagePharmacyTokens()" [disabled]="submitting()">Tokens</button>
      <button type="button" (click)="settleBillWithPay()" [disabled]="submitting()">Settle</button>
      <button type="button" (click)="resetAll()" [disabled]="submitting()">New Bill</button>
      <!-- TODO(widget): p:autoComplete bound to stockDto not emitted: entity_converter_not_proven:source_shape (accesskey, converter, maxResults, queryDelay) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="intQty" type="text" formControlName="intQty" (blur)="ajax_intQty_blur()" (keyup)="ajax_intQty_keyup()" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to intQty not reproduced: accesskey, autocomplete -->
      <label class="w-100">&#160;</label>
      <button type="button" (click)="addBillItem()" [disabled]="submitting()">Add</button>
      <!-- TODO(widget): p:inputText bound to netRate not emitted: converter_number_unsupported (child:f:convertNumber) -->
      <!-- TODO(widget): p:dataTable bound to retailSaleForCashierNativeSqlController.billItemDataList not emitted: table_attributes_unsupported (ajax, editable) -->
      <dialog id="dlg_substituteDialog">
        <header>Alternatives</header>
        <span>{{ retailSaleForCashierNativeSqlController.itemDataForSubstitution?.itemName }}</span>
      <!-- TODO(widget): p:dataTable bound to retailSaleForCashierNativeSqlController.substituteStocks not emitted: endpoint_not_available -->
        <button type="button" (click)="hide_substituteDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:appendTo -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:fitViewport -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:position -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <!-- TODO(widget): p:selectBooleanButton bound to patientDetailsEditable not emitted: widget_attributes_unsupported (offIcon, onIcon) -->
      <!-- TODO(widget): call bound to patientController.saveSelected not emitted: endpoint_not_available -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="quickSearchPhoneNumber" type="text" formControlName="quickSearchPhoneNumber" class="form-control-sm mx-1" placeholder="Phone Number" />
      <!-- TODO(widget-attributes): attributes bound to quickSearchPhoneNumber not reproduced: autocomplete, onfocus -->
      <!-- TODO(widget): call bound to patientController.quickSearchPatientLongPhoneNumber not emitted: endpoint_not_available -->
      <!-- TODO(widget): call bound to patientController.quickSearchNewPatient not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to patientController.quickSearchPatientList not emitted: endpoint_not_available -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="title" formControlName="title">
        <option [ngValue]="null">Select Title</option>
        @for (item of titleOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to title not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="name" type="text" formControlName="name" class="form-control" placeholder="Patient Name" />
      <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="sex" formControlName="sex">
        <option [ngValue]="null">Select Gender</option>
        @for (item of sexOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to sex not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="ageYearsComponent" type="text" formControlName="ageYearsComponent" (keyup)="ajax_ageYearsComponent_keyup()" class="form-control" placeholder="Years" />
      <!-- TODO(widget-attributes): attributes bound to ageYearsComponent not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="ageMonthsComponent" type="text" formControlName="ageMonthsComponent" (keyup)="ajax_ageMonthsComponent_keyup()" class="form-control" placeholder="Months" />
      <!-- TODO(widget-attributes): attributes bound to ageMonthsComponent not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="ageDaysComponent" type="text" formControlName="ageDaysComponent" (keyup)="ajax_ageDaysComponent_keyup()" class="form-control" placeholder="Days" />
      <!-- TODO(widget-attributes): attributes bound to ageDaysComponent not reproduced: autocomplete -->
      <!-- TODO(widget): p:datePicker bound to dob not emitted: widget_type_unproven (inputStyleClass, monthNavigator, placeholder, yearNavigator) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="mobileNumberStringTransient" type="text" formControlName="mobileNumberStringTransient" class="form-control" placeholder="Mobile Number" />
      <!-- TODO(widget-attributes): attributes bound to mobileNumberStringTransient not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="phoneNumberStringTransient" type="text" formControlName="phoneNumberStringTransient" class="form-control" placeholder="Phone Number" />
      <!-- TODO(widget-attributes): attributes bound to phoneNumberStringTransient not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="email" type="text" formControlName="email" class="form-control" placeholder="Email" />
      <!-- TODO(widget-attributes): attributes bound to email not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="nic" type="text" formControlName="nic" class="form-control" placeholder="National ID Number" />
      <!-- TODO(widget-attributes): attributes bound to nic not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="address" type="text" formControlName="address" class="form-control" placeholder="Address" />
      <!-- TODO(widget-attributes): attributes bound to address not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="area" type="text" autocomplete="off" placeholder="Search Area" [value]="label_area()" (input)="suggest_area($any($event.target).value)" (blur)="blur_area()" />
      <ul role="listbox" [hidden]="suggestions_area().length === 0">@for (suggestion of suggestions_area(); track suggestion['value']) {<li role="option" (mousedown)="pick_area(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(widget-attributes): attributes bound to area not reproduced: class, inputStyleClass -->
      <label class="mx-3">Name</label>
      <label class="mx-3"> : </label>
      <!-- TODO(widget): output bound to retailSaleForCashierNativeSqlController.patient.person.nameWithTitle not emitted: endpoint_not_available -->
      <label class="mx-3">Gender</label>
      <label class="mx-3"> : </label>
      <!-- TODO(widget): output bound to retailSaleForCashierNativeSqlController.patient.person.sex not emitted: endpoint_not_available -->
      <label class="mx-3">Mobile No.</label>
      <label class="mx-3"> : </label>
      <!-- TODO(widget): output bound to retailSaleForCashierNativeSqlController.patient.person.mobile not emitted: endpoint_not_available -->
      <label class="mx-3">Phone No.</label>
      <label class="mx-3"> : </label>
      <!-- TODO(widget): output bound to retailSaleForCashierNativeSqlController.patient.person.phone not emitted: endpoint_not_available -->
      <label class="mx-3">NIC</label>
      <label class="mx-3"> : </label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentMethod" formControlName="paymentMethod">
        @for (item of paymentMethodsForPharmacyBillingOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to paymentMethod not reproduced: validation_message:requiredMessage -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentScheme" formControlName="paymentScheme">
        @for (item of itemsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to paymentScheme not reproduced: validation_message:requiredMessage -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="institution" type="text" formControlName="institution" placeholder="Company" />
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: class, inputStyleClass, validation_message:requiredMessage -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="referralNo" type="text" formControlName="referralNo" placeholder="Policy NO" />
      <!-- TODO(widget-attributes): attributes bound to referralNo not reproduced: validation_message:requiredMessage -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="referenceNo" type="text" formControlName="referenceNo" placeholder="Reference NO" />
      <!-- TODO(widget-attributes): attributes bound to referenceNo not reproduced: validation_message:requiredMessage -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="comment" type="text" formControlName="comment" placeholder="Memo" />
      <!-- TODO(widget-attributes): attributes bound to comment not reproduced: validation_message:requiredMessage -->
      <!-- TODO(widget): p:autoComplete bound to toStaff not emitted: entity_converter_not_proven:source_shape -->
      <!-- TODO(widget): p:autoComplete bound to toStaff not emitted: entity_converter_not_proven:source_shape -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentScheme" formControlName="paymentScheme">
        <option [ngValue]="null">Discount Scheme</option>
        @for (item of paymentSchemesForPharmacyOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to paymentScheme not reproduced: class -->
      <label>Referring Doctor</label>
      <!-- TODO(widget): p:autoComplete bound to referredBy not emitted: entity_converter_not_proven:source_shape -->
      <label>Comments</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="comment" formControlName="comment" class="w-100 mx-4"></textarea>
      <label>Total</label>
      <span>{{ displayValues.total }}</span>
      <label>Discount</label>
      <span>{{ displayValues.discount }}</span>
      <label>Net Total</label>
      <span>{{ displayValues.netTotal }}</span>
      <label>Tendered</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="cashPaid" type="text" formControlName="cashPaid" class="form-control text-end" />
      <!-- TODO(widget-attributes): attributes bound to cashPaid not reproduced: accesskey, autocomplete, onfocus -->
      <label>Balance</label>
      <span>{{ displayValues.balance }}</span>
      <button type="button" (click)="resetAll()" [disabled]="submitting()">New Sale</button>
      <!-- TODO(widget): p:dialog bound to  not emitted: dialog_attributes_unsupported:rendered -->
      <button type="button" routerLink="/pharmacy-bill-retail-sale-for-cashier-native">pharmacy-bill-retail-sale-for-cashier-native</button>
      <button type="button" routerLink="/pharmacy-pharmacy-search-sale-pre-bill">pharmacy-pharmacy-search-sale-pre-bill</button>
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;retailSaleForCashierNativeSqlController.handleSelect&#125; update=txtQty txtRate focusQty) bound to retailSaleForCashierNativeSqlController.stockDto: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=query process=acStock) bound to retailSaleForCashierNativeSqlController.stockDto: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;retailSaleForCashierNativeSqlController.calculateBillItemListner&#125; process=acStock txtQty update=txtRate txtVal) bound to intQty: ajax_update_target_static:txtVal -->
      <!-- TODO(p:ajax event=blur listener=#&#123;retailSaleForCashierNativeSqlController.calculateBillItemListner&#125; process=acStock txtQty update=txtRate txtVal) bound to intQty: ajax_update_target_static:txtVal -->
      <!-- TODO(p:commandButton accesskey=a event=action process=&#64;this acStock txtQty focusForAcIx update=:#&#123;p:resolveFirstComponentWithId(&#39;netTotal&#39;, view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;dis&#39;, view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;total&#39;, view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;panelBillDetails&#39;, view).clientId&#125; tblBillItem txtRate txtQty acStock focusItem :#&#123;p:resolveFirstComponentWithId(&#39;panelError&#39;, view).clientId&#125;) bound to retailSaleForCashierNativeSqlController.addBillItem: ajax_attribute_unsupported:accesskey -->
      <!-- TODO(p:ajax event=rowEdit listener=#&#123;retailSaleForCashierNativeSqlController.onEdit&#125; update=&#64;this :#&#123;p:resolveFirstComponentWithId(&#39;panelBillDetails&#39;, view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;panelError&#39;, view).clientId&#125;) bound to retailSaleForCashierNativeSqlController.billItemDataList: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowEditCancel listener=#&#123;retailSaleForCashierNativeSqlController.onEditCancel&#125; update=&#64;this :#&#123;p:resolveFirstComponentWithId(&#39;panelBillDetails&#39;, view).clientId&#125;) bound to retailSaleForCashierNativeSqlController.billItemDataList: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;substituteDialog&#39;).show(); process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;substituteDlg&#39;,view).clientId&#125;) bound to retailSaleForCashierNativeSqlController.prepareSubstitute: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;substituteDlg&#39; -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action process=btnQtyX2 update=tblBillItem :#&#123;p:resolveFirstComponentWithId(&#39;panelBillDetails&#39;, view).clientId&#125;) bound to offset:28244: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action process=btnQtyHalf update=tblBillItem :#&#123;p:resolveFirstComponentWithId(&#39;panelBillDetails&#39;, view).clientId&#125;) bound to offset:29065: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-danger event=action process=btnDelete update=tblBillItem :#&#123;p:resolveFirstComponentWithId(&#39;panelBillDetails&#39;, view).clientId&#125;) bound to retailSaleForCashierNativeSqlController.removeBillItem: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-secondary m-1 event=action process=btnAllQtyX2 update=tblBillItem :#&#123;p:resolveFirstComponentWithId(&#39;panelBillDetails&#39;, view).clientId&#125;) bound to retailSaleForCashierNativeSqlController.multiplyAllQuantitiesByTwo: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-secondary m-1 event=action process=btnAllQtyHalf update=tblBillItem :#&#123;p:resolveFirstComponentWithId(&#39;panelBillDetails&#39;, view).clientId&#125;) bound to retailSaleForCashierNativeSqlController.divideAllQuantitiesByHalf: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;substituteDialog&#39;).hide(); process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;tblBillItem&#39;, view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;panelBillDetails&#39;, view).clientId&#125;) bound to retailSaleForCashierNativeSqlController.replaceSelectedSubstitute: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;tblBillItem&#39; -->
      <!-- TODO(p:ajax event= process=&#64;this update=viewPatient editPatient btnDone) bound to retailSaleForCashierNativeSqlController.patientDetailsEditable: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton alt=Save Patient Details class=ui-button-success event=action update=:#&#123;p:resolveFirstComponentWithId(&#39;panelPatient&#39;, view).clientId&#125;) bound to patientController.saveSelected: ajax_attribute_unsupported:alt -->
      <!-- TODO(p:commandButton event=action process=btnSearchbyPhoneNo txtQuickSearchPhoneNumber update=panelPatient selectPatient editPatient viewPatient panelPayment panelBillDetails :#&#123;p:resolveFirstComponentWithId(&#39;tblBillItem&#39;, view).clientId&#125;) bound to patientController.quickSearchPatientLongPhoneNumber: ajax_process_target_unresolved:btnSearchbyPhoneNo -->
      <!-- TODO(p:commandButton event=action process=btnAddNewPatient update=panelPatient selectPatient editPatient viewPatient panelPayment panelBillDetails :#&#123;p:resolveFirstComponentWithId(&#39;tblBillItem&#39;, view).clientId&#125;) bound to patientController.quickSearchNewPatient: ajax_process_target_unresolved:btnAddNewPatient -->
      <!-- TODO(p:commandButton event=action process=btnSelectPt update=:#&#123;p:resolveFirstComponentWithId(&#39;panelPatient&#39;, view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;panelPayment&#39;, view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;panelBillDetails&#39;, view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;tblBillItem&#39;, view).clientId&#125;) bound to patientController.selectQuickOneFromQuickSearchPatient: ajax_process_target_unresolved:btnSelectPt -->
      <!-- TODO(p:ajax event=change process=cmbTitle update=cmbSex) bound to title: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=dateSelect process=&#64;this update=year month day) bound to retailSaleForCashierNativeSqlController.patient.person.dob: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change listener=#&#123;retailSaleForCashierNativeSqlController.listnerForPaymentMethodChange()&#125; process=&#64;this cmbPs cmbPaymentScheme update=panelBillDetails panelPaymentDetails :#&#123;p:resolveFirstComponentWithId(&#39;tblBillItem&#39;, view).clientId&#125;) bound to paymentMethod: ajax_process_search_expression:&#64;this cmbPs cmbPaymentScheme -->
      <!-- TODO(p:ajax event=change listener=#&#123;retailSaleForCashierNativeSqlController.listnerForPaymentMethodChange()&#125; process=&#64;this pay update=panelBillDetails panelPaymentDetails :#&#123;p:resolveFirstComponentWithId(&#39;tblBillItem&#39;, view).clientId&#125;) bound to paymentScheme: ajax_process_search_expression:&#64;this pay -->
      <!-- TODO(f:ajax event=itemSelect listener=#&#123;retailSaleForCashierNativeSqlController.calTotal()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;panelBillDetails&#39;, view).clientId&#125;) bound to institution: ajax_event_unsupported:itemSelect -->
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;retailSaleForCashierNativeSqlController.calTotal()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;panelBillDetails&#39;, view).clientId&#125;) bound to retailSaleForCashierNativeSqlController.toStaff: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;retailSaleForCashierNativeSqlController.calTotal()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;panelBillDetails&#39;, view).clientId&#125;) bound to retailSaleForCashierNativeSqlController.toStaff: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change listener=#&#123;retailSaleForCashierNativeSqlController.listnerForPaymentMethodChange()&#125; process=&#64;this pay update=panelBillDetails panelPaymentDetails :#&#123;p:resolveFirstComponentWithId(&#39;tblBillItem&#39;, view).clientId&#125;) bound to paymentScheme: ajax_process_search_expression:&#64;this pay -->
      <!-- TODO(p:ajax event=keyup process=total dis netTotal paid update=balance netTotal) bound to cashPaid: ajax_process_target_unresolved:total -->
      <!-- TODO(p:commandButton class=ui-button-secondary mx-1 event=action onclick=PF(&#39;saleForCashierNativeConfigDialog&#39;).show();) bound to offset:83740: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary mx-1 event=action onclick=PF(&#39;saleForCashierNativeConfigDialog&#39;).show();) bound to offset:83740: ajax_script_not_carried:onclick -->
      <!-- TODO(p:ajax event=open listener=#&#123;pharmacyConfigController.loadCurrentConfig&#125; update=saleForCashierNativeConfigForm) bound to offset:92301: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;saleForCashierNativeConfigDialog&#39;).hide(); return false;) bound to offset:95582: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;saleForCashierNativeConfigDialog&#39;).hide(); return false;) bound to offset:95582: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class PharmacyBillRetailSaleForCashierNativeComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly titleOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly sexOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly paymentMethodsForPharmacyBillingOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly itemsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly paymentSchemesForPharmacyOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { total: number; discount: number; netTotal: number; balance: number } = { total: 0, discount: 0, netTotal: 0, balance: 0 };
  // TODO(duplicate_control): comment is bound by widgets of different kind or type (text(readonly=false):string:-:disabled=false / TextArea:string:-:disabled=false); the first defines the form control
  protected readonly form = this.fb.nonNullable.group({
    intQty: [0],
    quickSearchPhoneNumber: [''],
    title: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    name: [''],
    sex: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    ageYearsComponent: [0],
    ageMonthsComponent: [0],
    ageDaysComponent: [0],
    mobileNumberStringTransient: [''],
    phoneNumberStringTransient: [''],
    email: [''],
    nic: [''],
    address: [''],
    area: [''],
    paymentMethod: [null, [Validators.required]], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    paymentScheme: [null, [Validators.required]], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    institution: ['', [Validators.required]],
    referralNo: ['', [Validators.required]],
    referenceNo: ['', [Validators.required]],
    comment: ['', [Validators.required]],
    cashPaid: [0],
  });


  protected opdBillController: { title: Record<string, string>[]; sex: Record<string, string>[] } = { title: [], sex: [] };

  protected patientController: { quickSearchPhoneNumber: string | null } = { quickSearchPhoneNumber: null };

  protected paymentSchemeController: { items: Record<string, string>[]; paymentSchemesForPharmacy: Record<string, string>[] } = { items: [], paymentSchemesForPharmacy: [] };

  protected retailSaleForCashierNativeSqlController: { intQty: number | null; billItem: RetailSaleForCashierNativeSqlControllerBillItemView | null; itemDataForSubstitution: RetailSaleForCashierNativeSqlControllerItemDataForSubstitutionView | null; patientDetailsEditable: boolean | null; paymentMethod: PaymentMethod | null; comment: string | null; cashPaid: number | null; balance: number | null; billItemDataList: RetailSaleForCashierNativeSqlControllerBillItemDataListView[] } = { intQty: null, billItem: null, itemDataForSubstitution: null, patientDetailsEditable: null, paymentMethod: null, comment: null, cashPaid: null, balance: null, billItemDataList: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    private readonly areaControllerApi: AreaControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly opdBillControllerApi: OpdBillControllerApi,
    private readonly patientControllerApi: PatientControllerApi,
    private readonly paymentSchemeControllerApi: PaymentSchemeControllerApi,
    private readonly retailSaleForCashierNativeSqlControllerApi: RetailSaleForCashierNativeSqlControllerApi,
    private readonly searchControllerApi: SearchControllerApi,
  ) {}
  // TODO(nav): outcome "/pharmacy/pharmacy_search_sale_pre_bill?faces-redirect=true" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/pharmacy/pharmacy_bill_retail_sale_for_cashier_native.xhtml@5674)
  // TODO(nav): outcome "pharmacy_bill_retail_sale_for_cashier_native" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/pharmacy/pharmacy_bill_retail_sale_for_cashier_native.xhtml@7558)
  // TODO(nav): outcome "/admin/page_configuration_view?faces-redirect=true" -> /page-configuration-view; action method navigateToPageAdmin(literal): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/pharmacy/pharmacy_bill_retail_sale_for_cashier_native.xhtml)
  // TODO(nav): outcome (none) unresolved: action_method_return_type_not_string; action method saveSelected(path): argument binding unproven, no call emitted (source: src/main/webapp/pharmacy/pharmacy_bill_retail_sale_for_cashier_native.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-pharmacy-bill-retail-sale-for-cashier-native-xhtml');
    this.retailSaleForCashierNativeSqlControllerApi.getIntQty().subscribe({
      next: (value) => { this.retailSaleForCashierNativeSqlController.intQty = value; /* TODO(read): scalar_control_not_proven: retailSaleForCashierNativeSqlController.intQty */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('retailSaleForCashierNativeSqlController.intQty', error); },
    });
    this.retailSaleForCashierNativeSqlControllerApi.getBillItem().subscribe({
      next: (value) => { this.retailSaleForCashierNativeSqlController.billItem = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('retailSaleForCashierNativeSqlController.billItem', error); },
    });
    this.retailSaleForCashierNativeSqlControllerApi.getItemDataForSubstitution().subscribe({
      next: (value) => { this.retailSaleForCashierNativeSqlController.itemDataForSubstitution = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('retailSaleForCashierNativeSqlController.itemDataForSubstitution', error); },
    });
    this.retailSaleForCashierNativeSqlControllerApi.getPatientDetailsEditable().subscribe({
      next: (value) => { this.retailSaleForCashierNativeSqlController.patientDetailsEditable = value; /* TODO(read): scalar_control_not_proven: retailSaleForCashierNativeSqlController.patientDetailsEditable */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('retailSaleForCashierNativeSqlController.patientDetailsEditable', error); },
    });
    this.patientControllerApi.getQuickSearchPhoneNumber().subscribe({
      next: (value) => { this.patientController.quickSearchPhoneNumber = value; if (value != null) { this.form.patchValue({ quickSearchPhoneNumber: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientController.quickSearchPhoneNumber', error); },
    });
    this.opdBillControllerApi.getTitle().subscribe({
      next: (value) => { this.opdBillController.title = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('opdBillController.title', error); },
    });
    this.opdBillControllerApi.getSex().subscribe({
      next: (value) => { this.opdBillController.sex = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('opdBillController.sex', error); },
    });
    this.retailSaleForCashierNativeSqlControllerApi.getPaymentMethod().subscribe({
      next: (value) => { this.retailSaleForCashierNativeSqlController.paymentMethod = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('retailSaleForCashierNativeSqlController.paymentMethod', error); },
    });
    this.paymentSchemeControllerApi.getItems().subscribe({
      next: (value) => { this.paymentSchemeController.items = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('paymentSchemeController.items', error); },
    });
    this.paymentSchemeControllerApi.getPaymentSchemesForPharmacy().subscribe({
      next: (value) => { this.paymentSchemeController.paymentSchemesForPharmacy = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('paymentSchemeController.paymentSchemesForPharmacy', error); },
    });
    this.retailSaleForCashierNativeSqlControllerApi.getComment().subscribe({
      next: (value) => { this.retailSaleForCashierNativeSqlController.comment = value; if (value != null) { this.form.patchValue({ comment: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('retailSaleForCashierNativeSqlController.comment', error); },
    });
    this.retailSaleForCashierNativeSqlControllerApi.getCashPaid().subscribe({
      next: (value) => { this.retailSaleForCashierNativeSqlController.cashPaid = value; /* TODO(read): scalar_control_not_proven: retailSaleForCashierNativeSqlController.cashPaid */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('retailSaleForCashierNativeSqlController.cashPaid', error); },
    });
    this.retailSaleForCashierNativeSqlControllerApi.getBalance().subscribe({
      next: (value) => { this.retailSaleForCashierNativeSqlController.balance = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('retailSaleForCashierNativeSqlController.balance', error); },
    });
    this.retailSaleForCashierNativeSqlControllerApi.getBillItemDataList().subscribe({
      next: (value) => { this.retailSaleForCashierNativeSqlController.billItemDataList = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('retailSaleForCashierNativeSqlController.billItemDataList', error); },
    });
    this.opdBillControllerApi.getTitle().subscribe({
      next: (value) => { this.titleOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('opdBillController.title items', error); },
    });
    this.opdBillControllerApi.getSex().subscribe({
      next: (value) => { this.sexOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('opdBillController.sex items', error); },
    });
    this.enumControllerApi.getPaymentMethodsForPharmacyBilling$1().subscribe({
      next: (value) => { this.paymentMethodsForPharmacyBillingOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForPharmacyBilling~1 items', error); },
    });
    this.paymentSchemeControllerApi.getItems().subscribe({
      next: (value) => { this.itemsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('paymentSchemeController.items items', error); },
    });
    this.paymentSchemeControllerApi.getPaymentSchemesForPharmacy().subscribe({
      next: (value) => { this.paymentSchemesForPharmacyOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('paymentSchemeController.paymentSchemesForPharmacy items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('paymentMethod', this.paymentMethodsForPharmacyBillingOptions(), (item) => item.value);
    this.defaultFirstOption('paymentScheme', this.itemsOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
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

  protected navigateToManagePharmacyTokens(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: tokenController.navigateToManagePharmacyTokens
    // business logic not yet extracted for navigateToManagePharmacyTokens — see eir::uir's module docs
    console.warn("navigateToManagePharmacyTokens: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /pharmacy-tokens; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/pharmacy/pharmacy_bill_retail_sale_for_cashier_native.xhtml)
    this.submitting.set(false);
  }

  protected settleBillWithPay(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: retailSaleForCashierNativeSqlController.settleBillWithPay
    // business logic not yet extracted for settleBillWithPay — see eir::uir's module docs
    console.warn("settleBillWithPay: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/pharmacy/pharmacy_bill_retail_sale_for_cashier_native.xhtml)
    this.submitting.set(false);
  }

  protected resetAll(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: retailSaleForCashierNativeSqlController.resetAll
    // business logic not yet extracted for resetAll — see eir::uir's module docs
    console.warn("resetAll: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addBillItem(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: retailSaleForCashierNativeSqlController.addBillItem
    // business logic not yet extracted for addBillItem — see eir::uir's module docs
    console.warn("addBillItem: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_intQty_keyup(): void {
    if (this.form.controls['intQty'].invalid) {
      this.form.controls['intQty'].markAsTouched();
      return;
    }
    // TODO(p:ajax): multiple_form_properties
  }

  protected ajax_intQty_blur(): void {
    if (this.form.controls['intQty'].invalid) {
      this.form.controls['intQty'].markAsTouched();
      return;
    }
    // TODO(p:ajax): multiple_form_properties
  }

  protected ajax_ageYearsComponent_keyup(): void {
    if (this.form.controls['ageYearsComponent'].invalid) {
      this.form.controls['ageYearsComponent'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_not_available for retailSaleForCashierNativeSqlController.calculateDobFromAge
  }

  protected ajax_ageMonthsComponent_keyup(): void {
    if (this.form.controls['ageMonthsComponent'].invalid) {
      this.form.controls['ageMonthsComponent'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_not_available for retailSaleForCashierNativeSqlController.calculateDobFromAge
  }

  protected ajax_ageDaysComponent_keyup(): void {
    if (this.form.controls['ageDaysComponent'].invalid) {
      this.form.controls['ageDaysComponent'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_not_available for retailSaleForCashierNativeSqlController.calculateDobFromAge
  }

  protected show_findAMP(): void {
    (document.getElementById('dlg_findAMP') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_findAMP(): void {
    (document.getElementById('dlg_findAMP') as HTMLDialogElement | null)?.close();
  }

  protected show_substituteDialog(): void {
    (document.getElementById('dlg_substituteDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_substituteDialog(): void {
    (document.getElementById('dlg_substituteDialog') as HTMLDialogElement | null)?.close();
  }

  protected readonly suggestions_area = signal<readonly Record<string, string>[]>([]);
  protected readonly label_area = signal<string>('');

  protected suggest_area(text: string): void {
    this.label_area.set(text);
    this.form.get('area')?.setValue('');
    if (text.length < 1) {
      this.suggestions_area.set([]);
      return;
    }
    this.areaControllerApi.getCompleteArea({ query: text }).subscribe({
      next: (list) => this.suggestions_area.set(list ?? []),
      error: (error: unknown) => console.error('completeArea', error),
    });
  }

  protected pick_area(suggestion: Record<string, string>): void {
    this.label_area.set(suggestion['label']);
    this.form.get('area')?.setValue(suggestion['value']);
    this.suggestions_area.set([]);
  }

  protected blur_area(): void {
    this.suggestions_area.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('area')?.value === '') {
      this.label_area.set('');
    }
  }
}
