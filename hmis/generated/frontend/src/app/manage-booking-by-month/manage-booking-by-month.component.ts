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
import { BookingControllerViewScopeMonthApi } from '../api/booking-controller-view-scope-month.api';
import { ChannelSearchControllerApi } from '../api/channel-search-controller.api';
import { CreditCompanyControllerApi } from '../api/credit-company-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { NavigationControllerApi } from '../api/navigation-controller.api';
import { PaymentSchemeControllerApi } from '../api/payment-scheme-controller.api';
import { BookingControllerViewScopeMonthNavigateBackToBookingsFromBillSessionRequest, CreditCompanyControllerPrepareAddRequest } from '../api/models';

@Component({
  selector: 'app-manage-booking-by-month',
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
      <span>{{ displayValues.nameWithTitle }}</span>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.name }}</span>
      <button type="button" (click)="navigateBackToBookingsFromBillSession()" [disabled]="submitting()">Back to Bookings</button>
      <!-- TODO(widget): call bound to bookingControllerViewScopeMonth.navigateToManageSessionInstance not emitted: endpoint_not_available -->
      <label class="m-2">Paper Type</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="channelBillPaperType" formControlName="channelBillPaperType">
        <option [ngValue]="null">Please Select Paper Type</option>
        @for (item of paperTypesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to channelBillPaperType not reproduced: class -->
      <button type="button" (click)="closePrinting()" [disabled]="submitting()">Close Print</button>
      <!-- TODO(widget): ui:repeat bound to sessionController.departmentPreference.channellingBillCopiesList not emitted: repeat_source_unproven -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="channelBillPaperType" formControlName="channelBillPaperType">
        <option [ngValue]="null">Please Select Paper Type</option>
        @for (item of paperTypesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to channelBillPaperType not reproduced: class -->
      <button type="button" (click)="closePrinting()" [disabled]="submitting()">Close Print</button>
      <!-- TODO(widget): ui:repeat bound to sessionController.departmentPreference.channellingBillCopiesList not emitted: repeat_source_unproven -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="channelBillPaperType" formControlName="channelBillPaperType">
        <option [ngValue]="null">Please Select Paper Type</option>
        @for (item of paperTypesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to channelBillPaperType not reproduced: class -->
      <button type="button" (click)="closePrinting()" [disabled]="submitting()">Close Print</button>
      <!-- TODO(widget): ui:repeat bound to sessionController.departmentPreference.channellingBillCopiesList not emitted: repeat_source_unproven -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="channelBillPaperType" formControlName="channelBillPaperType">
        <option [ngValue]="null">Please Select Paper Type</option>
        @for (item of paperTypesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to channelBillPaperType not reproduced: class -->
      <button type="button" (click)="closePrinting()" [disabled]="submitting()">Close Print</button>
      <!-- TODO(widget): ui:repeat bound to sessionController.departmentPreference.channellingBillCopiesList not emitted: repeat_source_unproven -->
      <span>{{ displayValues.id }}</span>
      <span>{{ displayValues.total }}</span>
      <span>{{ displayValues.discount }}</span>
      <span>{{ displayValues.netTotal }}</span>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="settlePaymentMethod" formControlName="settlePaymentMethod">
        @for (item of paymentMethodsForChannelingOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to settlePaymentMethod not reproduced: class -->
      <button type="button" (click)="settleCredit()" [disabled]="submitting()">Settle</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="creditCompany" type="text" formControlName="creditCompany" placeholder="Company (Type at least 4 letters to search)" />
      <!-- TODO(widget-attributes): attributes bound to creditCompany not reproduced: class, inputStyleClass -->
      <button type="button" (click)="navigateToCreditCompany()" [disabled]="submitting()">(+)</button>
      <button type="button" (click)="prepareAdd()" [disabled]="submitting()">(+)</button>
      <!-- TODO(widget): p:autoComplete bound to toStaff not emitted: entity_converter_not_proven:source_shape -->
      <!-- TODO(widget): p:autoComplete bound to toStaff not emitted: entity_converter_not_proven:source_shape -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="institution" type="text" formControlName="institution" />
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: autocomplete_columns_not_carried, class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="agentRefNo" type="text" formControlName="agentRefNo" class="mx-2" />
      <!-- TODO(widget-attributes): attributes bound to agentRefNo not reproduced: autocomplete, size -->
      <!-- TODO(widget): p:dataTable bound to bookingControllerViewScopeMonth.institution.agentReferenceBooks not emitted: endpoint_not_available -->
      <span>{{ displayValues.feeTotalForSelectedBill }}</span>
      <span>{{ displayValues.feeDiscountForSelectedBill }}</span>
      <span>{{ displayValues.feeNetTotalForSelectedBill }}</span>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="strTenderedValue" type="text" formControlName="strTenderedValue" class="form-control" />
      <button type="button" (click)="markAsForeignerWithBillUpdate()" [disabled]="submitting()">Mark Foreigner</button>
      <button type="button" (click)="markAsLocalWithBillUpdate()" [disabled]="submitting()">Mark Local</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentScheme" formControlName="paymentScheme">
        <option [ngValue]="null">Select Discount Scheme</option>
        @for (item of paymentSchemesForChannelOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to paymentScheme not reproduced: autoWidth -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="itemToAddToBooking" formControlName="itemToAddToBooking">
        <option [ngValue]="null">Select</option>
        @for (item of itemsAvailableToAddToBookingOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to itemToAddToBooking not reproduced: autoWidth, class -->
      <button type="button" (click)="addItemToBookingAtSettling()" [disabled]="submitting()">Add Item</button>
      <!-- TODO(widget): p:dataTable bound to bookingControllerViewScopeMonth.selectedBillSession.billItem.bill.billItems not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to bookingControllerViewScopeMonth.selectedBillSession.billItem.bill.billFeesWIthoutZeroValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:commandLink bound to nameWithTitle not emitted: widget_not_proven -->
      <button type="button" (click)="toPatientFromSearchPatients()" [disabled]="submitting()">toPatientFromSearchPatients</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <!-- TODO(widget): f:setPropertyActionListener bound to patient not emitted: widget_not_proven -->
      <span>{{ displayValues.nameWithTitle }}</span>
      <!-- TODO(widget): ui:repeat bound to bookingControllerViewScopeMonth.selectedBillSession.bill.billItems not emitted: endpoint_not_available -->
      <span>{{ displayValues.sessionDate }}</span>
      <span>{{ displayValues.startingTime }}</span>
      <span>{{ displayValues.paymentMethod }}</span>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.agentRefNo }}</span>
      <span>{{ displayValues.nameWithTitle }}</span>
      <span>{{ displayValues.createdAt }}</span>
      <span>{{ displayValues.paymentMethod }}</span>
      <span>{{ displayValues.nameWithTitle }}</span>
      <span>{{ displayValues.createdAt }}</span>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.serialNo }}</span>
      <!-- TODO(widget): output bound to bookingControllerViewScopeMonth.selectedBillSession.sessionInstance.originatingSession.startingTime not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to bookingControllerViewScopeMonth.selectedBillSession.sessionInstance.sessionDate not emitted: endpoint_not_available -->
      <span>{{ displayValues.paymentMethod }}</span>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.agentRefNo }}</span>
      <span>{{ displayValues.nameWithTitle }}</span>
      <span>{{ displayValues.createdAt }}</span>
      <span>{{ displayValues.createdAt }}</span>
      <span>{{ displayValues.paymentMethod }}</span>
      <span>{{ displayValues.nameWithTitle }}</span>
      <span>{{ displayValues.createdAt }}</span>
      <span>{{ displayValues.deptId }}</span>
      <span>{{ displayValues.paymentMethod }}</span>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.agentRefNo }}</span>
      <span>{{ displayValues.nameWithTitle }}</span>
      <span>{{ displayValues.createdAt }}</span>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.serialNo }}</span>
      <!-- TODO(widget): output bound to bookingControllerViewScopeMonth.selectedBillSession.referenceBillSession.sessionInstance.originatingSession.startingTime not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to bookingControllerViewScopeMonth.selectedBillSession.sessionInstance.sessionDate not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to bookingControllerViewScopeMonth.selectedBillSession.referenceBillSession.bill.createdAt not emitted: endpoint_not_available -->
      <span>{{ displayValues.paymentMethod }}</span>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.agentRefNo }}</span>
      <span>{{ displayValues.nameWithTitle }}</span>
      <span>{{ displayValues.createdAt }}</span>
      <span>{{ displayValues.paymentMethod }}</span>
      <span>{{ displayValues.nameWithTitle }}</span>
      <span>{{ displayValues.createdAt }}</span>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.serialNo }}</span>
      <!-- TODO(widget): output bound to bookingControllerViewScopeMonth.selectedBillSession.referenceBillSession.sessionInstance.originatingSession.startingTime not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to bookingControllerViewScopeMonth.selectedBillSession.referenceBillSession.sessionInstance.sessionDate not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to bookingControllerViewScopeMonth.selectedBillSession.referenceBillSession.bill.createdAt not emitted: endpoint_not_available -->
      <span>{{ displayValues.paymentMethod }}</span>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.agentRefNo }}</span>
      <span>{{ displayValues.nameWithTitle }}</span>
      <span>{{ displayValues.createdAt }}</span>
      <span>{{ displayValues.paymentMethod }}</span>
      <span>{{ displayValues.nameWithTitle }}</span>
      <span>{{ displayValues.createdAt }}</span>
      <button type="button" (click)="toReprintAsOriginal()" [disabled]="submitting()">To Print as Original</button>
      <button type="button" (click)="toPrintOnlineBill()" [disabled]="submitting()">To Print Online Booking</button>
      <button type="button" (click)="toReprintAsDuplicate()" [disabled]="submitting()">To Print as Duplicate</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="channelBillPaperType" formControlName="channelBillPaperType">
        <option [ngValue]="null">Please Select Paper Type</option>
        @for (item of paperTypesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to channelBillPaperType not reproduced: class -->
      <button type="button" (click)="closePrinting()" [disabled]="submitting()">Close Print</button>
      <!-- TODO(widget): ui:repeat bound to sessionController.departmentPreference.channellingBillCopiesList not emitted: repeat_source_unproven -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="cancelPaymentMethod" formControlName="cancelPaymentMethod">
        <option [ngValue]="null">Select Cancel Payment Method</option>
        @for (item of paymentMethodsForChannelAgentSettleOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="channelBillPaperType" formControlName="channelBillPaperType">
        <option [ngValue]="null">Please Select Paper Type</option>
        @for (item of paperTypesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget): ui:repeat bound to sessionController.departmentPreference.channellingBillCopiesList not emitted: repeat_source_unproven -->
      <dialog id="dlg_confirmationDialog">
        <header>Confirmation</header>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="comment" formControlName="comment">
          <option value="">Select or enter a comment</option>
          <!-- TODO(options): not emitted: item_attributes_unsupported -->
        </select>
        <!-- TODO(widget-attributes): attributes bound to comment not reproduced: class, editable, filter, filterMatchMode, placeholder -->
        <button type="button" (click)="channelBookingCancel()" [disabled]="submitting()">Yes</button>
        <button type="button" (click)="hide_confirmationDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:minHeight -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="refundPaymentMethod" formControlName="refundPaymentMethod">
        <option [ngValue]="null">Select Cancel Payment Method</option>
        @for (item of paymentMethodsForChannelAgentSettleOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <span>{{ displayValues.refundableTotal }}</span>
      <!-- TODO(widget): p:dataTable bound to bookingControllerViewScopeMonth.billSession.bill.billFeesWIthoutZeroValue not emitted: endpoint_not_available -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="commentR" formControlName="commentR">
        <option value="">Select or enter a comment</option>
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to commentR not reproduced: class, editable, filter, filterMatchMode, placeholder -->
      <button type="button" (click)="channelBookingRefund()" [disabled]="submitting()">channelBookingRefund</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <button type="button" (click)="changePatient()" [disabled]="submitting()">Change Patient</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="name" type="text" formControlName="name" />
      <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="phone" type="text" formControlName="phone" />
      <!-- TODO(widget-attributes): attributes bound to phone not reproduced: autocomplete -->
      <!-- TODO(widget): ui:repeat bound to bookingControllerViewScopeMonth.selectedBillSession.bill.billItems not emitted: endpoint_not_available -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="serealNo" type="text" formControlName="serealNo" />
      <!-- TODO(widget-attributes): attributes bound to serealNo not reproduced: autocomplete -->
      <button type="button" (click)="updatePatient()" [disabled]="submitting()">Update Patient</button>
      <button type="button" (click)="updateSerial()" [disabled]="submitting()">Update Serial</button>
      <!-- TODO(widget): p:selectBooleanButton bound to absent not emitted: widget_attributes_unsupported (disabled) -->
      <!-- TODO(widget): p:calendar bound to fromDate not emitted: widget_type_unproven -->
      <!-- TODO(widget): p:calendar bound to toDate not emitted: widget_type_unproven -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="txtSearch" type="text" formControlName="txtSearch" placeholder="ID" />
      <button type="button" (click)="searchForBillSessions()" [disabled]="submitting()">Search</button>
      <!-- TODO(widget): p:dataTable bound to channelSearchController.searchedBillSessions not emitted: table_attributes_unsupported (filteredValue) -->
      <!-- TODO(widget): p:command bound to navigateToNurseView not emitted: command_script_not_carried:onclick -->
      <button type="button" (click)="navigateToDoctorView()" [disabled]="submitting()">Doctor View </button>
      <button type="button" (click)="navigateToSessionView()" [disabled]="submitting()">Session View </button>
      <button type="button" (click)="navigateToPhoneView()" [disabled]="submitting()">Phone View </button>
      <button type="button" (click)="navigateToUserView()" [disabled]="submitting()">User View </button>
      <button type="button" (click)="paySelectedDoctor()" [disabled]="submitting()">Pay Selected Doctor</button>
      <button type="button" (click)="sessionReschedule()" [disabled]="submitting()">Reshedule</button>
      <button type="button" (click)="fillSessionInstanceByDoctor()" [disabled]="submitting()">FIll</button>
      <!-- TODO(widget): p:dataTable bound to bookingControllerViewScopeMonth.sessionInstanceByDoctor not emitted: table_attributes_unsupported (selection, selectionMode) -->
      <!-- TODO(p:ajax event=change listener=#&#123;bookingControllerViewScopeMonth.calculateSelectedBillSessionTotalForSettlingByBillFees()&#125; process=&#64;this update=gdManageBookings :#&#123;p:resolveFirstComponentWithId(&#39;totalsPanel&#39;,view).clientId&#125; paymentDetails lstItems panelBillDetailsForSettling) bound to settlePaymentMethod: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;totalsPanel&#39; -->
      <!-- TODO(f:ajax event=itemSelect process=&#64;this update=#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39;,view).clientId&#125;  #&#123;p:resolveFirstComponentWithId(&#39;tblRequests&#39;,view).clientId&#125; #&#123;p:resolveFirstComponentWithId(&#39;tblBillItem&#39;,view).clientId&#125;) bound to creditCompany: ajax_event_unsupported:itemSelect -->
      <!-- TODO(p:ajax event=itemSelect process=&#64;this update=#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39;,view).clientId&#125;  #&#123;p:resolveFirstComponentWithId(&#39;tblRequests&#39;,view).clientId&#125; #&#123;p:resolveFirstComponentWithId(&#39;tblBillItem&#39;,view).clientId&#125;) bound to bookingControllerViewScopeMonth.toStaff: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=itemSelect process=&#64;this update=#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39;,view).clientId&#125;  #&#123;p:resolveFirstComponentWithId(&#39;tblRequests&#39;,view).clientId&#125; #&#123;p:resolveFirstComponentWithId(&#39;tblBillItem&#39;,view).clientId&#125;) bound to bookingControllerViewScopeMonth.toStaff: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=itemSelect listener=#&#123;bookingControllerViewScopeMonth.validateAgentBalance()&#125; process=&#64;this update=balance2 totalsPanel agRefLbl agRefTxt :#&#123;p:resolveFirstComponentWithId(&#39;agRefLbl&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;tblAgentBooks&#39;,view).clientId&#125; gdManageBookings) bound to institution: ajax_event_unsupported:itemSelect -->
      <!-- TODO(p:ajax event=keyup process=paid update=balance) bound to strTenderedValue: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=gpLocalForeign totalsPanel paymentDetails tblBillFeesForAddingNewItem tblBillItemsForAddingNewItem gdManageBookings msg) bound to bookingControllerViewScopeMonth.markAsForeignerWithBillUpdate: ajax_update_target_static:gpLocalForeign -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=gpLocalForeign totalsPanel paymentDetails tblBillFeesForAddingNewItem tblBillItemsForAddingNewItem gdManageBookings msg) bound to bookingControllerViewScopeMonth.markAsLocalWithBillUpdate: ajax_update_target_static:gpLocalForeign -->
      <!-- TODO(p:ajax event=change listener=#&#123;bookingControllerViewScopeMonth.calculateSelectedBillSessionTotalForSettlingByBillFees()&#125; process=&#64;this update=gdManageBookings :#&#123;p:resolveFirstComponentWithId(&#39;totalsPanel&#39;,view).clientId&#125; paymentDetails lstItems panelBillDetailsForSettling) bound to paymentScheme: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;totalsPanel&#39; -->
      <!-- TODO(p:commandButton class=ui-button-success event=action process=lstItems btnAddItem update=&#64;form) bound to bookingControllerViewScopeMonth.addItemToBookingAtSettling: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-danger event=action process=&#64;this update=&#64;form) bound to bookingControllerViewScopeMonth.removeAddedAditionalItem: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=my-2 ui-button-danger event=action onclick=PF(&#39;confirmationDialog&#39;).show();) bound to offset:127369: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=itemSelect process=&#64;this update=gpCancelBillPreview) bound to channelBillPaperType: ajax_event_unsupported:itemSelect -->
      <!-- TODO(p:commandButton class=ui-button event=action process=&#64;this update=gpCancelBillPreview) bound to offset:128937: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;confirmationDialog&#39;).hide();) bound to offset:134436: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=blur listener=#&#123;bookingControllerViewScopeMonth.calRefundTotal()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;tot&#39;,view).clientId&#125;) bound to bi.tmpChangedValue: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=blur listener=#&#123;bookingControllerViewScopeMonth.checkRefundTotal()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;tot&#39;,view).clientId&#125; &#64;this) bound to bi.tmpChangedValue: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=click listener=#&#123;bookingControllerViewScopeMonth.calRefundTotal()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;tot&#39;,view).clientId&#125;) bound to bookingControllerViewScopeMonth.copyValue: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;tot&#39; -->
      <!-- TODO(f:ajax event=click listener=#&#123;bookingControllerViewScopeMonth.checkRefundTotal()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;tot&#39;,view).clientId&#125; &#64;this) bound to bookingControllerViewScopeMonth.copyValue: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;tot&#39; -->
      <!-- TODO(f:ajax event=click listener=#&#123;bookingControllerViewScopeMonth.calRefundTotal()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;tot&#39;,view).clientId&#125;) bound to bookingControllerViewScopeMonth.channelBookingRefund: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;tot&#39; -->
      <!-- TODO(f:ajax event=click listener=#&#123;bookingControllerViewScopeMonth.checkRefundTotal()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;tot&#39;,view).clientId&#125; &#64;this) bound to bookingControllerViewScopeMonth.channelBookingRefund: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;tot&#39; -->
      <!-- TODO(p:ajax event= listener=#&#123;bookingControllerViewScopeMonth.updateSelectedBillSessionPatient()&#125; process=&#64;this) bound to bookingControllerViewScopeMonth.selectedBillSession.absent: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=m-1 event=action process=btnFill update=lstSelect) bound to bookingControllerViewScopeMonth.fillSessionInstanceByDoctor: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class ManageBookingByMonthComponent implements OnInit, OnDestroy {
  protected readonly submitting = signal(false);

  protected readonly paperTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly paymentMethodsForChannelingOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly paymentSchemesForChannelOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Item>); not extracted yet
  protected readonly itemsAvailableToAddToBookingOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly paymentMethodsForChannelAgentSettleOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { nameWithTitle: string; name: string; id: number; total: number; discount: number; netTotal: number; feeTotalForSelectedBill: number; feeDiscountForSelectedBill: number; feeNetTotalForSelectedBill: number; sessionDate: string; startingTime: string; paymentMethod: unknown; agentRefNo: string; createdAt: string; serialNo: number; deptId: string; refundableTotal: number } = { nameWithTitle: '', name: '', id: 0, total: 0, discount: 0, netTotal: 0, feeTotalForSelectedBill: 0, feeDiscountForSelectedBill: 0, feeNetTotalForSelectedBill: 0, sessionDate: '', startingTime: '', paymentMethod: null, agentRefNo: '', createdAt: '', serialNo: 0, deptId: '', refundableTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    channelBillPaperType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    settlePaymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    creditCompany: [''],
    institution: [''],
    agentRefNo: [''],
    strTenderedValue: [''],
    paymentScheme: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    itemToAddToBooking: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    cancelPaymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    comment: [''],
    refundPaymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    commentR: [''],
    name: [''],
    phone: [''],
    serealNo: [0],
    txtSearch: [''],
  });


  protected bookingControllerViewScopeMonth: { feeTotalForSelectedBill: number | null; feeDiscountForSelectedBill: number | null; feeNetTotalForSelectedBill: number | null; itemsAvailableToAddToBooking: Record<string, string>[]; refundableTotal: number | null } = { feeTotalForSelectedBill: null, feeDiscountForSelectedBill: null, feeNetTotalForSelectedBill: null, itemsAvailableToAddToBooking: [], refundableTotal: null };

  protected channelSearchController: { fromDate: string | null; toDate: string | null; txtSearch: string | null } = { fromDate: null, toDate: null, txtSearch: null };

  protected enumController: { paymentMethodsForChannelAgentSettle: Record<string, string>[] } = { paymentMethodsForChannelAgentSettle: [] };

  protected paymentSchemeController: { paymentSchemesForChannel: Record<string, string>[] } = { paymentSchemesForChannel: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly bookingControllerViewScopeMonthApi: BookingControllerViewScopeMonthApi,
    private readonly channelSearchControllerApi: ChannelSearchControllerApi,
    private readonly creditCompanyControllerApi: CreditCompanyControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly navigationControllerApi: NavigationControllerApi,
    private readonly paymentSchemeControllerApi: PaymentSchemeControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/channel/manage_booking_by_month.xhtml@9141)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/channel/manage_booking_by_month.xhtml@15265)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/channel/manage_booking_by_month.xhtml@21462)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/channel/manage_booking_by_month.xhtml@121038)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/channel/manage_booking_by_month.xhtml@129440)
  // TODO(nav): outcome "channel_patient_view_today" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/channel/manage_booking_by_month.xhtml@166923)
  // TODO(nav): outcome "channel_doctor_view_today" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/channel/manage_booking_by_month.xhtml@167185)
  // TODO(nav): outcome "/channel/session_instance_by_month?faces-redirect=true" -> /session-instance-by-month; action method navigateToManageSessionInstance(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/channel/manage_booking_by_month.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-channel-manage-booking-by-month-xhtml');
    this.bookingControllerViewScopeMonthApi.getFeeTotalForSelectedBill().subscribe({
      next: (value) => { this.bookingControllerViewScopeMonth.feeTotalForSelectedBill = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bookingControllerViewScopeMonth.feeTotalForSelectedBill', error); },
    });
    this.bookingControllerViewScopeMonthApi.getFeeDiscountForSelectedBill().subscribe({
      next: (value) => { this.bookingControllerViewScopeMonth.feeDiscountForSelectedBill = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bookingControllerViewScopeMonth.feeDiscountForSelectedBill', error); },
    });
    this.bookingControllerViewScopeMonthApi.getFeeNetTotalForSelectedBill().subscribe({
      next: (value) => { this.bookingControllerViewScopeMonth.feeNetTotalForSelectedBill = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bookingControllerViewScopeMonth.feeNetTotalForSelectedBill', error); },
    });
    this.paymentSchemeControllerApi.getPaymentSchemesForChannel().subscribe({
      next: (value) => { this.paymentSchemeController.paymentSchemesForChannel = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('paymentSchemeController.paymentSchemesForChannel', error); },
    });
    this.bookingControllerViewScopeMonthApi.getItemsAvailableToAddToBooking().subscribe({
      next: (value) => { this.bookingControllerViewScopeMonth.itemsAvailableToAddToBooking = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bookingControllerViewScopeMonth.itemsAvailableToAddToBooking', error); },
    });
    this.enumControllerApi.getPaymentMethodsForChannelAgentSettle().subscribe({
      next: (value) => { this.enumController.paymentMethodsForChannelAgentSettle = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForChannelAgentSettle', error); },
    });
    this.bookingControllerViewScopeMonthApi.getRefundableTotal().subscribe({
      next: (value) => { this.bookingControllerViewScopeMonth.refundableTotal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bookingControllerViewScopeMonth.refundableTotal', error); },
    });
    this.channelSearchControllerApi.getFromDate().subscribe({
      next: (value) => { this.channelSearchController.fromDate = value; /* TODO(read): scalar_control_not_proven: channelSearchController.fromDate */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('channelSearchController.fromDate', error); },
    });
    this.channelSearchControllerApi.getToDate().subscribe({
      next: (value) => { this.channelSearchController.toDate = value; /* TODO(read): scalar_control_not_proven: channelSearchController.toDate */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('channelSearchController.toDate', error); },
    });
    this.channelSearchControllerApi.getTxtSearch().subscribe({
      next: (value) => { this.channelSearchController.txtSearch = value; if (value != null) { this.form.patchValue({ txtSearch: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('channelSearchController.txtSearch', error); },
    });
    this.enumControllerApi.getPaperTypes$2().subscribe({
      next: (value) => { this.paperTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paperTypes~2 items', error); },
    });
    this.enumControllerApi.getPaymentMethodsForChanneling$1().subscribe({
      next: (value) => { this.paymentMethodsForChannelingOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForChanneling~1 items', error); },
    });
    this.paymentSchemeControllerApi.getPaymentSchemesForChannel().subscribe({
      next: (value) => { this.paymentSchemesForChannelOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('paymentSchemeController.paymentSchemesForChannel items', error); },
    });
    this.enumControllerApi.getPaymentMethodsForChannelAgentSettle().subscribe({
      next: (value) => { this.paymentMethodsForChannelAgentSettleOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForChannelAgentSettle items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('settlePaymentMethod', this.paymentMethodsForChannelingOptions(), (item) => item.value);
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

  protected navigateBackToBookingsFromBillSession(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { departmentPreferenceChannelBillPaperType: this.form.getRawValue().channelBillPaperType } as unknown as BookingControllerViewScopeMonthNavigateBackToBookingsFromBillSessionRequest;
    this.bookingControllerViewScopeMonthApi.navigateBackToBookingsFromBillSession({  }, body).subscribe({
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

  protected closePrinting(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bookingControllerViewScopeMonth.closePrinting
    // business logic not yet extracted for closePrinting — see eir::uir's module docs
    console.warn("closePrinting: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected settleCredit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bookingControllerViewScopeMonth.settleCredit
    // business logic not yet extracted for settleCredit — see eir::uir's module docs
    console.warn("settleCredit: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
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
    // TODO(call): record_control_not_proven: creditCompanyController.prepareAdd
    // business logic not yet extracted for prepareAdd — see eir::uir's module docs
    console.warn("prepareAdd: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected markAsForeignerWithBillUpdate(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.bookingControllerViewScopeMonthApi.markAsForeignerWithBillUpdate().subscribe({
      next: () => {
        this.reload_totalsPanel();
        this.reload_paymentDetails();
        this.reload_tblBillFeesForAddingNewItem();
        this.reload_tblBillItemsForAddingNewItem();
        this.reload_gdManageBookings();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('markAsForeignerWithBillUpdate', error);
        this.submitting.set(false);
      },
    });
  }

  protected markAsLocalWithBillUpdate(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.bookingControllerViewScopeMonthApi.markAsLocalWithBillUpdate().subscribe({
      next: () => {
        this.reload_totalsPanel();
        this.reload_paymentDetails();
        this.reload_tblBillFeesForAddingNewItem();
        this.reload_tblBillItemsForAddingNewItem();
        this.reload_gdManageBookings();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('markAsLocalWithBillUpdate', error);
        this.submitting.set(false);
      },
    });
  }

  protected addItemToBookingAtSettling(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bookingControllerViewScopeMonth.addItemToBookingAtSettling
    // business logic not yet extracted for addItemToBookingAtSettling — see eir::uir's module docs
    console.warn("addItemToBookingAtSettling: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected toPatientFromSearchPatients(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: patientController.toPatientFromSearchPatients
    // business logic not yet extracted for toPatientFromSearchPatients — see eir::uir's module docs
    console.warn("toPatientFromSearchPatients: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/channel/manage_booking_by_month.xhtml)
    this.submitting.set(false);
  }

  protected toReprintAsOriginal(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bookingControllerViewScopeMonth.toReprintAsOriginal
    // business logic not yet extracted for toReprintAsOriginal — see eir::uir's module docs
    console.warn("toReprintAsOriginal: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected toPrintOnlineBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bookingControllerViewScopeMonth.toPrintOnlineBill
    // business logic not yet extracted for toPrintOnlineBill — see eir::uir's module docs
    console.warn("toPrintOnlineBill: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected toReprintAsDuplicate(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bookingControllerViewScopeMonth.toReprintAsDuplicate
    // business logic not yet extracted for toReprintAsDuplicate — see eir::uir's module docs
    console.warn("toReprintAsDuplicate: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected channelBookingCancel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bookingControllerViewScopeMonth.channelBookingCancel
    // business logic not yet extracted for channelBookingCancel — see eir::uir's module docs
    console.warn("channelBookingCancel: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected channelBookingRefund(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bookingControllerViewScopeMonth.channelBookingRefund
    // business logic not yet extracted for channelBookingRefund — see eir::uir's module docs
    console.warn("channelBookingRefund: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected changePatient(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bookingControllerViewScopeMonth.changePatient
    // business logic not yet extracted for changePatient — see eir::uir's module docs
    console.warn("changePatient: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/channel/manage_booking_by_month.xhtml)
    this.submitting.set(false);
  }

  protected updatePatient(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bookingControllerViewScopeMonth.updatePatient
    // business logic not yet extracted for updatePatient — see eir::uir's module docs
    console.warn("updatePatient: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected updateSerial(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bookingControllerViewScopeMonth.updateSerial
    // business logic not yet extracted for updateSerial — see eir::uir's module docs
    console.warn("updateSerial: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected searchForBillSessions(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): ajax_process_target_unresolved:btnBsSearch: channelSearchController.searchForBillSessions
    // business logic not yet extracted for searchForBillSessions — see eir::uir's module docs
    console.warn("searchForBillSessions: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToDoctorView(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bookingControllerViewScopeMonth.navigateToDoctorView
    // business logic not yet extracted for navigateToDoctorView — see eir::uir's module docs
    console.warn("navigateToDoctorView: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/channel/manage_booking_by_month.xhtml)
    this.submitting.set(false);
  }

  protected navigateToSessionView(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bookingControllerViewScopeMonth.navigateToSessionView
    // business logic not yet extracted for navigateToSessionView — see eir::uir's module docs
    console.warn("navigateToSessionView: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/channel/manage_booking_by_month.xhtml)
    this.submitting.set(false);
  }

  protected navigateToPhoneView(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bookingControllerViewScopeMonth.navigateToPhoneView
    // business logic not yet extracted for navigateToPhoneView — see eir::uir's module docs
    console.warn("navigateToPhoneView: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/channel/manage_booking_by_month.xhtml)
    this.submitting.set(false);
  }

  protected navigateToUserView(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bookingControllerViewScopeMonth.navigateToUserView
    // business logic not yet extracted for navigateToUserView — see eir::uir's module docs
    console.warn("navigateToUserView: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/channel/manage_booking_by_month.xhtml)
    this.submitting.set(false);
  }

  protected paySelectedDoctor(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bookingControllerViewScopeMonth.paySelectedDoctor
    // business logic not yet extracted for paySelectedDoctor — see eir::uir's module docs
    console.warn("paySelectedDoctor: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/channel/manage_booking_by_month.xhtml)
    this.submitting.set(false);
  }

  protected sessionReschedule(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bookingControllerViewScopeMonth.sessionReschedule
    // business logic not yet extracted for sessionReschedule — see eir::uir's module docs
    console.warn("sessionReschedule: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected fillSessionInstanceByDoctor(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bookingControllerViewScopeMonth.fillSessionInstanceByDoctor
    // business logic not yet extracted for fillSessionInstanceByDoctor — see eir::uir's module docs
    console.warn("fillSessionInstanceByDoctor: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  private reload_gdManageBookings(): void {
    this.paymentSchemeControllerApi.getPaymentSchemesForChannel().subscribe({
      next: (value) => { this.paymentSchemeController.paymentSchemesForChannel = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('paymentSchemeController.paymentSchemesForChannel', error); },
    });
  }

  private reload_paymentDetails(): void {
  }

  private reload_tblBillFeesForAddingNewItem(): void {
  }

  private reload_tblBillItemsForAddingNewItem(): void {
  }

  private reload_totalsPanel(): void {
    this.bookingControllerViewScopeMonthApi.getFeeDiscountForSelectedBill().subscribe({
      next: (value) => { this.bookingControllerViewScopeMonth.feeDiscountForSelectedBill = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bookingControllerViewScopeMonth.feeDiscountForSelectedBill', error); },
    });
    this.bookingControllerViewScopeMonthApi.getFeeNetTotalForSelectedBill().subscribe({
      next: (value) => { this.bookingControllerViewScopeMonth.feeNetTotalForSelectedBill = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bookingControllerViewScopeMonth.feeNetTotalForSelectedBill', error); },
    });
    this.bookingControllerViewScopeMonthApi.getFeeTotalForSelectedBill().subscribe({
      next: (value) => { this.bookingControllerViewScopeMonth.feeTotalForSelectedBill = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bookingControllerViewScopeMonth.feeTotalForSelectedBill', error); },
    });
  }

  protected show_confirmationDialog(): void {
    (document.getElementById('dlg_confirmationDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_confirmationDialog(): void {
    (document.getElementById('dlg_confirmationDialog') as HTMLDialogElement | null)?.close();
  }
}
