import { ChangeDetectionStrategy, Component, OnInit, OnDestroy } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { ConversationContext } from '../api/conversation';
import { AreaControllerApi } from '../api/area-controller.api';
import { BookingControllerViewScopeMonthApi } from '../api/booking-controller-view-scope-month.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { NavigationControllerApi } from '../api/navigation-controller.api';
import { OpdBillControllerApi } from '../api/opd-bill-controller.api';
import { PatientControllerApi } from '../api/patient-controller.api';
import { PaymentSchemeControllerApi } from '../api/payment-scheme-controller.api';
import { BookingControllerViewScopeMonthListAndFilterSessionInstancesRequest, BookingControllerViewScopeMonthNavigateBackToBookingsFromBillSessionRequest } from '../api/models';

@Component({
  selector: 'app-channel-booking-by-month',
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
      <label>From</label>
      <!-- TODO(widget): p:calendar bound to fromDate not emitted: widget_type_unproven -->
      <label>To</label>
      <!-- TODO(widget): p:calendar bound to toDate not emitted: widget_type_unproven -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="sessionInstanceFilter" type="text" formControlName="sessionInstanceFilter" (keyup)="ajax_sessionInstanceFilter_keyup()" class="w-100" placeholder="Search" />
      <button type="button" (click)="addToDayToToDateNew()" [disabled]="submitting()">Today</button>
      <button type="button" (click)="addSingleDateToToDateNew()" [disabled]="submitting()">+1</button>
      <button type="button" (click)="addTwoDaysNew()" [disabled]="submitting()">+2</button>
      <button type="button" (click)="addSevenDaysNew()" [disabled]="submitting()">+7</button>
      <button type="button" (click)="addMonthNew()" [disabled]="submitting()">+1 Month</button>
      <button type="button" (click)="navigateToNewOpdBill()" [disabled]="submitting()">navigateToNewOpdBill</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <button type="button" (click)="listCompleted()" [disabled]="submitting()">listCompleted</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <button type="button" (click)="listOngoing()" [disabled]="submitting()">listOngoing</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <button type="button" (click)="listPending()" [disabled]="submitting()">listPending</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <button type="button" (click)="listAll()" [disabled]="submitting()">listAll</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <!-- TODO(widget): p:dataTable bound to bookingControllerViewScopeMonth.sessionInstancesFiltered not emitted: table_attributes_unsupported (ajax, selection, selectionMode) -->
      <!-- TODO(widget): p:selectBooleanButton bound to patientDetailsEditable not emitted: widget_attributes_unsupported (offIcon, onIcon) -->
      <button type="button" (click)="saveSelectedPatient()" [disabled]="submitting()">saveSelectedPatient</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="quickSearchPhoneNumber" type="text" formControlName="quickSearchPhoneNumber" (change)="ajax_quickSearchPhoneNumber_valueChange()" class="form-control-sm mx-1" placeholder="Phone Number" />
      <!-- TODO(widget-attributes): attributes bound to quickSearchPhoneNumber not reproduced: autocomplete, onfocus -->
      <button type="button" (click)="quickSearchPatientLongPhoneNumber()" [disabled]="submitting()">quickSearchPatientLongPhoneNumber</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <button type="button" (click)="quickSearchNewPatient()" [disabled]="submitting()">quickSearchNewPatient</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <!-- TODO(widget): p:dataTable bound to bookingControllerViewScopeMonth.quickSearchPatientList not emitted: endpoint_not_available -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="title" formControlName="title">
        <option [ngValue]="null">Select Title</option>
        @for (item of titleOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to title not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="name" type="text" formControlName="name" class="form-control" placeholder="Enter the Name of the patient" />
      <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete, child:c:if, validation_message:validatorMessage -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="sex" formControlName="sex">
        <option [ngValue]="null">Select Gender</option>
        @for (item of sexOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to sex not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="ageYearsComponent" type="text" formControlName="ageYearsComponent" class="form-control" placeholder="Years" />
      <!-- TODO(widget-attributes): attributes bound to ageYearsComponent not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="ageMonthsComponent" type="text" formControlName="ageMonthsComponent" class="form-control" placeholder="Months" />
      <!-- TODO(widget-attributes): attributes bound to ageMonthsComponent not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="ageDaysComponent" type="text" formControlName="ageDaysComponent" class="form-control" placeholder="Days" />
      <!-- TODO(widget-attributes): attributes bound to ageDaysComponent not reproduced: autocomplete -->
      <!-- TODO(widget): p:datePicker bound to dob not emitted: widget_type_unproven (inputStyleClass, monthNavigator, placeholder, yearNavigator) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="mobileNumberStringTransient" type="text" formControlName="mobileNumberStringTransient" class="form-control" placeholder="Mobile Number" />
      <!-- TODO(widget-attributes): attributes bound to mobileNumberStringTransient not reproduced: autocomplete, child:c:if, validation_message:validatorMessage -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="phoneNumberStringTransient" type="text" formControlName="phoneNumberStringTransient" class="form-control" placeholder="Phone Number" />
      <!-- TODO(widget-attributes): attributes bound to phoneNumberStringTransient not reproduced: autocomplete, child:c:if, validation_message:validatorMessage -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="email" type="text" formControlName="email" class="form-control" placeholder="Enter Email here" />
      <!-- TODO(widget-attributes): attributes bound to email not reproduced: autocomplete, child:c:if -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="nic" type="text" formControlName="nic" class="form-control" placeholder="National ID Number" />
      <!-- TODO(widget-attributes): attributes bound to nic not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="address" type="text" formControlName="address" class="form-control" placeholder="Address" />
      <!-- TODO(widget-attributes): attributes bound to address not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="area" type="text" autocomplete="off" placeholder="Search &amp; Select Area" [value]="label_area()" (input)="suggest_area($any($event.target).value)" (blur)="blur_area()" />
      <ul role="listbox" [hidden]="suggestions_area().length === 0">@for (suggestion of suggestions_area(); track suggestion['value']) {<li role="option" (mousedown)="pick_area(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(widget-attributes): attributes bound to area not reproduced: class, inputStyleClass -->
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
      <!-- TODO(widget): output bound to bookingControllerViewScopeMonth.patient.person.sex not emitted: endpoint_not_available -->
      <label class="mx-3">Date of Birth </label>
      <label class="mx-3"> : </label>
      <!-- TODO(widget): output bound to bookingControllerViewScopeMonth.patient.person.dob not emitted: endpoint_not_available -->
      <label class="mx-3">Age </label>
      <label class="mx-3"> : </label>
      <!-- TODO(widget): output bound to bookingControllerViewScopeMonth.patient.person.ageAsString not emitted: endpoint_not_available -->
      <label class="mx-3">Mobile No. </label>
      <label class="mx-3"> : </label>
      <!-- TODO(widget): output bound to bookingControllerViewScopeMonth.patient.person.mobile not emitted: endpoint_not_available -->
      <label class="mx-3">Phone No. </label>
      <label class="mx-3"> : </label>
      <!-- TODO(widget): output bound to bookingControllerViewScopeMonth.patient.person.phone not emitted: endpoint_not_available -->
      <label class="mx-3">National ID No. </label>
      <label class="mx-3"> : </label>
      <label class="mx-3">Address </label>
      <label class="mx-3"> : </label>
      <label class="mx-3">Area </label>
      <label class="mx-3"> : </label>
      <!-- TODO(widget): output bound to bookingControllerViewScopeMonth.patient.person.area.name not emitted: endpoint_not_available -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="itemToAddToBooking" formControlName="itemToAddToBooking">
        <option [ngValue]="null">Select</option>
        @for (item of itemsAvailableToAddToBookingOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to itemToAddToBooking not reproduced: autoWidth, class -->
      <button type="button" (click)="addItemToBooking()" [disabled]="submitting()">Add Item</button>
      <!-- TODO(widget): ui:repeat bound to bookingControllerViewScopeMonth.itemsAddedToBooking not emitted: endpoint_not_available -->
      <button type="button" (click)="addNormalChannelBooking()" [disabled]="submitting()">Add Normal Booking</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="selectedReserverdBookingNumber" formControlName="selectedReserverdBookingNumber">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <!-- TODO(options): not emitted: item_mapping_absent -->
      </select>
      <button type="button" (click)="addReservedChannelBooking()" [disabled]="submitting()">Add Reserved Booking</button>
      <span>{{ displayValues.feeTotalForSelectedBill }}</span>
      <span>{{ displayValues.feeDiscountForSelectedBill }}</span>
      <span>{{ displayValues.feeNetTotalForSelectedBill }}</span>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="strTenderedValue" type="text" formControlName="strTenderedValue" />
      <label>Foriegner</label>
      <button type="button" (click)="markAsForeigner()" [disabled]="submitting()">Mark Foreigner</button>
      <button type="button" (click)="markAsLocal()" [disabled]="submitting()">Mark Local</button>
      <label>Payment Method</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentMethod" formControlName="paymentMethod">
        <option [ngValue]="null">Select Payment Method</option>
        @for (item of paymentMethodsForChannelingOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to paymentMethod not reproduced: autoWidth, class, filter, filterMatchMode -->
      <label>Discount Scheme</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentScheme" formControlName="paymentScheme">
        <option [ngValue]="null">Select Discount Scheme</option>
        @for (item of paymentSchemesForChannelOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to paymentScheme not reproduced: autoWidth, class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="institution" type="text" formControlName="institution" />
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: autocomplete_columns_not_carried, class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="agentRefNo" type="text" formControlName="agentRefNo" class="mx-2" />
      <!-- TODO(widget-attributes): attributes bound to agentRefNo not reproduced: autocomplete, size -->
      <!-- TODO(widget): p:dataTable bound to bookingControllerViewScopeMonth.institution.agentReferenceBooks not emitted: endpoint_not_available -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="institution" formControlName="institution">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        @for (item of banksOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: autoWidth, class, filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="no" type="text" formControlName="no" class="w-75 mx-2" />
      <!-- TODO(widget-attributes): attributes bound to no not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="no" type="text" formControlName="no" class="mx-2" />
      <!-- TODO(widget-attributes): attributes bound to no not reproduced: autocomplete, size -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="institution" formControlName="institution">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        @for (item of banksOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: autoWidth, class -->
      <!-- TODO(widget): p:calendar bound to date not emitted: widget_type_unproven -->
      <!-- TODO(widget): p:autoComplete bound to toStaff not emitted: entity_converter_not_proven:source_shape -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="institution" formControlName="institution">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        @for (item of banksOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: autoWidth, class -->
      <!-- TODO(widget): p:datePicker bound to date not emitted: widget_type_unproven (showButtonBar, showTime, timeInput) -->
      <button type="button" (click)="navigateToCreditCompany()" [disabled]="submitting()">(+)</button>
      <button type="button" (click)="prepareAdd()" [disabled]="submitting()">(+)</button>
      <!-- TODO(widget): p:autoComplete bound to referredByInstitution not emitted: widget_attributes_unsupported (scrollHeight) -->
      <button type="button" (click)="prepareAdd()" [disabled]="submitting()">&#160;(+)</button>
      <!-- TODO(widget): p:autoComplete bound to referredBy not emitted: entity_converter_not_proven:source_shape (scrollHeight) -->
      <label>Centre</label>
      <button type="button" (click)="navigateToCollectingCenter()" [disabled]="submitting()">&#160;(+)</button>
      <button type="button" (click)="prepareAdd()" [disabled]="submitting()">&#160;(+)</button>
      <!-- TODO(widget): p:autoComplete bound to collectingCentre not emitted: widget_attributes_unsupported (scrollHeight) -->
      <label>Speciality</label>
      <span>{{ displayValues.name }}</span>
      <label>Consultant</label>
      <span>{{ displayValues.nameWithTitle }}</span>
      <label>Session</label>
      <span>{{ displayValues.name }}</span>
      <label>Date</label>
      <span>{{ displayValues.sessionDate }}</span>
      <label>Time</label>
      <span>{{ displayValues.startingTime }}</span>
      <label>Reserved Numbers</label>
      <span>{{ displayValues.reserveNumbers }}</span>
      <label>Total Fee</label>
      <span>{{ displayValues.feeTotalForSelectedBill }}</span>
      <span>{{ displayValues.feeTotalForSelectedBill }}</span>
      <!-- TODO(widget): p:dataTable bound to bookingControllerViewScopeMonth.selectedItemFeesWithouZeros not emitted: table_attributes_unsupported (column:rendered) -->
      <dialog id="dlg_dlg">
        <header>Add New Doctor</header>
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
      <label class="m-2">Paper Type</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="channelBillPaperType" formControlName="channelBillPaperType">
        <option [ngValue]="null">Please Select Paper Type</option>
        @for (item of paperTypesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to channelBillPaperType not reproduced: class -->
      <button type="button" (click)="navigateBackToBookingsFromBillSession()" [disabled]="submitting()">Back</button>
      <!-- TODO(widget): ui:repeat bound to bookingControllerViewScopeMonth.departmentPreference.channellingBillCopiesList not emitted: repeat_source_unproven -->
      <!-- TODO(p:ajax event=rowSelect listener=#&#123;bookingControllerViewScopeMonth.sessionInstanceSelected()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;totalsPanel&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;panelBookingDetails&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;gdManageBookings&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;gpAdditionalItems&#39;,view).clientId&#125;) bound to bookingControllerViewScopeMonth.sessionInstancesFiltered: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= process=&#64;this update=viewPatient editPatient btnDone edit) bound to bookingControllerViewScopeMonth.patientDetailsEditable: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton alt=Save Patient Details class=ui-button-success event=action process=btnDone editPatient update=:#&#123;p:resolveFirstComponentWithId(&#39;ptImp&#39;,view).clientId&#125;) bound to bookingControllerViewScopeMonth.saveSelectedPatient: ajax_attribute_unsupported:alt -->
      <!-- TODO(p:commandButton event=action process=btnAddNewPatient update=ptImp selectPatient editPatient viewPatient) bound to bookingControllerViewScopeMonth.quickSearchNewPatient: ajax_process_target_unresolved:btnAddNewPatient -->
      <!-- TODO(p:commandButton event=action process=btnSelectPt tblPatients update=:#&#123;p:resolveFirstComponentWithId(&#39;ptImp&#39;,view).clientId&#125;) bound to bookingControllerViewScopeMonth.selectQuickOneFromQuickSearchPatient: ajax_process_target_unresolved:btnSelectPt -->
      <!-- TODO(p:ajax event=change process=cmbTitle update=cmbSex) bound to title: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event=keyup process=&#64;this update=dpDob) bound to ageYearsComponent: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event=keyup process=&#64;this update=dpDob) bound to ageMonthsComponent: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event=keyup process=&#64;this update=dpDob) bound to ageDaysComponent: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=dateSelect process=&#64;this update=year month day) bound to bookingControllerViewScopeMonth.patient.person.dob: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change process=lstItems update=totalsPanel :#&#123;p:resolveFirstComponentWithId(&#39;gpFeeTotal&#39;,view).clientId&#125;) bound to itemToAddToBooking: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;gpFeeTotal&#39; -->
      <!-- TODO(p:commandButton class=ui-button-success event=action process=lstItems btnAddItem update=totalsPanel gdManageBookings paymentDetails :#&#123;p:resolveFirstComponentWithId(&#39;gpFeeTotal&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;lstAddedItems&#39;,view).clientId&#125; lstItems panelBookingDetails) bound to bookingControllerViewScopeMonth.addItemToBooking: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-danger event=action process=btnRemoveAdditem update=:#&#123;p:resolveFirstComponentWithId(&#39;lstAddedItems&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;paymentDetails&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;gpFeeTotal&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;panelBookingDetails&#39;,view).clientId&#125; gdManageBookings) bound to bookingControllerViewScopeMonth.removeAddedAditionalItems: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event=keyup process= paid update=balance) bound to strTenderedValue: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=gpLocalForeign totalsPanel panelBookingDetails gdManageBookings) bound to bookingControllerViewScopeMonth.markAsForeigner: ajax_update_target_static:gpLocalForeign -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=gpLocalForeign totalsPanel panelBookingDetails gdManageBookings) bound to bookingControllerViewScopeMonth.markAsLocal: ajax_update_target_static:gpLocalForeign -->
      <!-- TODO(p:ajax event=change listener=#&#123;bookingControllerViewScopeMonth.calculateSelectedBillSessionTotal()&#125; process=&#64;this update=gdManageBookings :#&#123;p:resolveFirstComponentWithId(&#39;totalsPanel&#39;,view).clientId&#125; paymentDetails lstItems) bound to paymentMethod: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;totalsPanel&#39; -->
      <!-- TODO(p:ajax event=change listener=#&#123;bookingControllerViewScopeMonth.calculateSelectedBillSessionTotal()&#125; process=&#64;this update=gdManageBookings :#&#123;p:resolveFirstComponentWithId(&#39;totalsPanel&#39;,view).clientId&#125; paymentDetails lstItems) bound to paymentScheme: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;totalsPanel&#39; -->
      <!-- TODO(f:ajax event=itemSelect listener=#&#123;bookingControllerViewScopeMonth.validateAgentBalance()&#125; process=&#64;this update=balance2 totalsPanel agRefLbl agRefTxt :#&#123;p:resolveFirstComponentWithId(&#39;agRefLbl&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;tblAgentBooks&#39;,view).clientId&#125; gdManageBookings) bound to institution: ajax_event_unsupported:itemSelect -->
      <!-- TODO(f:ajax event=itemSelect listener=#&#123;bookingControllerViewScopeMonth.calTotals()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;paymentDetails&#39;,view).clientId&#125;) bound to creditCompanyController.completeCredit: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=itemSelect process=creditCom) bound to bookingControllerViewScopeMonth.referredByInstitution: ajax_owner_not_emitted -->
      <!-- TODO(p:commandLink event=action oncomplete=PF(&#39;dlg&#39;).show(); process=btnAddNewDoc update=#&#123;p:resolveFirstComponentWithId(&#39;panDoc&#39;,view).clientId&#125;) bound to doctorController.prepareAdd: ajax_process_target_unresolved:btnAddNewDoc -->
      <!-- TODO(f:ajax event=itemSelect process=creditCom) bound to bookingControllerViewScopeMonth.collectingCentre: ajax_owner_not_emitted -->
    </form>
  `,
})
export class ChannelBookingByMonthComponent implements OnInit, OnDestroy {
  protected readonly submitting = signal(false);

  protected readonly titleOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly sexOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly allPatientSpecificLabelsOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Item>); not extracted yet
  protected readonly itemsAvailableToAddToBookingOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly paymentMethodsForChannelingOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly paymentSchemesForChannelOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly banksOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly paperTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { nameWithTitle: string; feeTotalForSelectedBill: number; feeDiscountForSelectedBill: number; feeNetTotalForSelectedBill: number; name: string; sessionDate: string; startingTime: string; reserveNumbers: string } = { nameWithTitle: '', feeTotalForSelectedBill: 0, feeDiscountForSelectedBill: 0, feeNetTotalForSelectedBill: 0, name: '', sessionDate: '', startingTime: '', reserveNumbers: '' };
  // TODO(duplicate_control): institution is bound by widgets of different kind or type (AutoComplete:string:-:disabled=false / select(multiple=false):unknown:-:disabled=false); the first defines the form control
  protected readonly form = this.fb.nonNullable.group({
    sessionInstanceFilter: [''],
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
    specificStatus: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    specificStatusComment: [''],
    itemToAddToBooking: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    selectedReserverdBookingNumber: [0],
    strTenderedValue: [''],
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    paymentScheme: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    institution: [''],
    agentRefNo: [''],
    no: [''],
    phone: [''],
    fax: [''],
    mobile: [''],
    code: [''],
    speciality: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    registration: [''],
    qualification: [''],
    channelBillPaperType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected bookingControllerViewScopeMonth: { itemsAvailableToAddToBooking: Record<string, string>[]; reservedBookingNumbers: number[]; feeTotalForSelectedBill: number | null; feeDiscountForSelectedBill: number | null; feeNetTotalForSelectedBill: number | null } = { itemsAvailableToAddToBooking: [], reservedBookingNumbers: [], feeTotalForSelectedBill: null, feeDiscountForSelectedBill: null, feeNetTotalForSelectedBill: null };

  protected opdBillController: { title: Record<string, string>[]; sex: Record<string, string>[] } = { title: [], sex: [] };

  protected patientController: { allPatientSpecificLabels: Record<string, string>[] } = { allPatientSpecificLabels: [] };

  protected paymentSchemeController: { paymentSchemesForChannel: Record<string, string>[] } = { paymentSchemesForChannel: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly areaControllerApi: AreaControllerApi,
    private readonly bookingControllerViewScopeMonthApi: BookingControllerViewScopeMonthApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly navigationControllerApi: NavigationControllerApi,
    private readonly opdBillControllerApi: OpdBillControllerApi,
    private readonly patientControllerApi: PatientControllerApi,
    private readonly paymentSchemeControllerApi: PaymentSchemeControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/channel/channel_booking_by_month.xhtml@116682)
  // TODO(nav): outcome "/channel/session_instance_by_month?faces-redirect=true" -> /session-instance-by-month; action method navigateToManageSessionInstance(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/channel/channel_booking_by_month.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-channel-channel-booking-by-month-xhtml');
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
    this.bookingControllerViewScopeMonthApi.getItemsAvailableToAddToBooking({ fromDate: this.queryText('fromDate'), toDate: this.queryText('toDate') }).subscribe({
      next: (value) => { this.bookingControllerViewScopeMonth.itemsAvailableToAddToBooking = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bookingControllerViewScopeMonth.itemsAvailableToAddToBooking', error); },
    });
    this.bookingControllerViewScopeMonthApi.getReservedBookingNumbers({ fromDate: this.queryText('fromDate'), toDate: this.queryText('toDate') }).subscribe({
      next: (value) => { this.bookingControllerViewScopeMonth.reservedBookingNumbers = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bookingControllerViewScopeMonth.reservedBookingNumbers', error); },
    });
    this.bookingControllerViewScopeMonthApi.getFeeTotalForSelectedBill({ fromDate: this.queryText('fromDate'), toDate: this.queryText('toDate') }).subscribe({
      next: (value) => { this.bookingControllerViewScopeMonth.feeTotalForSelectedBill = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bookingControllerViewScopeMonth.feeTotalForSelectedBill', error); },
    });
    this.bookingControllerViewScopeMonthApi.getFeeDiscountForSelectedBill({ fromDate: this.queryText('fromDate'), toDate: this.queryText('toDate') }).subscribe({
      next: (value) => { this.bookingControllerViewScopeMonth.feeDiscountForSelectedBill = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bookingControllerViewScopeMonth.feeDiscountForSelectedBill', error); },
    });
    this.bookingControllerViewScopeMonthApi.getFeeNetTotalForSelectedBill({ fromDate: this.queryText('fromDate'), toDate: this.queryText('toDate') }).subscribe({
      next: (value) => { this.bookingControllerViewScopeMonth.feeNetTotalForSelectedBill = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bookingControllerViewScopeMonth.feeNetTotalForSelectedBill', error); },
    });
    this.paymentSchemeControllerApi.getPaymentSchemesForChannel().subscribe({
      next: (value) => { this.paymentSchemeController.paymentSchemesForChannel = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('paymentSchemeController.paymentSchemesForChannel', error); },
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
    this.enumControllerApi.getPaymentMethodsForChanneling$2().subscribe({
      next: (value) => { this.paymentMethodsForChannelingOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForChanneling~2 items', error); },
    });
    this.paymentSchemeControllerApi.getPaymentSchemesForChannel().subscribe({
      next: (value) => { this.paymentSchemesForChannelOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('paymentSchemeController.paymentSchemesForChannel items', error); },
    });
    this.enumControllerApi.getPaperTypes$2().subscribe({
      next: (value) => { this.paperTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paperTypes~2 items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('specificStatus', this.allPatientSpecificLabelsOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  private queryText(name: string): string | null {
    return this.route.snapshot.queryParamMap.get(name);
  }

  ngOnDestroy(): void {
    this.conversation.endView();
  }

  protected addToDayToToDateNew(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: bookingControllerViewScopeMonth.addToDayToToDateNew
    // business logic not yet extracted for addToDayToToDateNew — see eir::uir's module docs
    console.warn("addToDayToToDateNew: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addSingleDateToToDateNew(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: bookingControllerViewScopeMonth.addSingleDateToToDateNew
    // business logic not yet extracted for addSingleDateToToDateNew — see eir::uir's module docs
    console.warn("addSingleDateToToDateNew: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addTwoDaysNew(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: bookingControllerViewScopeMonth.addTwoDaysNew
    // business logic not yet extracted for addTwoDaysNew — see eir::uir's module docs
    console.warn("addTwoDaysNew: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addSevenDaysNew(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: bookingControllerViewScopeMonth.addSevenDaysNew
    // business logic not yet extracted for addSevenDaysNew — see eir::uir's module docs
    console.warn("addSevenDaysNew: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addMonthNew(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: bookingControllerViewScopeMonth.addMonthNew
    // business logic not yet extracted for addMonthNew — see eir::uir's module docs
    console.warn("addMonthNew: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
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
    // TODO(nav): outcome "/cashier/index?faces-redirect=true" -> /webapp-cashier-index; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/channel/channel_booking_by_month.xhtml)
    // TODO(nav): outcome "/opd/opd_bill?faces-redirect=true" -> /opd-opd-bill; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/channel/channel_booking_by_month.xhtml)
    // TODO(nav): outcome "/opd/opd_bill_ac?faces-redirect=true" -> /opd-bill-ac; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/channel/channel_booking_by_month.xhtml)
    this.submitting.set(false);
  }

  protected listCompleted(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: bookingControllerViewScopeMonth.listCompleted
    // business logic not yet extracted for listCompleted — see eir::uir's module docs
    console.warn("listCompleted: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected listOngoing(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: bookingControllerViewScopeMonth.listOngoing
    // business logic not yet extracted for listOngoing — see eir::uir's module docs
    console.warn("listOngoing: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected listPending(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: bookingControllerViewScopeMonth.listPending
    // business logic not yet extracted for listPending — see eir::uir's module docs
    console.warn("listPending: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected listAll(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: bookingControllerViewScopeMonth.listAll
    // business logic not yet extracted for listAll — see eir::uir's module docs
    console.warn("listAll: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected saveSelectedPatient(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: bookingControllerViewScopeMonth.saveSelectedPatient
    // business logic not yet extracted for saveSelectedPatient — see eir::uir's module docs
    console.warn("saveSelectedPatient: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected quickSearchPatientLongPhoneNumber(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: bookingControllerViewScopeMonth.quickSearchPatientLongPhoneNumber
    // business logic not yet extracted for quickSearchPatientLongPhoneNumber — see eir::uir's module docs
    console.warn("quickSearchPatientLongPhoneNumber: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected quickSearchNewPatient(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): ajax_process_target_unresolved:btnAddNewPatient: bookingControllerViewScopeMonth.quickSearchNewPatient
    // business logic not yet extracted for quickSearchNewPatient — see eir::uir's module docs
    console.warn("quickSearchNewPatient: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addItemToBooking(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: bookingControllerViewScopeMonth.addItemToBooking
    // business logic not yet extracted for addItemToBooking — see eir::uir's module docs
    console.warn("addItemToBooking: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addNormalChannelBooking(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: bookingControllerViewScopeMonth.addNormalChannelBooking
    // business logic not yet extracted for addNormalChannelBooking — see eir::uir's module docs
    console.warn("addNormalChannelBooking: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addReservedChannelBooking(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: bookingControllerViewScopeMonth.addReservedChannelBooking
    // business logic not yet extracted for addReservedChannelBooking — see eir::uir's module docs
    console.warn("addReservedChannelBooking: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected markAsForeigner(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.bookingControllerViewScopeMonthApi.markAsForeigner({ fromDate: this.queryText('fromDate'), toDate: this.queryText('toDate') }).subscribe({
      next: () => {
        this.reload_totalsPanel();
        this.reload_panelBookingDetails();
        this.reload_gdManageBookings();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('markAsForeigner', error);
        this.submitting.set(false);
      },
    });
  }

  protected markAsLocal(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.bookingControllerViewScopeMonthApi.markAsLocal({ fromDate: this.queryText('fromDate'), toDate: this.queryText('toDate') }).subscribe({
      next: () => {
        this.reload_totalsPanel();
        this.reload_panelBookingDetails();
        this.reload_gdManageBookings();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('markAsLocal', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCreditCompany(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.navigationControllerApi.navigateToCreditCompany().subscribe({
      next: () => {
        void this.router.navigateByUrl('/credit-company');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCreditCompany', error);
        this.submitting.set(false);
      },
    });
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

  protected navigateBackToBookingsFromBillSession(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { departmentPreferenceChannelBillPaperType: this.form.getRawValue().channelBillPaperType } as unknown as BookingControllerViewScopeMonthNavigateBackToBookingsFromBillSessionRequest;
    this.bookingControllerViewScopeMonthApi.navigateBackToBookingsFromBillSession({ fromDate: this.queryText('fromDate'), toDate: this.queryText('toDate') }, body).subscribe({
      next: () => {
        void this.router.navigateByUrl('/channel-booking-by-month');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateBackToBookingsFromBillSession', error);
        this.submitting.set(false);
      },
    });
  }

  protected ajax_sessionInstanceFilter_keyup(): void {
    if (this.form.controls['sessionInstanceFilter'].invalid) {
      this.form.controls['sessionInstanceFilter'].markAsTouched();
      return;
    }
    const body = { sessionInstanceFilter: this.form.getRawValue().sessionInstanceFilter } as unknown as BookingControllerViewScopeMonthListAndFilterSessionInstancesRequest;
    this.bookingControllerViewScopeMonthApi.listAndFilterSessionInstances({ fromDate: this.queryText('fromDate'), toDate: this.queryText('toDate') }, body).subscribe({
      next: () => {
        this.reload_groupFilteredSessions();
        this.reload_gdManageBookings();
        this.reload_panelBookingDetails();
      },
      error: (error: unknown) => {
        console.error('listAndFilterSessionInstances', error);
      },
    });
  }

  protected ajax_quickSearchPhoneNumber_valueChange(): void {
    if (this.form.controls['quickSearchPhoneNumber'].invalid) {
      this.form.controls['quickSearchPhoneNumber'].markAsTouched();
      return;
    }
  }

  private reload_gdManageBookings(): void {
    this.paymentSchemeControllerApi.getPaymentSchemesForChannel().subscribe({
      next: (value) => { this.paymentSchemeController.paymentSchemesForChannel = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('paymentSchemeController.paymentSchemesForChannel', error); },
    });
  }

  private reload_groupFilteredSessions(): void {
  }

  private reload_panelBookingDetails(): void {
    this.bookingControllerViewScopeMonthApi.getFeeTotalForSelectedBill({ fromDate: this.queryText('fromDate'), toDate: this.queryText('toDate') }).subscribe({
      next: (value) => { this.bookingControllerViewScopeMonth.feeTotalForSelectedBill = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bookingControllerViewScopeMonth.feeTotalForSelectedBill', error); },
    });
  }

  private reload_totalsPanel(): void {
    this.bookingControllerViewScopeMonthApi.getFeeDiscountForSelectedBill({ fromDate: this.queryText('fromDate'), toDate: this.queryText('toDate') }).subscribe({
      next: (value) => { this.bookingControllerViewScopeMonth.feeDiscountForSelectedBill = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bookingControllerViewScopeMonth.feeDiscountForSelectedBill', error); },
    });
    this.bookingControllerViewScopeMonthApi.getFeeNetTotalForSelectedBill({ fromDate: this.queryText('fromDate'), toDate: this.queryText('toDate') }).subscribe({
      next: (value) => { this.bookingControllerViewScopeMonth.feeNetTotalForSelectedBill = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bookingControllerViewScopeMonth.feeNetTotalForSelectedBill', error); },
    });
    this.bookingControllerViewScopeMonthApi.getFeeTotalForSelectedBill({ fromDate: this.queryText('fromDate'), toDate: this.queryText('toDate') }).subscribe({
      next: (value) => { this.bookingControllerViewScopeMonth.feeTotalForSelectedBill = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bookingControllerViewScopeMonth.feeTotalForSelectedBill', error); },
    });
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
    if (text.length < 4) {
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
