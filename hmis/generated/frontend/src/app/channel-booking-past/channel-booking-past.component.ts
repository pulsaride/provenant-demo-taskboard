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
import { BillControllerApi } from '../api/bill-controller.api';
import { BookingPastControllerApi } from '../api/booking-past-controller.api';
import { ChannelBillControllerApi } from '../api/channel-bill-controller.api';
import { ChannelSearchControllerApi } from '../api/channel-search-controller.api';
import { DoctorSpecialityControllerApi } from '../api/doctor-speciality-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { ChannelBillControllerInstitutionView, PaymentMethod } from '../api/models';

@Component({
  selector: 'app-channel-booking-past',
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
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="selectText" type="text" formControlName="selectText" placeholder="Specialities" />
      <!-- TODO(widget-attributes): attributes bound to selectText not reproduced: autocomplete -->
      <!-- TODO(widget): p:dataTable bound to doctorSpecialityController.selectedItems not emitted: table_attributes_unsupported (ajax, selection, selectionMode) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="selectTextConsultant" type="text" formControlName="selectTextConsultant" placeholder="Consultant" />
      <!-- TODO(widget-attributes): attributes bound to selectTextConsultant not reproduced: autocomplete -->
      <!-- TODO(widget): p:dataTable bound to bookingPastController.consultants not emitted: table_attributes_unsupported (ajax, selection, selectionMode) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="date" type="text" formControlName="date" />
      <!-- TODO(widget-attributes): attributes bound to date not reproduced: navigator, pattern -->
      <!-- TODO(widget): p:dataTable bound to bookingPastController.serviceSessions not emitted: table_attributes_unsupported (ajax, column:rendered, selection, selectionMode) -->
      <!-- TODO(widget): p:dataTable bound to bookingPastController.billSessions not emitted: table_attributes_unsupported (ajax, selection, selectionMode) -->
      <span>{{ displayValues.nameWithTitle }}</span>
      <span>{{ displayValues.nameWithTitle }}</span>
      <!-- TODO(widget): ui:repeat bound to bookingPastController.selectedBillSession.bill.billItems not emitted: endpoint_not_available -->
      <span>{{ displayValues.sessionDate }}</span>
      <span>{{ displayValues.startingTime }}</span>
      <span>{{ displayValues.paymentMethod }}</span>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.agentRefNo }}</span>
      <span>{{ displayValues.nameWithTitle }}</span>
      <span>{{ displayValues.createdAt }}</span>
      <span>{{ displayValues.createdAt }}</span>
      <span>{{ displayValues.createdAt }}</span>
      <span>{{ displayValues.createdAt }}</span>
      <span>{{ displayValues.nameWithTitle }}</span>
      <span>{{ displayValues.nameWithTitle }}</span>
      <!-- TODO(widget): ui:repeat bound to bookingPastController.selectedBillSession.bill.billItems not emitted: endpoint_not_available -->
      <span>{{ displayValues.sessionDate }}</span>
      <span>{{ displayValues.startingTime }}</span>
      <span>{{ displayValues.deptId }}</span>
      <span>{{ displayValues.paymentMethod }}</span>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.agentRefNo }}</span>
      <span>{{ displayValues.nameWithTitle }}</span>
      <span>{{ displayValues.createdAt }}</span>
      <span>{{ displayValues.createdAt }}</span>
      <span>{{ displayValues.createdAt }}</span>
      <span>{{ displayValues.nameWithTitle }}</span>
      <span>{{ displayValues.nameWithTitle }}</span>
      <!-- TODO(widget): ui:repeat bound to bookingPastController.selectedBillSession.bill.billItems not emitted: endpoint_not_available -->
      <span>{{ displayValues.sessionDate }}</span>
      <span>{{ displayValues.startingTime }}</span>
      <span>{{ displayValues.paymentMethod }}</span>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.agentRefNo }}</span>
      <span>{{ displayValues.nameWithTitle }}</span>
      <span>{{ displayValues.createdAt }}</span>
      <span>{{ displayValues.createdAt }}</span>
      <span>{{ displayValues.createdAt }}</span>
      <span>{{ displayValues.createdAt }}</span>
      <span>{{ displayValues.deptId }}</span>
      <span>{{ displayValues.paymentMethod }}</span>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.nameWithTitle }}</span>
      <span>{{ displayValues.createdAt }}</span>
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
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="settlePaymentMethod" formControlName="settlePaymentMethod">
        @for (item of paymentMethodsForChannelSettleOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="settleInstitution" type="text" formControlName="settleInstitution" />
      <!-- TODO(widget-attributes): attributes bound to settleInstitution not reproduced: autocomplete_columns_not_carried -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="settleAgentRefNo" type="text" formControlName="settleAgentRefNo" />
      <!-- TODO(widget-attributes): attributes bound to settleAgentRefNo not reproduced: autocomplete -->
      <span>{{ displayValues.ballance }}</span>
      <button type="button" (click)="settleCredit()" [disabled]="submitting()">Settle Credit</button>
      <dialog id="dlg_dlgSettle">
        <header>Booked</header>
        <button type="button" (click)="makeNull()" [disabled]="submitting()">New Bill</button>
        <!-- TODO(ui_text): command_text_not_carried -->
        <!-- TODO(ui_text): panel_group_attribute:id -->
        <div><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --></div>
        <div><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --></div>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:height -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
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
      <!-- TODO(widget): ui:repeat bound to bookingPastController.selectedBillSession.bill.billItems not emitted: endpoint_not_available -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="serialNo" type="text" formControlName="serialNo" />
      <!-- TODO(widget-attributes): attributes bound to serialNo not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="absent" type="checkbox" formControlName="absent" />
      <button type="button" (click)="updateSerial()" [disabled]="submitting()">Update Serial</button>
      <button type="button" (click)="updatePatient()" [disabled]="submitting()">Update Patient</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="txtSearch" type="text" formControlName="txtSearch" placeholder="ID" />
      <button type="button" (click)="searchForBillSessions()" [disabled]="submitting()">Search </button>
      <!-- TODO(widget): p:dataTable bound to channelSearchController.searchedBillSessions not emitted: table_attributes_unsupported (filteredValue) -->
      <button type="button" (click)="nurse()" [disabled]="submitting()">Nurse View  </button>
      <button type="button" (click)="doctor()" [disabled]="submitting()">Doctor View  </button>
      <button type="button" (click)="session()" [disabled]="submitting()">Session View  </button>
      <button type="button" (click)="phone()" [disabled]="submitting()">Phone View  </button>
      <button type="button" (click)="user()" [disabled]="submitting()">User View  </button>
      <!-- TODO(widget): f:setPropertyActionListener bound to date not emitted: widget_not_proven -->
      <!-- TODO(widget): f:setPropertyActionListener bound to date not emitted: widget_not_proven -->
      <!-- TODO(f:ajax event=keyup process=txtSearch update=acSpeciality) bound to selectText: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;bookingPastController.listnerStaffListForSpecilitySelectedText&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;scStaff&#39;,view).clientId&#125;  :#&#123;p:resolveFirstComponentWithId(&#39;tblSessionsOfSelectedConsultant&#39;,view).clientId&#125;) bound to selectText: ajax_listener_unresolved -->
      <!-- TODO(p:ajax event=rowSelect listener=#&#123;bookingPastController.listnerStaffListForRowSelect&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;scStaff&#39;,view).clientId&#125;  :#&#123;p:resolveFirstComponentWithId(&#39;tblSessionsOfSelectedConsultant&#39;,view).clientId&#125;) bound to doctorSpecialityController.selectedItems: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowSelect listener=#&#123;bookingPastController.generateSessions&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;scStaff&#39;,view).clientId&#125;  :#&#123;p:resolveFirstComponentWithId(&#39;tblSessionsOfSelectedConsultant&#39;,view).clientId&#125;) bound to doctorSpecialityController.selectedItems: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=keyup listener=#&#123;bookingPastController.listnerStaffRowSelect&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;tblCon&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;panSpeciality&#39;,view).clientId&#125;  :#&#123;p:resolveFirstComponentWithId(&#39;tblSessionsOfSelectedConsultant&#39;,view).clientId&#125;) bound to selectTextConsultant: ajax_listener_unresolved -->
      <!-- TODO(p:ajax event=rowSelect listener=#&#123;bookingPastController.generateSessions&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;tblSessionsOfSelectedConsultant&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;tblBookingsOfSelectedSession&#39;,view).clientId&#125;) bound to bookingPastController.consultants: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=dateSelect listener=#&#123;bookingPastController.generateSessions&#125; process=&#64;this date update=:#&#123;p:resolveFirstComponentWithId(&#39;tblSessionsOfSelectedConsultant&#39;,view).clientId&#125;) bound to date: ajax_process_search_expression:&#64;this date -->
      <!-- TODO(p:ajax event=rowSelect listener=#&#123;bookingPastController.fillBillSessions&#125; process=&#64;this tblSessionsOfSelectedConsultant update=:#&#123;p:resolveFirstComponentWithId(&#39;tblBookingsOfSelectedSession&#39;,view).clientId&#125;) bound to bookingPastController.serviceSessions: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowSelect listener=#&#123;channelBillController.createBillfees&#125; process=&#64;this tblBookingsOfSelectedSession update=:#&#123;p:resolveFirstComponentWithId(&#39;detail&#39;,view).clientId&#125;) bound to bookingPastController.billSessions: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=blur listener=#&#123;channelBillController.calRefundTotal()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;tot&#39;,view).clientId&#125;) bound to bi.tmpChangedValue: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=blur listener=#&#123;channelBillController.checkRefundTotal()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;tot&#39;,view).clientId&#125; &#64;this) bound to bi.tmpChangedValue: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=change process=&#64;this update=settleAgent settleAgent2 settleBallance settleBallance2 settleAgRefLbl settleAgRefTxt) bound to settlePaymentMethod: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event=itemSelect process=&#64;this update=settleBallance settleBallance2 settleAgRefLbl settleAgRefTxt) bound to settleInstitution: ajax_event_unsupported:itemSelect -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;dlgSettle&#39;).show(); process=cmbSettlePs settleAgent2 settleAgRefTxt setBtn update=gpSettlePrint) bound to channelBillController.settleCredit: ajax_process_target_unresolved:setBtn -->
      <!-- TODO(p:ajax event=change listener=#&#123;bookingPastController.listnerMarkAbsent&#125; process=&#64;this) bound to absent: ajax_listener_unresolved -->
      <!-- TODO(f:ajax event=dateSelect process=&#64;this update=bSessionSearch) bound to fromDate: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event=dateSelect process=&#64;this update=bSessionSearch) bound to toDate: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton event=action process=txtBsSearch calFrom calTo btnBsSearch update=bSessionSearch) bound to channelSearchController.searchForBillSessions: ajax_process_target_unresolved:btnBsSearch -->
    </form>
  `,
})
export class ChannelBookingPastComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsForChannelAgentSettleOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly paymentMethodsForChannelSettleOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly titleOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { nameWithTitle: string; sessionDate: string; startingTime: string; paymentMethod: unknown; name: string; agentRefNo: string; createdAt: string; deptId: string; refundableTotal: number; ballance: number } = { nameWithTitle: '', sessionDate: '', startingTime: '', paymentMethod: null, name: '', agentRefNo: '', createdAt: '', deptId: '', refundableTotal: 0, ballance: 0 };
  protected readonly form = this.fb.nonNullable.group({
    selectText: [''],
    selectTextConsultant: [''],
    date: [null as string | null],
    cancelPaymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    comment: [''],
    refundPaymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    commentR: [''],
    settlePaymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    settleInstitution: [''],
    settleAgentRefNo: [''],
    title: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    name: [''],
    phone: [''],
    serialNo: [0],
    absent: [false],
    fromDate: [null as string | null],
    toDate: [null as string | null],
    txtSearch: [''],
  });


  protected bookingPastController: { selectTextConsultant: string | null; date: string | null; serialNo: number | null } = { selectTextConsultant: null, date: null, serialNo: null };

  protected channelBillController: { cancelPaymentMethod: PaymentMethod | null; comment: string | null; refundPaymentMethod: PaymentMethod | null; refundableTotal: number | null; commentR: string | null; settlePaymentMethod: PaymentMethod | null; settleAgentRefNo: string | null; institution: ChannelBillControllerInstitutionView | null } = { cancelPaymentMethod: null, comment: null, refundPaymentMethod: null, refundableTotal: null, commentR: null, settlePaymentMethod: null, settleAgentRefNo: null, institution: null };

  protected channelSearchController: { fromDate: string | null; toDate: string | null; txtSearch: string | null } = { fromDate: null, toDate: null, txtSearch: null };

  protected doctorSpecialityController: { selectText: string | null } = { selectText: null };

  protected enumController: { paymentMethodsForChannelAgentSettle: Record<string, string>[]; paymentMethodsForChannelSettle: Record<string, string>[] } = { paymentMethodsForChannelAgentSettle: [], paymentMethodsForChannelSettle: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly billControllerApi: BillControllerApi,
    private readonly bookingPastControllerApi: BookingPastControllerApi,
    private readonly channelBillControllerApi: ChannelBillControllerApi,
    private readonly channelSearchControllerApi: ChannelSearchControllerApi,
    private readonly doctorSpecialityControllerApi: DoctorSpecialityControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/channel/channel_booking_past.xhtml@43251)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/channel/channel_booking_past.xhtml@60286)
  // TODO(nav): outcome "channel_booking" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/channel/channel_booking_past.xhtml@68319)
  // TODO(nav): outcome "channel_booking" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/channel/channel_booking_past.xhtml@69318)
  // TODO(nav): outcome "channel_booking" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/channel/channel_booking_past.xhtml@70343)
  // TODO(nav): outcome "channel_booking" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/channel/channel_booking_past.xhtml@71518)
  // TODO(nav): outcome "channel_booking" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/channel/channel_booking_past.xhtml@72650)
  // TODO(nav): outcome "channel_booking" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/channel/channel_booking_past.xhtml@73806)
  // TODO(nav): outcome "channel_booking" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/channel/channel_booking_past.xhtml@74965)
  // TODO(nav): outcome "channel_booking" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/channel/channel_booking_past.xhtml@76016)
  // TODO(nav): outcome "channel_booking" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/channel/channel_booking_past.xhtml@77206)
  // TODO(nav): outcome "channel_booking" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/channel/channel_booking_past.xhtml@78229)
  // TODO(nav): outcome "channel_booking" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/channel/channel_booking_past.xhtml@79440)
  // TODO(nav): outcome "channel_booking" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/channel/channel_booking_past.xhtml@80641)
  // TODO(nav): outcome "channel_booking" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/channel/channel_booking_past.xhtml@81839)
  // TODO(nav): outcome "channel_patient_view_today" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/channel/channel_booking_past.xhtml@84566)
  // TODO(nav): outcome "channel_doctor_view_past" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/channel/channel_booking_past.xhtml@84793)
  // TODO(nav): outcome "channel_absent_view_today" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/channel/channel_booking_past.xhtml@85107)
  // TODO(nav): outcome "channel_cancel_view_today" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/channel/channel_booking_past.xhtml@85519)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-channel-channel-booking-past-xhtml');
    this.doctorSpecialityControllerApi.getSelectText().subscribe({
      next: (value) => { this.doctorSpecialityController.selectText = value; if (value != null) { this.form.patchValue({ selectText: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('doctorSpecialityController.selectText', error); },
    });
    this.bookingPastControllerApi.getSelectTextConsultant().subscribe({
      next: (value) => { this.bookingPastController.selectTextConsultant = value; if (value != null) { this.form.patchValue({ selectTextConsultant: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bookingPastController.selectTextConsultant', error); },
    });
    this.bookingPastControllerApi.getDate().subscribe({
      next: (value) => { this.bookingPastController.date = value; if (value != null) { this.form.patchValue({ date: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bookingPastController.date', error); },
    });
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
    this.bookingPastControllerApi.getSerialNo().subscribe({
      next: (value) => { this.bookingPastController.serialNo = value; /* TODO(read): scalar_control_not_proven: bookingPastController.serialNo */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bookingPastController.serialNo', error); },
    });
    this.channelSearchControllerApi.getFromDate().subscribe({
      next: (value) => { this.channelSearchController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('channelSearchController.fromDate', error); },
    });
    this.channelSearchControllerApi.getToDate().subscribe({
      next: (value) => { this.channelSearchController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('channelSearchController.toDate', error); },
    });
    this.channelSearchControllerApi.getTxtSearch().subscribe({
      next: (value) => { this.channelSearchController.txtSearch = value; if (value != null) { this.form.patchValue({ txtSearch: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('channelSearchController.txtSearch', error); },
    });
    this.enumControllerApi.getPaymentMethodsForChannelAgentSettle().subscribe({
      next: (value) => { this.paymentMethodsForChannelAgentSettleOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForChannelAgentSettle items', error); },
    });
    this.enumControllerApi.getPaymentMethodsForChannelSettle().subscribe({
      next: (value) => { this.paymentMethodsForChannelSettleOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForChannelSettle items', error); },
    });
    this.billControllerApi.getTitle$2().subscribe({
      next: (value) => { this.titleOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('billController.title~2 items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('settlePaymentMethod', this.paymentMethodsForChannelSettleOptions(), (item) => item.value);
    this.defaultFirstOption('title', this.titleOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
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

  protected makeNull(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bookingPastController.makeNull
    // business logic not yet extracted for makeNull — see eir::uir's module docs
    console.warn("makeNull: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected updateSerial(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bookingPastController.updateSerial
    // business logic not yet extracted for updateSerial — see eir::uir's module docs
    console.warn("updateSerial: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected updatePatient(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bookingPastController.updatePatient
    // business logic not yet extracted for updatePatient — see eir::uir's module docs
    console.warn("updatePatient: business logic not yet extracted — see eir::uir's module docs");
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

  protected nurse(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bookingPastController.nurse
    // business logic not yet extracted for nurse — see eir::uir's module docs
    console.warn("nurse: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/channel/channel_booking_past.xhtml)
    this.submitting.set(false);
  }

  protected doctor(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bookingPastController.doctor
    // business logic not yet extracted for doctor — see eir::uir's module docs
    console.warn("doctor: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/channel/channel_booking_past.xhtml)
    this.submitting.set(false);
  }

  protected session(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bookingPastController.session
    // business logic not yet extracted for session — see eir::uir's module docs
    console.warn("session: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/channel/channel_booking_past.xhtml)
    this.submitting.set(false);
  }

  protected phone(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bookingPastController.phone
    // business logic not yet extracted for phone — see eir::uir's module docs
    console.warn("phone: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/channel/channel_booking_past.xhtml)
    this.submitting.set(false);
  }

  protected user(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bookingPastController.user
    // business logic not yet extracted for user — see eir::uir's module docs
    console.warn("user: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/channel/channel_booking_past.xhtml)
    this.submitting.set(false);
  }

  protected show_dlgSettle(): void {
    (document.getElementById('dlg_dlgSettle') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_dlgSettle(): void {
    (document.getElementById('dlg_dlgSettle') as HTMLDialogElement | null)?.close();
  }
}
