import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { ConversationContext } from '../api/conversation';
import { BookingControllerApi } from '../api/booking-controller.api';
import { ChannelBillControllerApi } from '../api/channel-bill-controller.api';
import { ChannelSearchControllerApi } from '../api/channel-search-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { ChannelBillControllerInstitutionView, PaymentMethod } from '../api/models';

@Component({
  selector: 'app-manage-booking-past',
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
      <button type="button" (click)="navigateBackToPastBookings()" [disabled]="submitting()">Back to Past Bookings</button>
      <!-- TODO(widget): p:commandLink bound to nameWithTitle not emitted: widget_not_proven -->
      <button type="button" (click)="toPatientFromSearchPatients()" [disabled]="submitting()">toPatientFromSearchPatients</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <!-- TODO(widget): f:setPropertyActionListener bound to patient not emitted: widget_not_proven -->
      <span>{{ displayValues.nameWithTitle }}</span>
      <!-- TODO(widget): ui:repeat bound to pastBookingController.selectedBillSession.bill.billItems not emitted: endpoint_not_available -->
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
      <!-- TODO(widget): ui:repeat bound to pastBookingController.selectedBillSession.bill.billItems not emitted: endpoint_not_available -->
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
      <!-- TODO(widget): ui:repeat bound to pastBookingController.selectedBillSession.bill.billItems not emitted: endpoint_not_available -->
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
      <textarea id="comment" formControlName="comment"></textarea>
      <button type="button" (click)="cancelAgentPaidBill()" [disabled]="submitting()">Cancel Agent Bill</button>
      <button type="button" (click)="cancelCashFlowBill()" [disabled]="submitting()">Cancel</button>
      <button type="button" (click)="cancelBookingBill()" [disabled]="submitting()">Cancel Booking</button>
      <button type="button" (click)="cancelCreditPaidBill()" [disabled]="submitting()">Cancel Paid</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="refundPaymentMethod" formControlName="refundPaymentMethod">
        <option [ngValue]="null">Select Cancel Payment Method</option>
        @for (item of paymentMethodsForChannelAgentSettleOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <span>{{ displayValues.refundableTotal }}</span>
      <!-- TODO(widget): p:dataTable bound to channelBillController.billSession.bill.billFeesWIthoutZeroValue not emitted: endpoint_not_available -->
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="commentR" formControlName="commentR"></textarea>
      <button type="button" (click)="refundAgentBill()" [disabled]="submitting()">Refund Agent Bills</button>
      <button type="button" (click)="refundCashFlowBill()" [disabled]="submitting()">Refund</button>
      <button type="button" (click)="refundCreditPaidBill()" [disabled]="submitting()">Refund Paid</button>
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
        <div class="row">
          <div class="col-4">
            <!-- TODO(ui_text): command_attribute_not_carried:oncomplete -->
            <button type="button" (click)="settleCreditWithCash()" [disabled]="submitting()">Settle with Cash <!-- TODO(ui_text): html_element_not_carried:style --></button>
          </div>
          <div class="col-4">
            <!-- TODO(ui_text): command_attribute_not_carried:oncomplete -->
            <button type="button" (click)="settleCreditWithCard()" [disabled]="submitting()">Settle With Card <!-- TODO(ui_text): html_element_not_carried:style --></button>
          </div>
          <div class="col-4">
            <!-- TODO(ui_text): command_attribute_not_carried:oncomplete -->
            <button type="button" (click)="settleCreditWithCredit()" [disabled]="submitting()">Settle With Credit <!-- TODO(ui_text): html_element_not_carried:style --></button>
          </div>
        </div>
        <button type="button" (click)="hide_dlgPreSettle()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:height -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <dialog id="dlg_dlgSettle">
        <header>Booked</header>
        <div class="d-flex justify-content-between">
          <!-- TODO(ui_text): command_text_not_carried -->
          <div class="d-flex  gap-2">
            <label class="m-2">Paper Type</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <select id="channelBillPaperType" formControlName="channelBillPaperType">
              <option [ngValue]="null">Please Select Paper Type</option>
              @for (item of paperTypesOptions(); track $index) {
                <option [ngValue]="item.value">{{ item.label }}</option>
              }
            </select>
            <!-- TODO(ui_text): command_text_not_carried -->
          </div>
        </div>
        <div class="d-flex justify-content-center mt-4">
          <!-- TODO(ui_text): panel_group_attribute:id -->
          <!-- TODO(widget): ui:repeat bound to sessionController.departmentPreference.channellingBillCopiesList not emitted: repeat_source_unproven -->
        </div>
        <button type="button" (click)="hide_dlgSettle()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:height -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:onShow -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <button type="button" (click)="changePatient()" [disabled]="submitting()">Change Patient</button>
      <!-- TODO(widget): p:inputText bound to name not emitted: widget_attributes_unsupported (readonly) -->
      <!-- TODO(widget): p:inputText bound to phone not emitted: widget_attributes_unsupported (disabled) -->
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
      <!-- TODO(f:ajax event=blur listener=#&#123;channelBillController.calRefundTotal()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;tot&#39;,view).clientId&#125;) bound to tmpChangedValue: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;tot&#39; -->
      <!-- TODO(f:ajax event=blur listener=#&#123;channelBillController.checkRefundTotal()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;tot&#39;,view).clientId&#125; &#64;this) bound to tmpChangedValue: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;tot&#39; -->
      <!-- TODO(f:ajax event=itemSelect process=&#64;this update=settleBallance settleBallance2 settleAgRefLbl settleAgRefTxt) bound to settleInstitution: ajax_event_unsupported:itemSelect -->
      <!-- TODO(p:commandButton class=ui-button-success mt-2 event=action oncomplete=PF(&#39;dlgPreSettle&#39;).show(); process=cmbSettlePs settleAgent2 settleAgRefTxt setBtn update=gpSettlePrint) bound to offset:42782: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-success mt-2 btn-lg event=action oncomplete=PF(&#39;dlgSettle&#39;).show(); process=cmbSettlePs settleAgent2 settleAgRefTxt setBtn1 update=gpSettlePrint) bound to channelBillController.settleCreditWithCash: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-warning mt-2 btn-lg event=action oncomplete=PF(&#39;dlgSettle&#39;).show(); process=cmbSettlePs settleAgent2 settleAgRefTxt setBtn2 update=gpSettlePrint) bound to channelBillController.settleCreditWithCard: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-danger mt-2 btn-lg event=action oncomplete=PF(&#39;dlgSettle&#39;).show(); process=cmbSettlePs settleAgent2 settleAgRefTxt setBtn3 update=gpSettlePrint) bound to channelBillController.settleCreditWithCredit: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-secondary mx-2 event=action process=&#64;this update=&#64;all) bound to pastBookingController.navigateBackToBookings: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= listener=#&#123;bookingController.updateSelectedBillSessionPatient()&#125; process=&#64;this) bound to bookingController.selectedBillSession.absent: ajax_owner_not_emitted -->
    </form>
  `,
})
export class ManageBookingPastComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paperTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly paymentMethodsForChannelAgentSettleOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { nameWithTitle: string; sessionDate: string; startingTime: string; paymentMethod: unknown; name: string; agentRefNo: string; createdAt: string; deptId: string; netTotal: number; refundableTotal: number; ballance: number } = { nameWithTitle: '', sessionDate: '', startingTime: '', paymentMethod: null, name: '', agentRefNo: '', createdAt: '', deptId: '', netTotal: 0, refundableTotal: 0, ballance: 0 };
  protected readonly form = this.fb.nonNullable.group({
    channelBillPaperType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    cancelPaymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    comment: [''],
    refundPaymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    commentR: [''],
    settleInstitution: [''],
    settleAgentRefNo: [''],
    serealNo: [0],
    txtSearch: [''],
  });


  protected bookingController: { serealNo: number | null } = { serealNo: null };

  protected channelBillController: { cancelPaymentMethod: PaymentMethod | null; comment: string | null; refundPaymentMethod: PaymentMethod | null; refundableTotal: number | null; commentR: string | null; settlePaymentMethod: PaymentMethod | null; settleAgentRefNo: string | null; institution: ChannelBillControllerInstitutionView | null } = { cancelPaymentMethod: null, comment: null, refundPaymentMethod: null, refundableTotal: null, commentR: null, settlePaymentMethod: null, settleAgentRefNo: null, institution: null };

  protected channelSearchController: { fromDate: string | null; toDate: string | null; txtSearch: string | null } = { fromDate: null, toDate: null, txtSearch: null };

  protected enumController: { paymentMethodsForChannelAgentSettle: Record<string, string>[]; paymentMethodsForChannelSettle: Record<string, string>[] } = { paymentMethodsForChannelAgentSettle: [], paymentMethodsForChannelSettle: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly bookingControllerApi: BookingControllerApi,
    private readonly channelBillControllerApi: ChannelBillControllerApi,
    private readonly channelSearchControllerApi: ChannelSearchControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/channel/manage_booking_past.xhtml@27139)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/channel/manage_booking_past.xhtml@52561)
  // TODO(nav): outcome "channel_patient_view_today" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/channel/manage_booking_past.xhtml@76739)
  // TODO(nav): outcome "channel_doctor_view_today" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/channel/manage_booking_past.xhtml@76985)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-channel-manage-booking-past-xhtml');
    this.channelBillControllerApi.getCancelPaymentMethod().subscribe({
      next: (value) => { this.channelBillController.cancelPaymentMethod = value;  },
      error: (error: unknown) => { console.error('channelBillController.cancelPaymentMethod', error); },
    });
    this.enumControllerApi.getPaymentMethodsForChannelAgentSettle().subscribe({
      next: (value) => { this.enumController.paymentMethodsForChannelAgentSettle = value;  },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForChannelAgentSettle', error); },
    });
    this.channelBillControllerApi.getComment().subscribe({
      next: (value) => { this.channelBillController.comment = value; if (value != null) { this.form.patchValue({ comment: value }); } },
      error: (error: unknown) => { console.error('channelBillController.comment', error); },
    });
    this.channelBillControllerApi.getRefundPaymentMethod().subscribe({
      next: (value) => { this.channelBillController.refundPaymentMethod = value;  },
      error: (error: unknown) => { console.error('channelBillController.refundPaymentMethod', error); },
    });
    this.channelBillControllerApi.getRefundableTotal().subscribe({
      next: (value) => { this.channelBillController.refundableTotal = value;  },
      error: (error: unknown) => { console.error('channelBillController.refundableTotal', error); },
    });
    this.channelBillControllerApi.getCommentR().subscribe({
      next: (value) => { this.channelBillController.commentR = value; if (value != null) { this.form.patchValue({ commentR: value }); } },
      error: (error: unknown) => { console.error('channelBillController.commentR', error); },
    });
    this.channelBillControllerApi.getSettlePaymentMethod().subscribe({
      next: (value) => { this.channelBillController.settlePaymentMethod = value;  },
      error: (error: unknown) => { console.error('channelBillController.settlePaymentMethod', error); },
    });
    this.enumControllerApi.getPaymentMethodsForChannelSettle().subscribe({
      next: (value) => { this.enumController.paymentMethodsForChannelSettle = value;  },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForChannelSettle', error); },
    });
    this.channelBillControllerApi.getSettleAgentRefNo().subscribe({
      next: (value) => { this.channelBillController.settleAgentRefNo = value; if (value != null) { this.form.patchValue({ settleAgentRefNo: value }); } },
      error: (error: unknown) => { console.error('channelBillController.settleAgentRefNo', error); },
    });
    this.channelBillControllerApi.getInstitution().subscribe({
      next: (value) => { this.channelBillController.institution = value;  },
      error: (error: unknown) => { console.error('channelBillController.institution', error); },
    });
    this.bookingControllerApi.getSerealNo().subscribe({
      next: (value) => { this.bookingController.serealNo = value; /* TODO(read): scalar_control_not_proven: bookingController.serealNo */ },
      error: (error: unknown) => { console.error('bookingController.serealNo', error); },
    });
    this.channelSearchControllerApi.getFromDate().subscribe({
      next: (value) => { this.channelSearchController.fromDate = value; /* TODO(read): scalar_control_not_proven: channelSearchController.fromDate */ },
      error: (error: unknown) => { console.error('channelSearchController.fromDate', error); },
    });
    this.channelSearchControllerApi.getToDate().subscribe({
      next: (value) => { this.channelSearchController.toDate = value; /* TODO(read): scalar_control_not_proven: channelSearchController.toDate */ },
      error: (error: unknown) => { console.error('channelSearchController.toDate', error); },
    });
    this.channelSearchControllerApi.getTxtSearch().subscribe({
      next: (value) => { this.channelSearchController.txtSearch = value; if (value != null) { this.form.patchValue({ txtSearch: value }); } },
      error: (error: unknown) => { console.error('channelSearchController.txtSearch', error); },
    });
    this.enumControllerApi.getPaperTypes$2().subscribe({
      next: (value) => { this.paperTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paperTypes~2 items', error); },
    });
    this.enumControllerApi.getPaymentMethodsForChannelAgentSettle().subscribe({
      next: (value) => { this.paymentMethodsForChannelAgentSettleOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForChannelAgentSettle items', error); },
    });
  }

  protected navigateBackToPastBookings(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: pastBookingController.navigateBackToPastBookings
    // business logic not yet extracted for navigateBackToPastBookings — see eir::uir's module docs
    console.warn("navigateBackToPastBookings: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /past-channel-booking; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/channel/manage_booking_past.xhtml)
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
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/channel/manage_booking_past.xhtml)
    this.submitting.set(false);
  }

  protected cancelAgentPaidBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: channelBillController.cancelAgentPaidBill
    // business logic not yet extracted for cancelAgentPaidBill — see eir::uir's module docs
    console.warn("cancelAgentPaidBill: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected cancelCashFlowBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: channelBillController.cancelCashFlowBill
    // business logic not yet extracted for cancelCashFlowBill — see eir::uir's module docs
    console.warn("cancelCashFlowBill: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected cancelBookingBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: channelBillController.cancelBookingBill
    // business logic not yet extracted for cancelBookingBill — see eir::uir's module docs
    console.warn("cancelBookingBill: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected cancelCreditPaidBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: channelBillController.cancelCreditPaidBill
    // business logic not yet extracted for cancelCreditPaidBill — see eir::uir's module docs
    console.warn("cancelCreditPaidBill: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected refundAgentBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: channelBillController.refundAgentBill
    // business logic not yet extracted for refundAgentBill — see eir::uir's module docs
    console.warn("refundAgentBill: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected refundCashFlowBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: channelBillController.refundCashFlowBill
    // business logic not yet extracted for refundCashFlowBill — see eir::uir's module docs
    console.warn("refundCashFlowBill: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected refundCreditPaidBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: channelBillController.refundCreditPaidBill
    // business logic not yet extracted for refundCreditPaidBill — see eir::uir's module docs
    console.warn("refundCreditPaidBill: business logic not yet extracted — see eir::uir's module docs");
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
    // TODO(nav): every outcome of this action leads to /settle-channel-booking; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/channel/manage_booking_past.xhtml)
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

  protected changePatient(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bookingController.changePatient
    // business logic not yet extracted for changePatient — see eir::uir's module docs
    console.warn("changePatient: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/channel/manage_booking_past.xhtml)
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
    // TODO(call): form_body_not_proven:iteration_variable_written: pastBookingController.navigateToDoctorView
    // business logic not yet extracted for navigateToDoctorView — see eir::uir's module docs
    console.warn("navigateToDoctorView: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/channel/manage_booking_past.xhtml)
    this.submitting.set(false);
  }

  protected navigateToSessionView(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: pastBookingController.navigateToSessionView
    // business logic not yet extracted for navigateToSessionView — see eir::uir's module docs
    console.warn("navigateToSessionView: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/channel/manage_booking_past.xhtml)
    this.submitting.set(false);
  }

  protected navigateToPhoneView(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: pastBookingController.navigateToPhoneView
    // business logic not yet extracted for navigateToPhoneView — see eir::uir's module docs
    console.warn("navigateToPhoneView: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/channel/manage_booking_past.xhtml)
    this.submitting.set(false);
  }

  protected navigateToUserView(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: pastBookingController.navigateToUserView
    // business logic not yet extracted for navigateToUserView — see eir::uir's module docs
    console.warn("navigateToUserView: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/channel/manage_booking_past.xhtml)
    this.submitting.set(false);
  }

  protected paySelectedDoctor(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: pastBookingController.paySelectedDoctor
    // business logic not yet extracted for paySelectedDoctor — see eir::uir's module docs
    console.warn("paySelectedDoctor: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/channel/manage_booking_past.xhtml)
    this.submitting.set(false);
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
