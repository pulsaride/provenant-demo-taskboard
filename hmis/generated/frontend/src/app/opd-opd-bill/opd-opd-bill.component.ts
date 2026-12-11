import { ChangeDetectionStrategy, Component, OnInit, OnDestroy } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { ConversationContext } from '../api/conversation';
import { AreaControllerApi } from '../api/area-controller.api';
import { BookingControllerViewScopeApi } from '../api/booking-controller-view-scope.api';
import { ConfigOptionControllerApi } from '../api/config-option-controller.api';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { NavigationControllerApi } from '../api/navigation-controller.api';
import { OpdBillControllerApi } from '../api/opd-bill-controller.api';
import { PatientControllerApi } from '../api/patient-controller.api';
import { PaymentSchemeControllerApi } from '../api/payment-scheme-controller.api';
import { Priority } from '../api/models';

@Component({
  selector: 'app-opd-opd-bill',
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
      <button type="button" (click)="navigateToChannelBookingFromMenuByDate()" [disabled]="submitting()">navigateToChannelBookingFromMenuByDate</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <button type="button" (click)="navigateToNewOpdBill()" [disabled]="submitting()">New OPD Bill</button>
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
      <!-- TODO(widget-attributes): attributes bound to title not reproduced: class, validation_message:requiredMessage -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="name" type="text" formControlName="name" class="form-control" placeholder="Enter the Name of the patient" />
      <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete, child:c:if, validation_message:requiredMessage, validation_message:validatorMessage -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="sex" formControlName="sex">
        <option [ngValue]="null">Select Gender</option>
        @for (item of sexOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to sex not reproduced: class, validation_message:requiredMessage -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="ageYearsComponent" type="text" formControlName="ageYearsComponent" class="form-control" placeholder="Years" />
      <!-- TODO(widget-attributes): attributes bound to ageYearsComponent not reproduced: autocomplete, onfocus -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="ageMonthsComponent" type="text" formControlName="ageMonthsComponent" class="form-control" placeholder="Months" />
      <!-- TODO(widget-attributes): attributes bound to ageMonthsComponent not reproduced: autocomplete, onfocus -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="ageDaysComponent" type="text" formControlName="ageDaysComponent" class="form-control" placeholder="Days" />
      <!-- TODO(widget-attributes): attributes bound to ageDaysComponent not reproduced: autocomplete, onfocus -->
      <!-- TODO(widget): p:datePicker bound to dob not emitted: widget_type_unproven (inputStyleClass, monthNavigator, placeholder, yearNavigator) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="mobileNumberStringTransient" type="text" formControlName="mobileNumberStringTransient" class="form-control" placeholder="Mobile Number" />
      <!-- TODO(widget-attributes): attributes bound to mobileNumberStringTransient not reproduced: autocomplete, child:c:if, validation_message:requiredMessage, validation_message:validatorMessage -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="phoneNumberStringTransient" type="text" formControlName="phoneNumberStringTransient" class="form-control" placeholder="Phone Number" />
      <!-- TODO(widget-attributes): attributes bound to phoneNumberStringTransient not reproduced: autocomplete, child:c:if, validation_message:requiredMessage, validation_message:validatorMessage -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="email" type="text" formControlName="email" class="form-control" placeholder="Enter Email here" />
      <!-- TODO(widget-attributes): attributes bound to email not reproduced: autocomplete, child:c:if, validation_message:requiredMessage -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="nic" type="text" formControlName="nic" class="form-control" placeholder="National ID Number" />
      <!-- TODO(widget-attributes): attributes bound to nic not reproduced: autocomplete, validation_message:requiredMessage -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="address" type="text" formControlName="address" class="form-control" placeholder="Address" />
      <!-- TODO(widget-attributes): attributes bound to address not reproduced: autocomplete, validation_message:requiredMessage -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="foreigner" type="checkbox" formControlName="foreigner" />
      @if (form.get('foreigner')?.value) {<label for="foreigner">Patient is Forigner</label>} @else {<label for="foreigner">Patient is Local</label>}
      <!-- TODO(widget-attributes): attributes bound to foreigner not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="area" type="text" autocomplete="off" placeholder="Search &amp; Select Area" [value]="label_area()" (input)="suggest_area($any($event.target).value)" (blur)="blur_area()" />
      <ul role="listbox" [hidden]="suggestions_area().length === 0">@for (suggestion of suggestions_area(); track suggestion['value']) {<li role="option" (mousedown)="pick_area(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(widget-attributes): attributes bound to area not reproduced: class, inputStyleClass, validation_message:requiredMessage -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="specificStatus" formControlName="specificStatus">
        @for (item of allPatientSpecificLabelsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to specificStatus not reproduced: class, title -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="specificStatusComment" type="text" formControlName="specificStatusComment" class="form-control" placeholder="Comment for Patient Specific Status" />
      <label class="mx-3"> : </label>
      <!-- TODO(widget): p:badge bound to specificStatus not emitted: widget_not_proven -->
      <span>{{ displayValues.nameWithTitle }}</span>
      <label class="mx-3">Gender </label>
      <label class="mx-3"> : </label>
      <!-- TODO(widget): output bound to opdBillController.patient.person.sex not emitted: endpoint_not_available -->
      <label class="mx-3">Date of Birth </label>
      <label class="mx-3"> : </label>
      <!-- TODO(widget): output bound to opdBillController.patient.person.dob not emitted: endpoint_not_available -->
      <label class="mx-3">Age </label>
      <label class="mx-3"> : </label>
      <!-- TODO(widget): output bound to opdBillController.patient.person.ageAsString not emitted: endpoint_not_available -->
      <label class="mx-3">Mobile No. </label>
      <label class="mx-3"> : </label>
      <!-- TODO(widget): output bound to opdBillController.patient.person.mobile not emitted: endpoint_not_available -->
      <label class="mx-3">Phone No. </label>
      <label class="mx-3"> : </label>
      <!-- TODO(widget): output bound to opdBillController.patient.person.phone not emitted: endpoint_not_available -->
      <label class="mx-3">Email </label>
      <label class="mx-3"> : </label>
      <label class="mx-3">National ID No. </label>
      <label class="mx-3"> : </label>
      <label class="mx-3">Address </label>
      <label class="mx-3"> : </label>
      <!-- TODO(widget): output bound to opdBillController.patient.person.address not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:badge bound to label not emitted: widget_not_proven -->
      <label class="mx-3">Area </label>
      <label class="mx-3"> : </label>
      <!-- TODO(widget): output bound to opdBillController.patient.person.area.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to opdBillController.patient.person.membershipScheme.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to opdBillController.patient.person.membershipScheme.paymentScheme.name not emitted: endpoint_not_available -->
      <label class="mt-2">Local Number :</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="localNumber" type="text" formControlName="localNumber" class="my-1 w-100" placeholder="Local Number" />
      <!-- TODO(widget): ui:repeat bound to opdBillController.opdItemDepartments not emitted: repeat_source_unproven -->
      <!-- TODO(widget): p:selectOneListbox bound to itemLight not emitted: widget_not_proven -->
      <!-- TODO(widget): p:inputText bound to currentBillItemQty not emitted: converter_number_unsupported (child:f:convertNumber) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="currentBillItemPriority" formControlName="currentBillItemPriority">
        @for (item of prioritiesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to currentBillItemPriority not reproduced: child:p:column, class, var -->
      <button type="button" (click)="addToBill()" [disabled]="submitting()">Add</button>
      <label class="form-label">Schedule</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="sessionDate" type="text" formControlName="sessionDate" />
      <!-- TODO(widget-attributes): attributes bound to sessionDate not reproduced: class, inputStyleClass, pattern -->
      <dialog id="dlg_dlgSessions">
        <header>Session</header>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="sessionDate" type="text" formControlName="sessionDate" />
        <!-- TODO(widget-attributes): attributes bound to sessionDate not reproduced: mode, pattern -->
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="department" formControlName="department">
          <option [ngValue]="null">Select Department</option>
          @for (item of labsOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
      <!-- TODO(widget): p:dataTable bound to opdBillController.billSessions not emitted: endpoint_not_available -->
        <button type="button" (click)="hide_dlgSessions()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:closeOnEscape -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <button type="button" (click)="fillDepartmentOpdItems()" [disabled]="submitting()">Refresh</button>
      <!-- TODO(widget): p:dataTable bound to opdBillController.lstBillEntries not emitted: table_attributes_unsupported (column:class, column:headerText) -->
      <!-- TODO(widget): ui:repeat bound to opdBillController.billFeeBundleEntrys not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to opdBillController.lstBillComponents not emitted: endpoint_not_available -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentMethod" formControlName="paymentMethod">
        @for (item of paymentMethodsForOpdBillingOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to paymentMethod not reproduced: class -->
      <button type="button" (click)="settleOpdBill()" [disabled]="submitting()">Settle</button>
      <button type="button" (click)="navigateToSearchPatients()" [disabled]="submitting()">Lookup</button>
      <button type="button" (click)="navigateToOpdPatientProfile()" [disabled]="submitting()">Profile</button>
      <!-- TODO(widget): f:setPropertyActionListener bound to patient not emitted: widget_not_proven -->
      <!-- TODO(widget): p:autoComplete bound to toStaff not emitted: entity_converter_not_proven:source_shape -->
      <!-- TODO(widget): p:autoComplete bound to toStaff not emitted: entity_converter_not_proven:source_shape -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentScheme" formControlName="paymentScheme">
        <option [ngValue]="null">Select Discount Scheme</option>
        @for (item of paymentSchemesForOPDOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to paymentScheme not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentScheme" formControlName="paymentScheme">
        <!-- TODO(options): not emitted: literal_value_type_unproven -->
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to paymentScheme not reproduced: child:p:column, class, filter, filterMatchMode, height, var -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="comment" type="text" formControlName="comment" class="w-100" placeholder="Comments" />
      <button type="button" (click)="markAsForeigner()" [disabled]="submitting()">Mark Foreigner</button>
      <button type="button" (click)="markAsLocal()" [disabled]="submitting()">Mark Local</button>
      <span>{{ displayValues.total }}</span>
      <span>{{ displayValues.discount }}</span>
      <span>{{ displayValues.netTotal }}</span>
      <span>{{ displayValues.vat }}</span>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="strTenderedValue" type="text" formControlName="strTenderedValue" class="h5" />
      <!-- TODO(widget-attributes): attributes bound to strTenderedValue not reproduced: autocomplete, onfocus -->
      <span>{{ displayValues.cashBalance }}</span>
      <!-- TODO(widget): p:selectOneListbox bound to selectedCurrentlyWorkingStaff not emitted: widget_not_proven -->
      <!-- TODO(widget): p:autoComplete bound to referredByInstitution not emitted: widget_attributes_unsupported (scrollHeight) -->
      <button type="button" (click)="prepareAdd()" [disabled]="submitting()">&#160;(+)</button>
      <dialog id="dlg_dlg">
        <header>Add New Doctor</header>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="title" formControlName="title">
          <option [ngValue]="null">Select Title</option>
          @for (item of titleOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget-attributes): attributes bound to title not reproduced: class -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="name" type="text" formControlName="name" />
        <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="phone" type="text" formControlName="phone" />
        <!-- TODO(widget-attributes): attributes bound to phone not reproduced: autocomplete -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="fax" type="text" formControlName="fax" />
        <!-- TODO(widget-attributes): attributes bound to fax not reproduced: autocomplete -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="mobile" type="text" formControlName="mobile" />
        <!-- TODO(widget-attributes): attributes bound to mobile not reproduced: autocomplete -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="address" type="text" formControlName="address" />
        <!-- TODO(widget-attributes): attributes bound to address not reproduced: autocomplete -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="code" type="text" formControlName="code" />
        <!-- TODO(widget-attributes): attributes bound to code not reproduced: autocomplete -->
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="speciality" formControlName="speciality">
          <option [ngValue]="null">Please select a speciality</option>
          <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
        </select>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="registration" type="text" formControlName="registration" />
        <!-- TODO(widget-attributes): attributes bound to registration not reproduced: autocomplete -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="qualification" type="text" formControlName="qualification" />
        <!-- TODO(widget-attributes): attributes bound to qualification not reproduced: autocomplete -->
        <button type="button" (click)="saveSelected()" [disabled]="submitting()">Add New</button>
        <button type="button" (click)="hide_dlg()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:class -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:showEffect -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <!-- TODO(widget): p:autoComplete bound to referredBy not emitted: entity_converter_not_proven:source_shape (scrollHeight) -->
      <button type="button" (click)="changeBillDoctorByReferral()" [disabled]="submitting()">changeBillDoctorByReferral</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <label>Centre</label>
      <button type="button" (click)="navigateToCollectingCenter()" [disabled]="submitting()">&#160;(+)</button>
      <button type="button" (click)="prepareAdd()" [disabled]="submitting()">&#160;(+)</button>
      <!-- TODO(widget): p:autoComplete bound to collectingCentre not emitted: widget_attributes_unsupported (scrollHeight) -->
      <label>Indication</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="indication" formControlName="indication" class="w-100"></textarea>
      <!-- TODO(p:commandButton event=action process=btnNavigateToChannelBookingByDates update=&#64;all) bound to bookingControllerViewScope.navigateToChannelBookingFromMenuByDate: ajax_process_target_unresolved:btnNavigateToChannelBookingByDates -->
      <!-- TODO(p:ajax event= process=&#64;this update=viewPatient editPatient btnDone edit) bound to opdBillController.patientDetailsEditable: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton alt=Save Patient Details class=ui-button-success event=action process=btnDone editPatient update=:#&#123;p:resolveFirstComponentWithId(&#39;ptImp&#39;,view).clientId&#125; msg) bound to patientController.saveSelected: ajax_attribute_unsupported:alt -->
      <!-- TODO(p:commandButton event=action process=btnSearchbyPhoneNo txtQuickSearchPhoneNumber update=ptImp selectPatient editPatient viewPatient payment paymentDetails pBillDetails msg) bound to patientController.quickSearchPatientLongPhoneNumber: ajax_process_target_unresolved:btnSearchbyPhoneNo -->
      <!-- TODO(p:commandButton event=action process=btnAddNewPatient update=ptImp selectPatient editPatient viewPatient) bound to patientController.quickSearchNewPatient: ajax_process_target_unresolved:btnAddNewPatient -->
      <!-- TODO(p:commandButton event=action process=btnSelectPt tblPatients update=:#&#123;p:resolveFirstComponentWithId(&#39;panelBillItems&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;ptImp&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;paymentDetails&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;payment&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39;,view).clientId&#125;) bound to opdBillController.calTotals: ajax_process_target_unresolved:btnSelectPt -->
      <!-- TODO(p:ajax event=change process=cmbTitle update=cmbSex) bound to title: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event=keyup process=&#64;this update=dpDob) bound to ageYearsComponent: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event=keyup process=&#64;this update=dpDob) bound to ageMonthsComponent: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event=keyup process=&#64;this update=dpDob) bound to ageDaysComponent: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=dateSelect process=&#64;this update=year month day) bound to opdBillController.patient.person.dob: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= listener=#&#123;opdBillController.calTotals()&#125; process=scbforigner update=:#&#123;p:resolveFirstComponentWithId(&#39;panelBillItems&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;ptImp&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;paymentDetails&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;payment&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39;,view).clientId&#125;) bound to foreigner: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;panelBillItems&#39; -->
      <!-- TODO(p:commandButton class=m-1 #&#123;dept eq opdBillController.selectedOpdItemDepartment ? &#39;ui-button-success&#39; : &#39;ui-button-primary&#39;&#125; event=action process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;acIx&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;departments&#39;,view).clientId&#125;) bound to opdBillController.departmentChanged: ajax_attribute_el:class -->
      <!-- TODO(p:ajax event= listener=#&#123;opdBillController.fillBillSessions&#125; process=acIx update=tblSs panelQty panelSessions priority) bound to opdBillController.itemLight: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=w-100 ui-button-success event=action process=txtQty slmPriority acIx btnAddIx :#&#123;p:resolveFirstComponentWithId(&#39;cmbPs&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;cmbPsAll&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;pay&#39;,view).clientId&#125; panelBillItems update= msg slmPriority tblBillItem :#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39;,view).clientId&#125; acIx pIxAdd txtQty focusLstIx) bound to opdBillController.addToBill: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event= process=calSessionDate update=dlgSessions) bound to sessionDate: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=blur process=calSessionDate update=dlgSessions) bound to sessionDate: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton class=w-100 mx-1 ui-button-secondary event=action onclick=function () &#123;                                                                     PF(&#39;dlgSessions&#39;).show();                                                                 &#125; process=btnViewSessions update=dlgSessions) bound to offset:55849: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=w-100 mx-1 ui-button-secondary event=action onclick=function () &#123;                                                                     PF(&#39;dlgSessions&#39;).show();                                                                 &#125; process=btnViewSessions update=dlgSessions) bound to offset:55849: ajax_script_not_carried:onclick -->
      <!-- TODO(f:ajax event=dateSelect listener=#&#123;opdBillController.fillBillSessionsLstner&#125; process=calS update=tblSs :#&#123;p:resolveFirstComponentWithId(&#39;lblTemS&#39;,view).clientId&#125;) bound to sessionDate: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;lblTemS&#39; -->
      <!-- TODO(p:ajax event=change process=&#64;this update=acIx) bound to department: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton class=w-100 mt-5 ui-button-warning event=action process=btnRefreshItemLight update=acIx departments) bound to opdBillController.fillDepartmentOpdItems: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandLink event=action oncomplete=PF(&#39;dialog#&#123;rowIndex&#125;&#39;).show() process=tblRequests update=tblRequests) bound to bi.billItem.item.name: ajax_owner_not_emitted -->
      <!-- TODO(p:commandLink event=action oncomplete=PF(&#39;dialog#&#123;rowIndex&#125;&#39;).show() process=tblRequests update=tblRequests) bound to bi.billItem.item.name: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:ajax event= process=tblpriority update=tblpriority) bound to bi.billItem.priority: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-danger event=action process=btnRemove update=:#&#123;p:resolveFirstComponentWithId(&#39;tblBillItem&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;tabBillFeeBundled&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39;,view).clientId&#125;) bound to opdBillController.removeBillItem: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandLink event=action oncomplete=PF(&#39;bundleFeeDialog#&#123;status.index&#125;&#39;).show() process=&#64;this update=bundleFeeDialog#&#123;status.index&#125;) bound to offset:80747: ajax_owner_not_emitted -->
      <!-- TODO(p:commandLink event=action oncomplete=PF(&#39;bundleFeeDialog#&#123;status.index&#125;&#39;).show() process=&#64;this update=bundleFeeDialog#&#123;status.index&#125;) bound to offset:80747: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:ajax event=change listener=#&#123;opdBillController.changeTheSelectedFeeFromFeeBundle(billFeeBundleEntry.selectedBillFee)&#125; update=&#64;form) bound to billFeeBundleEntry.selectedBillFee: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= process=drSp update=drs) bound to speciality: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton event=action process=btnChangeDocByFee  drs update=:#&#123;p:resolveFirstComponentWithId(&#39;panelWorkingStaff&#39;,view).clientId&#125;) bound to opdBillController.changeBillDoctorByFee: ajax_process_target_unresolved:btnChangeDocByFee -->
      <!-- TODO(f:ajax event=keyup listener=#&#123;opdBillController.feeChangeListener(billFeeBundleEntry.selectedBillFee)&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;tblRequests&#39;,view).clientId&#125;  :#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39;,view).clientId&#125;) bound to billFeeBundleEntry.selectedBillFee.feeGrossValue: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=blur listener=#&#123;opdBillController.feeChangeListener(billFeeBundleEntry.selectedBillFee)&#125; process=&#64;this :#&#123;p:resolveFirstComponentWithId(&#39;tabBillFeeBundled&#39;,view).clientId&#125; update=:#&#123;p:resolveFirstComponentWithId(&#39;panelBillItems&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;msg&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39;,view).clientId&#125;) bound to billFeeBundleEntry.selectedBillFee.feeGrossValue: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= listener=#&#123;opdBillController.feeCollectedByDoctorChanged(billFeeBundleEntry.selectedBillFee)&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;panelBillItems&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;msg&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39;,view).clientId&#125;) bound to collectedByDoctorAtBilling: ajax_listener_unresolved -->
      <!-- TODO(p:ajax event=change listener=#&#123;opdBillController.listnerForPaymentMethodChange()&#125; process=&#64;this cmbPs cmbPsAll update=:#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39;,view).clientId&#125;  tblBillItem paymentDetails) bound to paymentMethod: ajax_process_search_expression:&#64;this cmbPs cmbPsAll -->
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;opdBillController.calTotals()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39;,view).clientId&#125;  :#&#123;p:resolveFirstComponentWithId(&#39;tblRequests&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;tblBillItem&#39;,view).clientId&#125;) bound to opdBillController.toStaff: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;opdBillController.calTotals()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39;,view).clientId&#125;  :#&#123;p:resolveFirstComponentWithId(&#39;tblRequests&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;tblBillItem&#39;,view).clientId&#125;) bound to opdBillController.toStaff: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change listener=#&#123;opdBillController.listnerForPaymentMethodChange()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39;,view).clientId&#125; tblBillItem paymentDetails) bound to paymentScheme: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39; -->
      <!-- TODO(p:ajax event=change listener=#&#123;opdBillController.listnerForPaymentMethodChange()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39;,view).clientId&#125; tblBillItem paymentDetails) bound to paymentScheme: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39; -->
      <!-- TODO(p:commandButton class=mx-2 event=action process=&#64;this update=gpLocalForeign :#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39;,view).clientId&#125; tblBillItem paymentDetails) bound to opdBillController.markAsForeigner: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=mx-2 event=action process=&#64;this update=gpLocalForeign :#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39;,view).clientId&#125; tblBillItem paymentDetails) bound to opdBillController.markAsLocal: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;opdBillController.calTotals()&#125; process=netTotal paid update=balance netTotal) bound to strTenderedValue: ajax_process_target_unresolved:netTotal -->
      <!-- TODO(p:ajax event= process=&#64;this update=tblBillItem) bound to opdBillController.selectedCurrentlyWorkingStaff: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=itemSelect process=creditCom) bound to opdBillController.referredByInstitution: ajax_owner_not_emitted -->
      <!-- TODO(p:commandLink event=action oncomplete=PF(&#39;dlg&#39;).show(); process=btnAddNewDoc update=#&#123;p:resolveFirstComponentWithId(&#39;panDoc&#39;,view).clientId&#125;) bound to doctorController.prepareAdd: ajax_process_target_unresolved:btnAddNewDoc -->
      <!-- TODO(p:commandButton event=action process=btnChangeDocByReferral  cmbDoc update=:#&#123;p:resolveFirstComponentWithId(&#39;panelWorkingStaff&#39;,view).clientId&#125;) bound to opdBillController.changeBillDoctorByReferral: ajax_process_target_unresolved:btnChangeDocByReferral -->
      <!-- TODO(f:ajax event=itemSelect process=creditCom) bound to opdBillController.collectingCentre: ajax_owner_not_emitted -->
    </form>
  `,
})
export class OpdOpdBillComponent implements OnInit, OnDestroy {
  protected readonly submitting = signal(false);

  protected readonly titleOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly sexOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly allPatientSpecificLabelsOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly prioritiesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly labsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly paymentMethodsForOpdBillingOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly paymentSchemesForOPDOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { nameWithTitle: string; total: number; discount: number; netTotal: number; vat: number; cashBalance: number } = { nameWithTitle: '', total: 0, discount: 0, netTotal: 0, vat: 0, cashBalance: 0 };
  protected readonly form = this.fb.nonNullable.group({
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
    foreigner: [false],
    area: [''],
    specificStatus: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    specificStatusComment: [''],
    localNumber: [''],
    currentBillItemPriority: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    sessionDate: [null as string | null],
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    paymentScheme: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    comment: [''],
    strTenderedValue: [''],
    phone: [''],
    fax: [''],
    mobile: [''],
    code: [''],
    speciality: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    registration: [''],
    qualification: [''],
    indication: [''],
  });


  protected departmentController: { labs: Record<string, string>[] } = { labs: [] };

  protected opdBillController: { patientDetailsEditable: boolean | null; title: Record<string, string>[]; sex: Record<string, string>[]; localNumber: string | null; currentBillItemQty: number | null; currentBillItemPriority: Priority | null; sessionDate: string | null; comment: string | null; total: number | null; discount: number | null; netTotal: number | null; vat: number | null; strTenderedValue: string | null; indication: string | null } = { patientDetailsEditable: null, title: [], sex: [], localNumber: null, currentBillItemQty: null, currentBillItemPriority: null, sessionDate: null, comment: null, total: null, discount: null, netTotal: null, vat: null, strTenderedValue: null, indication: null };

  protected patientController: { quickSearchPhoneNumber: string | null; allPatientSpecificLabels: Record<string, string>[] } = { quickSearchPhoneNumber: null, allPatientSpecificLabels: [] };

  protected paymentSchemeController: { paymentSchemesForOPD: Record<string, string>[] } = { paymentSchemesForOPD: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly areaControllerApi: AreaControllerApi,
    private readonly bookingControllerViewScopeApi: BookingControllerViewScopeApi,
    private readonly configOptionControllerApi: ConfigOptionControllerApi,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly navigationControllerApi: NavigationControllerApi,
    private readonly opdBillControllerApi: OpdBillControllerApi,
    private readonly patientControllerApi: PatientControllerApi,
    private readonly paymentSchemeControllerApi: PaymentSchemeControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_return_type_not_string; action method saveSelected(path): argument binding unproven, no call emitted (source: src/main/webapp/opd/opd_bill.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-opd-opd-bill-xhtml');
    this.opdBillControllerApi.getPatientDetailsEditable().subscribe({
      next: (value) => { this.opdBillController.patientDetailsEditable = value; /* TODO(read): scalar_control_not_proven: opdBillController.patientDetailsEditable */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('opdBillController.patientDetailsEditable', error); },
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
    this.patientControllerApi.getAllPatientSpecificLabels().subscribe({
      next: (value) => { this.patientController.allPatientSpecificLabels = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientController.allPatientSpecificLabels', error); },
    });
    this.opdBillControllerApi.getLocalNumber().subscribe({
      next: (value) => { this.opdBillController.localNumber = value; if (value != null) { this.form.patchValue({ localNumber: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('opdBillController.localNumber', error); },
    });
    this.opdBillControllerApi.getCurrentBillItemQty().subscribe({
      next: (value) => { this.opdBillController.currentBillItemQty = value; /* TODO(read): scalar_control_not_proven: opdBillController.currentBillItemQty */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('opdBillController.currentBillItemQty', error); },
    });
    this.opdBillControllerApi.getCurrentBillItemPriority().subscribe({
      next: (value) => { this.opdBillController.currentBillItemPriority = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('opdBillController.currentBillItemPriority', error); },
    });
    this.opdBillControllerApi.getSessionDate().subscribe({
      next: (value) => { this.opdBillController.sessionDate = value; if (value != null) { this.form.patchValue({ sessionDate: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('opdBillController.sessionDate', error); },
    });
    this.departmentControllerApi.getLabs().subscribe({
      next: (value) => { this.departmentController.labs = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('departmentController.labs', error); },
    });
    this.paymentSchemeControllerApi.getPaymentSchemesForOPD().subscribe({
      next: (value) => { this.paymentSchemeController.paymentSchemesForOPD = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('paymentSchemeController.paymentSchemesForOPD', error); },
    });
    this.opdBillControllerApi.getComment().subscribe({
      next: (value) => { this.opdBillController.comment = value; if (value != null) { this.form.patchValue({ comment: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('opdBillController.comment', error); },
    });
    this.opdBillControllerApi.getTotal().subscribe({
      next: (value) => { this.opdBillController.total = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('opdBillController.total', error); },
    });
    this.opdBillControllerApi.getDiscount().subscribe({
      next: (value) => { this.opdBillController.discount = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('opdBillController.discount', error); },
    });
    this.opdBillControllerApi.getNetTotal().subscribe({
      next: (value) => { this.opdBillController.netTotal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('opdBillController.netTotal', error); },
    });
    this.opdBillControllerApi.getVat().subscribe({
      next: (value) => { this.opdBillController.vat = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('opdBillController.vat', error); },
    });
    this.opdBillControllerApi.getStrTenderedValue().subscribe({
      next: (value) => { this.opdBillController.strTenderedValue = value; if (value != null) { this.form.patchValue({ strTenderedValue: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('opdBillController.strTenderedValue', error); },
    });
    this.opdBillControllerApi.getIndication().subscribe({
      next: (value) => { this.opdBillController.indication = value; if (value != null) { this.form.patchValue({ indication: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('opdBillController.indication', error); },
    });
    this.opdBillControllerApi.getTitle().subscribe({
      next: (value) => { this.titleOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('opdBillController.title items', error); },
    });
    this.opdBillControllerApi.getSex().subscribe({
      next: (value) => { this.sexOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('opdBillController.sex items', error); },
    });
    this.patientControllerApi.getAllPatientSpecificLabels().subscribe({
      next: (value) => { this.allPatientSpecificLabelsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientController.allPatientSpecificLabels items', error); },
    });
    this.enumControllerApi.getPriorities$1().subscribe({
      next: (value) => { this.prioritiesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.priorities~1 items', error); },
    });
    this.departmentControllerApi.getLabs().subscribe({
      next: (value) => { this.labsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('departmentController.labs items', error); },
    });
    this.configOptionControllerApi.getPaymentMethodsForOpdBilling$1().subscribe({
      next: (value) => { this.paymentMethodsForOpdBillingOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('configOptionController.paymentMethodsForOpdBilling~1 items', error); },
    });
    this.paymentSchemeControllerApi.getPaymentSchemesForOPD().subscribe({
      next: (value) => { this.paymentSchemesForOPDOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('paymentSchemeController.paymentSchemesForOPD items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('specificStatus', this.allPatientSpecificLabelsOptions(), (item) => item.value);
    this.defaultFirstOption('currentBillItemPriority', this.prioritiesOptions(), (item) => item.value);
    this.defaultFirstOption('paymentMethod', this.paymentMethodsForOpdBillingOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  ngOnDestroy(): void {
    this.conversation.endView();
  }

  protected navigateToChannelBookingFromMenuByDate(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome "/cashier/index?faces-redirect=true" -> /webapp-cashier-index; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/opd/opd_bill.xhtml)
    // TODO(nav): outcome "/channel/channel_booking_by_date?faces-redirect=true" -> /channel-booking-by-date; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/opd/opd_bill.xhtml)
    this.bookingControllerViewScopeApi.navigateToChannelBookingFromMenuByDate().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToChannelBookingFromMenuByDate', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToNewOpdBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: opdBillController.navigateToNewOpdBill
    // business logic not yet extracted for navigateToNewOpdBill — see eir::uir's module docs
    console.warn("navigateToNewOpdBill: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome "/cashier/index?faces-redirect=true" -> /webapp-cashier-index; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/opd/opd_bill.xhtml)
    // TODO(nav): outcome "/opd/opd_bill?faces-redirect=true" -> /opd-opd-bill; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/opd/opd_bill.xhtml)
    // TODO(nav): outcome "/opd/opd_bill_ac?faces-redirect=true" -> /opd-bill-ac; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/opd/opd_bill.xhtml)
    this.submitting.set(false);
  }

  protected addToBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: opdBillController.addToBill
    // business logic not yet extracted for addToBill — see eir::uir's module docs
    console.warn("addToBill: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected fillDepartmentOpdItems(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: opdBillController.fillDepartmentOpdItems
    // business logic not yet extracted for fillDepartmentOpdItems — see eir::uir's module docs
    console.warn("fillDepartmentOpdItems: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected settleOpdBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: opdBillController.settleOpdBill
    // business logic not yet extracted for settleOpdBill — see eir::uir's module docs
    console.warn("settleOpdBill: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/opd/opd_bill.xhtml)
    this.submitting.set(false);
  }

  protected navigateToSearchPatients(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: opdBillController.navigateToSearchPatients
    // business logic not yet extracted for navigateToSearchPatients — see eir::uir's module docs
    console.warn("navigateToSearchPatients: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /opd-patient-search; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/opd/opd_bill.xhtml)
    this.submitting.set(false);
  }

  protected navigateToOpdPatientProfile(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/opd/opd_bill.xhtml)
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

  protected markAsForeigner(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: opdBillController.markAsForeigner
    // business logic not yet extracted for markAsForeigner — see eir::uir's module docs
    console.warn("markAsForeigner: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected markAsLocal(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: opdBillController.markAsLocal
    // business logic not yet extracted for markAsLocal — see eir::uir's module docs
    console.warn("markAsLocal: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected prepareAdd(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: collectingCentreController.prepareAdd
    // business logic not yet extracted for prepareAdd — see eir::uir's module docs
    console.warn("prepareAdd: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected saveSelected(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: doctorController.saveSelected
    // business logic not yet extracted for saveSelected — see eir::uir's module docs
    console.warn("saveSelected: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected changeBillDoctorByReferral(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): ajax_process_target_unresolved:btnChangeDocByReferral: opdBillController.changeBillDoctorByReferral
    // business logic not yet extracted for changeBillDoctorByReferral — see eir::uir's module docs
    console.warn("changeBillDoctorByReferral: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToCollectingCenter(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.navigationControllerApi.navigateToCollectingCenter().subscribe({
      next: () => {
        void this.router.navigateByUrl('/collecting-centre');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCollectingCenter', error);
        this.submitting.set(false);
      },
    });
  }

  protected show_dlgSessions(): void {
    (document.getElementById('dlg_dlgSessions') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_dlgSessions(): void {
    (document.getElementById('dlg_dlgSessions') as HTMLDialogElement | null)?.close();
  }

  protected show_dlg(): void {
    (document.getElementById('dlg_dlg') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_dlg(): void {
    (document.getElementById('dlg_dlg') as HTMLDialogElement | null)?.close();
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
