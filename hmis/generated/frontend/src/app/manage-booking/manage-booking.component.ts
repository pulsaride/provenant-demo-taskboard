import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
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
import { BillControllerApi } from '../api/bill-controller.api';
import { BookingControllerApi } from '../api/booking-controller.api';
import { ChannelBillControllerApi } from '../api/channel-bill-controller.api';
import { ChannelSearchControllerApi } from '../api/channel-search-controller.api';
import { CreditCompanyControllerApi } from '../api/credit-company-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { NavigationControllerApi } from '../api/navigation-controller.api';
import { BookingControllerSessionInstanceByDoctorView, ChannelBillControllerInstitutionView, CreditCompanyControllerPrepareAddRequest, PaymentMethod } from '../api/models';

@Component({
  selector: 'app-manage-booking',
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
      <button type="button" (click)="navigateToAddBooking()" [disabled]="submitting()">Add New Booking</button>
      <button type="button" (click)="navigateBackToBookings()" [disabled]="submitting()">Back to Bookings</button>
      <!-- TODO(widget): p:commandLink bound to nameWithTitle not emitted: widget_not_proven -->
      <button type="button" (click)="toPatientFromSearchPatients()" [disabled]="submitting()">toPatientFromSearchPatients</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <!-- TODO(widget): f:setPropertyActionListener bound to patient not emitted: widget_not_proven -->
      <span>{{ displayValues.nameWithTitle }}</span>
      <!-- TODO(widget): ui:repeat bound to bookingController.selectedBillSession.bill.billItems not emitted: endpoint_not_available -->
      <span>{{ displayValues.sessionDate }}</span>
      <span>{{ displayValues.startingTime }}</span>
      <span>{{ displayValues.paymentMethod }}</span>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.agentRefNo }}</span>
      <span>{{ displayValues.nameWithTitle }}</span>
      <span>{{ displayValues.createdAt }}</span>
      <span>{{ displayValues.createdAt }}</span>
      <span>{{ displayValues.paymentMethod }}</span>
      <span>{{ displayValues.nameWithTitle }}</span>
      <span>{{ displayValues.createdAt }}</span>
      <!-- TODO(widget): p:commandLink bound to nameWithTitle not emitted: widget_not_proven -->
      <button type="button" (click)="toPatientFromSearchPatients()" [disabled]="submitting()">toPatientFromSearchPatients</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <!-- TODO(widget): f:setPropertyActionListener bound to patient not emitted: widget_not_proven -->
      <span>{{ displayValues.nameWithTitle }}</span>
      <!-- TODO(widget): ui:repeat bound to bookingController.selectedBillSession.bill.billItems not emitted: endpoint_not_available -->
      <span>{{ displayValues.sessionDate }}</span>
      <span>{{ displayValues.startingTime }}</span>
      <span>{{ displayValues.deptId }}</span>
      <span>{{ displayValues.paymentMethod }}</span>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.agentRefNo }}</span>
      <span>{{ displayValues.nameWithTitle }}</span>
      <span>{{ displayValues.createdAt }}</span>
      <span>{{ displayValues.paymentMethod }}</span>
      <span>{{ displayValues.nameWithTitle }}</span>
      <span>{{ displayValues.createdAt }}</span>
      <span>{{ displayValues.paymentMethod }}</span>
      <span>{{ displayValues.nameWithTitle }}</span>
      <span>{{ displayValues.createdAt }}</span>
      <span>{{ displayValues.paymentMethod }}</span>
      <span>{{ displayValues.netTotal }}</span>
      <span>{{ displayValues.nameWithTitle }}</span>
      <span>{{ displayValues.createdAt }}</span>
      <!-- TODO(widget): p:commandLink bound to nameWithTitle not emitted: widget_not_proven -->
      <button type="button" (click)="toPatientFromSearchPatients()" [disabled]="submitting()">toPatientFromSearchPatients</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <!-- TODO(widget): f:setPropertyActionListener bound to patient not emitted: widget_not_proven -->
      <span>{{ displayValues.nameWithTitle }}</span>
      <!-- TODO(widget): ui:repeat bound to bookingController.selectedBillSession.bill.billItems not emitted: endpoint_not_available -->
      <span>{{ displayValues.sessionDate }}</span>
      <span>{{ displayValues.startingTime }}</span>
      <span>{{ displayValues.paymentMethod }}</span>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.agentRefNo }}</span>
      <span>{{ displayValues.nameWithTitle }}</span>
      <span>{{ displayValues.createdAt }}</span>
      <span>{{ displayValues.createdAt }}</span>
      <span>{{ displayValues.deptId }}</span>
      <span>{{ displayValues.paymentMethod }}</span>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.nameWithTitle }}</span>
      <span>{{ displayValues.createdAt }}</span>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.serialNo }}</span>
      <!-- TODO(widget): output bound to bookingController.selectedBillSession.rescheduledFromBillSession.sessionInstance.originatingSession.startingTime not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to bookingController.selectedBillSession.rescheduledFromBillSession.bill.createdAt not emitted: endpoint_not_available -->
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
      <!-- TODO(widget): output bound to bookingController.selectedBillSession.rescheduledToBillSession.sessionInstance.originatingSession.startingTime not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to bookingController.selectedBillSession.rescheduledToBillSession.sessionInstance.sessionDate not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to bookingController.selectedBillSession.rescheduledToBillSession.bill.createdAt not emitted: endpoint_not_available -->
      <span>{{ displayValues.paymentMethod }}</span>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.agentRefNo }}</span>
      <span>{{ displayValues.nameWithTitle }}</span>
      <span>{{ displayValues.createdAt }}</span>
      <span>{{ displayValues.paymentMethod }}</span>
      <span>{{ displayValues.nameWithTitle }}</span>
      <span>{{ displayValues.createdAt }}</span>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="channelBillPaperType" formControlName="channelBillPaperType">
        <option [ngValue]="null">Please Select Paper Type</option>
        @for (item of paperTypesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to channelBillPaperType not reproduced: class -->
      <!-- TODO(widget): ui:repeat bound to sessionController.departmentPreference.channellingBillCopiesList not emitted: repeat_source_unproven -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="channelBillPaperType" formControlName="channelBillPaperType">
        <option [ngValue]="null">Please Select Paper Type</option>
        @for (item of paperTypesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to channelBillPaperType not reproduced: class -->
      <!-- TODO(widget): ui:repeat bound to sessionController.departmentPreference.channellingBillCopiesList not emitted: repeat_source_unproven -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="channelBillPaperType" formControlName="channelBillPaperType">
        <option [ngValue]="null">Please Select Paper Type</option>
        @for (item of paperTypesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to channelBillPaperType not reproduced: class -->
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
        <p>Are you sure you want to cancel the channel booking?</p>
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
      <!-- TODO(widget): p:dataTable bound to channelBillController.billSession.bill.billFees not emitted: endpoint_not_available -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="channelBillPaperType" formControlName="channelBillPaperType">
        <option [ngValue]="null">Please Select Paper Type</option>
        @for (item of paperTypesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget): ui:repeat bound to sessionController.departmentPreference.channellingBillCopiesList not emitted: repeat_source_unproven -->
      <dialog id="dlg_confirmationRefundDialog">
        <header>Confirmation</header>
        <p>Are you sure you want to refund the channel booking?</p>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="commentR" formControlName="commentR">
          <option value="">Select or enter a comment</option>
          <!-- TODO(options): not emitted: item_attributes_unsupported -->
        </select>
        <!-- TODO(widget-attributes): attributes bound to commentR not reproduced: class, editable, filter, filterMatchMode, placeholder -->
        <button type="button" (click)="channelBookingRefund()" [disabled]="submitting()">Yes</button>
        <button type="button" (click)="hide_confirmationRefundDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:minHeight -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <!-- TODO(widget): p:selectOneMenu bound to settlePaymentMethod not emitted: widget_attributes_unsupported (rendered) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="settleInstitution" type="text" formControlName="settleInstitution" />
      <!-- TODO(widget-attributes): attributes bound to settleInstitution not reproduced: autocomplete_columns_not_carried -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="settleAgentRefNo" type="text" formControlName="settleAgentRefNo" />
      <!-- TODO(widget-attributes): attributes bound to settleAgentRefNo not reproduced: autocomplete -->
      <span>{{ displayValues.ballance }}</span>
      <button type="button" (click)="navigateToSettleBooking()" [disabled]="submitting()">Settle Credit Booking</button>
      <dialog id="dlg_dlgPreSettle">
        <header>Choose Payment Method</header>
        <button type="button" (click)="settleCreditWithCash()" [disabled]="submitting()">settleCreditWithCash</button>
        <!-- TODO(ui_text): command_text_not_extracted -->
        <button type="button" (click)="settleCreditWithCard()" [disabled]="submitting()">settleCreditWithCard</button>
        <!-- TODO(ui_text): command_text_not_extracted -->
        <button type="button" (click)="settleCreditWithCredit()" [disabled]="submitting()">settleCreditWithCredit</button>
        <!-- TODO(ui_text): command_text_not_extracted -->
        <button type="button" (click)="hide_dlgPreSettle()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:height -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <dialog id="dlg_dlgSettle">
        <header>Booked</header>
        <button type="button" (click)="navigateBackToBookingsLoagingBillSessions()" [disabled]="submitting()">Back to Channel Booking</button>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="channelBillPaperType" formControlName="channelBillPaperType">
          <option [ngValue]="null">Please Select Paper Type</option>
          @for (item of paperTypesOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget): ui:repeat bound to sessionController.departmentPreference.channellingBillCopiesList not emitted: repeat_source_unproven -->
        <button type="button" (click)="hide_dlgSettle()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:height -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:onShow -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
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
      <select id="channelBillPaperType" formControlName="channelBillPaperType">
        <option [ngValue]="null">Please Select Paper Type</option>
        @for (item of paperTypesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget): ui:repeat bound to sessionController.departmentPreference.channellingBillCopiesList not emitted: repeat_source_unproven -->
      <button type="button" (click)="changePatient()" [disabled]="submitting()">Change Patient</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="title" formControlName="title">
        @for (item of titleOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="name" type="text" formControlName="name" />
      <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="phone" type="text" formControlName="phone" />
      <!-- TODO(widget-attributes): attributes bound to phone not reproduced: autocomplete -->
      <!-- TODO(widget): ui:repeat bound to bookingController.selectedBillSession.bill.billItems not emitted: endpoint_not_available -->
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
      <button type="button" (click)="navigateToDoctorView()" [disabled]="submitting()">Doctor View  </button>
      <button type="button" (click)="navigateToSessionView()" [disabled]="submitting()">Session View  </button>
      <button type="button" (click)="navigateToPhoneView()" [disabled]="submitting()">Phone View  </button>
      <button type="button" (click)="navigateToUserView()" [disabled]="submitting()">User View  </button>
      <button type="button" (click)="paySelectedDoctor()" [disabled]="submitting()">Pay Selected Doctor</button>
      <button type="button" (click)="sessionReschedule()" [disabled]="submitting()">Reshedule </button>
      <button type="button" (click)="fillSessionInstanceByDoctor()" [disabled]="submitting()">FIll</button>
      <!-- TODO(widget): p:dataTable bound to bookingController.sessionInstanceByDoctor not emitted: table_attributes_unsupported (selection, selectionMode) -->
      <!-- TODO(p:commandButton class=my-2 ui-button-danger event=action onclick=PF(&#39;confirmationDialog&#39;).show();) bound to offset:59551: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=itemSelect process=&#64;this update=gpCancelBillPreview) bound to channelBillPaperType: ajax_event_unsupported:itemSelect -->
      <!-- TODO(p:commandButton class=ui-button event=action process=&#64;this update=gpCancelBillPreview) bound to offset:61023: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;confirmationDialog&#39;).hide();) bound to offset:66165: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=blur listener=#&#123;channelBillController.calRefundTotal()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;tot&#39;,view).clientId&#125;) bound to tmpChangedValue: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;tot&#39; -->
      <!-- TODO(f:ajax event=blur listener=#&#123;channelBillController.checkRefundTotal()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;tot&#39;,view).clientId&#125; &#64;this) bound to tmpChangedValue: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;tot&#39; -->
      <!-- TODO(p:commandButton class=ui-button-warning my-2 event=action onclick=PF(&#39;confirmationRefundDialog&#39;).show();) bound to offset:69186: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=itemSelect process=&#64;this update=gpRefundBillPreview) bound to channelBillPaperType: ajax_event_unsupported:itemSelect -->
      <!-- TODO(p:commandButton class=ui-button event=action process=&#64;this update=gpRefundBillPreview) bound to offset:70707: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;confirmationRefundDialog&#39;).hide();) bound to offset:75918: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=itemSelect process=&#64;this update=settleBallance settleBallance2 settleAgRefLbl settleAgRefTxt) bound to settleInstitution: ajax_event_unsupported:itemSelect -->
      <!-- TODO(p:commandButton class=ui-button-success mt-2 event=action oncomplete=PF(&#39;dlgPreSettle&#39;).show(); process=cmbSettlePs settleAgent2 settleAgRefTxt setBtn update=gpSettlePrint) bound to offset:79082: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-success mt-2 btn-lg event=action oncomplete=PF(&#39;dlgSettle&#39;).show(); process=cmbSettlePs settleAgent2 settleAgRefTxt setBtn1 update=gpSettlePrint) bound to channelBillController.settleCreditWithCash: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-warning mt-2 btn-lg event=action oncomplete=PF(&#39;dlgSettle&#39;).show(); process=cmbSettlePs settleAgent2 settleAgRefTxt setBtn2 update=gpSettlePrint) bound to channelBillController.settleCreditWithCard: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-danger mt-2 btn-lg event=action oncomplete=PF(&#39;dlgSettle&#39;).show(); process=cmbSettlePs settleAgent2 settleAgRefTxt setBtn3 update=gpSettlePrint) bound to channelBillController.settleCreditWithCredit: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-secondary mx-2 event=action process=&#64;this update=&#64;all) bound to bookingController.navigateBackToBookingsLoagingBillSessions: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event=itemSelect process=&#64;this update=gpSettleBillPreview) bound to channelBillPaperType: ajax_event_unsupported:itemSelect -->
      <!-- TODO(p:commandButton class=ui-button event=action process=&#64;this update=gpSettleBillPreview) bound to offset:88616: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change process=#&#123;p:resolveFirstComponentWithId(&#39;cmbPs&#39;,view).clientId&#125; &#64;this update=#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39;,view).clientId&#125; #&#123;p:resolveFirstComponentWithId(&#39;tblBillItem&#39;,view).clientId&#125; #&#123;p:resolveFirstComponentWithId(&#39;paymentDetails&#39;,view).clientId&#125;) bound to settlePaymentMethod: ajax_process_target_unresolved:#&#123;p:resolveFirstComponentWithId(&#39;cmbPs&#39;,view).clientId&#125; -->
      <!-- TODO(f:ajax event=itemSelect process=&#64;this update=#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39;,view).clientId&#125;  #&#123;p:resolveFirstComponentWithId(&#39;tblRequests&#39;,view).clientId&#125; #&#123;p:resolveFirstComponentWithId(&#39;tblBillItem&#39;,view).clientId&#125;) bound to creditCompany: ajax_event_unsupported:itemSelect -->
      <!-- TODO(p:ajax event=itemSelect process=&#64;this update=#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39;,view).clientId&#125;  #&#123;p:resolveFirstComponentWithId(&#39;tblRequests&#39;,view).clientId&#125; #&#123;p:resolveFirstComponentWithId(&#39;tblBillItem&#39;,view).clientId&#125;) bound to channelBillController.toStaff: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=itemSelect process=&#64;this update=#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39;,view).clientId&#125;  #&#123;p:resolveFirstComponentWithId(&#39;tblRequests&#39;,view).clientId&#125; #&#123;p:resolveFirstComponentWithId(&#39;tblBillItem&#39;,view).clientId&#125;) bound to channelBillController.toStaff: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=itemSelect process=&#64;this update=gpADSettleBillPreview) bound to channelBillPaperType: ajax_event_unsupported:itemSelect -->
      <!-- TODO(p:commandButton class=ui-button event=action process=&#64;this update=gpADSettleBillPreview) bound to offset:114655: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= listener=#&#123;bookingController.updateSelectedBillSessionPatient()&#125; process=&#64;this) bound to bookingController.selectedBillSession.absent: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=m-1 event=action process=btnFill update=lstSelect) bound to bookingController.fillSessionInstanceByDoctor: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class ManageBookingComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paperTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly paymentMethodsForChannelAgentSettleOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly paymentMethodsForChannelingOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly titleOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { nameWithTitle: string; sessionDate: string; startingTime: string; paymentMethod: unknown; name: string; agentRefNo: string; createdAt: string; deptId: string; netTotal: number; serialNo: number; refundableTotal: number; ballance: number } = { nameWithTitle: '', sessionDate: '', startingTime: '', paymentMethod: null, name: '', agentRefNo: '', createdAt: '', deptId: '', netTotal: 0, serialNo: 0, refundableTotal: 0, ballance: 0 };
  protected readonly form = this.fb.nonNullable.group({
    channelBillPaperType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    cancelPaymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    comment: [''],
    refundPaymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    commentR: [''],
    settleInstitution: [''],
    settleAgentRefNo: [''],
    settlePaymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    creditCompany: [''],
    title: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    name: [''],
    phone: [''],
    serealNo: [0],
    txtSearch: [''],
  });


  protected bookingController: { serealNo: number | null; sessionInstanceByDoctor: BookingControllerSessionInstanceByDoctorView[] } = { serealNo: null, sessionInstanceByDoctor: [] };

  protected channelBillController: { cancelPaymentMethod: PaymentMethod | null; comment: string | null; refundPaymentMethod: PaymentMethod | null; refundableTotal: number | null; commentR: string | null; settlePaymentMethod: PaymentMethod | null; settleAgentRefNo: string | null; institution: ChannelBillControllerInstitutionView | null } = { cancelPaymentMethod: null, comment: null, refundPaymentMethod: null, refundableTotal: null, commentR: null, settlePaymentMethod: null, settleAgentRefNo: null, institution: null };

  protected channelSearchController: { fromDate: string | null; toDate: string | null; txtSearch: string | null } = { fromDate: null, toDate: null, txtSearch: null };

  protected enumController: { paymentMethodsForChannelAgentSettle: Record<string, string>[]; paymentMethodsForChannelSettle: Record<string, string>[] } = { paymentMethodsForChannelAgentSettle: [], paymentMethodsForChannelSettle: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly billControllerApi: BillControllerApi,
    private readonly bookingControllerApi: BookingControllerApi,
    private readonly channelBillControllerApi: ChannelBillControllerApi,
    private readonly channelSearchControllerApi: ChannelSearchControllerApi,
    private readonly creditCompanyControllerApi: CreditCompanyControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly navigationControllerApi: NavigationControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/channel/manage_booking.xhtml@43796)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/channel/manage_booking.xhtml@49506)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/channel/manage_booking.xhtml@53713)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/channel/manage_booking.xhtml@61494)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/channel/manage_booking.xhtml@71178)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/channel/manage_booking.xhtml@89153)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/channel/manage_booking.xhtml@115161)
  // TODO(nav): outcome "channel_patient_view_today" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/channel/manage_booking.xhtml@140410)
  // TODO(nav): outcome "channel_doctor_view_today" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/channel/manage_booking.xhtml@140656)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-channel-manage-booking-xhtml');
    this.channelBillControllerApi.getCancelPaymentMethod().subscribe({
      next: (value) => { this.channelBillController.cancelPaymentMethod = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('channelBillController.cancelPaymentMethod', error); },
    });
    this.enumControllerApi.getPaymentMethodsForChannelAgentSettle().subscribe({
      next: (value) => { this.enumController.paymentMethodsForChannelAgentSettle = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForChannelAgentSettle', error); },
    });
    this.channelBillControllerApi.getComment().subscribe({
      next: (value) => { this.channelBillController.comment = value; if (value != null) { this.form.patchValue({ comment: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('channelBillController.comment', error); },
    });
    this.channelBillControllerApi.getRefundPaymentMethod().subscribe({
      next: (value) => { this.channelBillController.refundPaymentMethod = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('channelBillController.refundPaymentMethod', error); },
    });
    this.channelBillControllerApi.getRefundableTotal().subscribe({
      next: (value) => { this.channelBillController.refundableTotal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('channelBillController.refundableTotal', error); },
    });
    this.channelBillControllerApi.getCommentR().subscribe({
      next: (value) => { this.channelBillController.commentR = value; if (value != null) { this.form.patchValue({ commentR: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('channelBillController.commentR', error); },
    });
    this.channelBillControllerApi.getSettlePaymentMethod().subscribe({
      next: (value) => { this.channelBillController.settlePaymentMethod = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('channelBillController.settlePaymentMethod', error); },
    });
    this.enumControllerApi.getPaymentMethodsForChannelSettle().subscribe({
      next: (value) => { this.enumController.paymentMethodsForChannelSettle = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForChannelSettle', error); },
    });
    this.channelBillControllerApi.getSettleAgentRefNo().subscribe({
      next: (value) => { this.channelBillController.settleAgentRefNo = value; if (value != null) { this.form.patchValue({ settleAgentRefNo: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('channelBillController.settleAgentRefNo', error); },
    });
    this.channelBillControllerApi.getInstitution().subscribe({
      next: (value) => { this.channelBillController.institution = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('channelBillController.institution', error); },
    });
    this.bookingControllerApi.getSerealNo().subscribe({
      next: (value) => { this.bookingController.serealNo = value; /* TODO(read): scalar_control_not_proven: bookingController.serealNo */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bookingController.serealNo', error); },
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
    this.bookingControllerApi.getSessionInstanceByDoctor().subscribe({
      next: (value) => { this.bookingController.sessionInstanceByDoctor = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bookingController.sessionInstanceByDoctor', error); },
    });
    this.enumControllerApi.getPaperTypes$2().subscribe({
      next: (value) => { this.paperTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paperTypes~2 items', error); },
    });
    this.enumControllerApi.getPaymentMethodsForChannelAgentSettle().subscribe({
      next: (value) => { this.paymentMethodsForChannelAgentSettleOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForChannelAgentSettle items', error); },
    });
    this.enumControllerApi.getPaymentMethodsForChanneling$1().subscribe({
      next: (value) => { this.paymentMethodsForChannelingOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForChanneling~1 items', error); },
    });
    this.billControllerApi.getTitle$2().subscribe({
      next: (value) => { this.titleOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('billController.title~2 items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('settlePaymentMethod', this.paymentMethodsForChannelingOptions(), (item) => item.value);
    this.defaultFirstOption('title', this.titleOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected navigateToAddBooking(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/channel/manage_booking.xhtml)
    this.bookingControllerApi.navigateToAddBooking().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAddBooking', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateBackToBookings(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:paymentMethodData.cheque.date:widget_type_unproven: bookingController.navigateBackToBookings
    // business logic not yet extracted for navigateBackToBookings — see eir::uir's module docs
    console.warn("navigateBackToBookings: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /channel-booking; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/channel/manage_booking.xhtml)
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
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/channel/manage_booking.xhtml)
    this.submitting.set(false);
  }

  protected channelBookingCancel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: channelBillController.channelBookingCancel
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
    // TODO(call): form_body_not_proven:iteration_variable_written: channelBillController.channelBookingRefund
    // business logic not yet extracted for channelBookingRefund — see eir::uir's module docs
    console.warn("channelBookingRefund: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToSettleBooking(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: channelBillController.navigateToSettleBooking
    // business logic not yet extracted for navigateToSettleBooking — see eir::uir's module docs
    console.warn("navigateToSettleBooking: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /settle-channel-booking; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/channel/manage_booking.xhtml)
    this.submitting.set(false);
  }

  protected settleCreditWithCash(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: channelBillController.settleCreditWithCash
    // business logic not yet extracted for settleCreditWithCash — see eir::uir's module docs
    console.warn("settleCreditWithCash: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected settleCreditWithCard(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: channelBillController.settleCreditWithCard
    // business logic not yet extracted for settleCreditWithCard — see eir::uir's module docs
    console.warn("settleCreditWithCard: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected settleCreditWithCredit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: channelBillController.settleCreditWithCredit
    // business logic not yet extracted for settleCreditWithCredit — see eir::uir's module docs
    console.warn("settleCreditWithCredit: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateBackToBookingsLoagingBillSessions(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bookingController.navigateBackToBookingsLoagingBillSessions
    // business logic not yet extracted for navigateBackToBookingsLoagingBillSessions — see eir::uir's module docs
    console.warn("navigateBackToBookingsLoagingBillSessions: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /channel-booking; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/channel/manage_booking.xhtml)
    this.submitting.set(false);
  }

  protected settleCredit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): ajax_process_target_unresolved:setBtn: channelBillController.settleCredit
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

  protected changePatient(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bookingController.changePatient
    // business logic not yet extracted for changePatient — see eir::uir's module docs
    console.warn("changePatient: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/channel/manage_booking.xhtml)
    this.submitting.set(false);
  }

  protected updatePatient(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bookingController.updatePatient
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
    // TODO(call): form_body_not_proven:iteration_variable_written: bookingController.updateSerial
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
    // TODO(call): form_body_not_proven:iteration_variable_written: bookingController.navigateToDoctorView
    // business logic not yet extracted for navigateToDoctorView — see eir::uir's module docs
    console.warn("navigateToDoctorView: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/channel/manage_booking.xhtml)
    this.submitting.set(false);
  }

  protected navigateToSessionView(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bookingController.navigateToSessionView
    // business logic not yet extracted for navigateToSessionView — see eir::uir's module docs
    console.warn("navigateToSessionView: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/channel/manage_booking.xhtml)
    this.submitting.set(false);
  }

  protected navigateToPhoneView(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bookingController.navigateToPhoneView
    // business logic not yet extracted for navigateToPhoneView — see eir::uir's module docs
    console.warn("navigateToPhoneView: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/channel/manage_booking.xhtml)
    this.submitting.set(false);
  }

  protected navigateToUserView(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bookingController.navigateToUserView
    // business logic not yet extracted for navigateToUserView — see eir::uir's module docs
    console.warn("navigateToUserView: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/channel/manage_booking.xhtml)
    this.submitting.set(false);
  }

  protected paySelectedDoctor(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bookingController.paySelectedDoctor
    // business logic not yet extracted for paySelectedDoctor — see eir::uir's module docs
    console.warn("paySelectedDoctor: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/channel/manage_booking.xhtml)
    this.submitting.set(false);
  }

  protected sessionReschedule(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bookingController.sessionReschedule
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
    // TODO(call): form_body_not_proven:iteration_variable_written: bookingController.fillSessionInstanceByDoctor
    // business logic not yet extracted for fillSessionInstanceByDoctor — see eir::uir's module docs
    console.warn("fillSessionInstanceByDoctor: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected show_confirmationDialog(): void {
    (document.getElementById('dlg_confirmationDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_confirmationDialog(): void {
    (document.getElementById('dlg_confirmationDialog') as HTMLDialogElement | null)?.close();
  }

  protected show_confirmationRefundDialog(): void {
    (document.getElementById('dlg_confirmationRefundDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_confirmationRefundDialog(): void {
    (document.getElementById('dlg_confirmationRefundDialog') as HTMLDialogElement | null)?.close();
  }

  protected show_dlgPreSettle(): void {
    (document.getElementById('dlg_dlgPreSettle') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_dlgPreSettle(): void {
    (document.getElementById('dlg_dlgPreSettle') as HTMLDialogElement | null)?.close();
  }

  protected show_dlgSettle(): void {
    (document.getElementById('dlg_dlgSettle') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_dlgSettle(): void {
    (document.getElementById('dlg_dlgSettle') as HTMLDialogElement | null)?.close();
  }
}
