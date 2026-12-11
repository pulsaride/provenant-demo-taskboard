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
import { ClinicControllerApi } from '../api/clinic-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { NavigationControllerApi } from '../api/navigation-controller.api';
import { PaymentSchemeControllerApi } from '../api/payment-scheme-controller.api';
import { ClinicControllerListAndFilterSessionInstancesRequest, ClinicControllerNavigateBackToBookingsFromBillSessionRequest } from '../api/models';

@Component({
  selector: 'app-sessions',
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
      <button type="button" (click)="listCancelled()" [disabled]="submitting()">listCancelled</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <button type="button" (click)="listAll()" [disabled]="submitting()">listAll</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <!-- TODO(widget): p:dataTable bound to clinicController.sessionInstancesFiltered not emitted: table_attributes_unsupported (ajax, selection, selectionMode) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="itemToAddToBooking" formControlName="itemToAddToBooking">
        <option [ngValue]="null">Select</option>
        @for (item of itemsAvailableToAddToBookingOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to itemToAddToBooking not reproduced: autoWidth, class -->
      <button type="button" (click)="addItemToBooking()" [disabled]="submitting()">Add Item</button>
      <!-- TODO(widget): p:dataTable bound to clinicController.itemsAddedToBooking not emitted: table_attributes_unsupported (column:class) -->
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
      <span>{{ displayValues.feeTotalForSelectedBill }}</span>
      <span>{{ displayValues.feeDiscountForSelectedBill }}</span>
      <span>{{ displayValues.feeNetTotalForSelectedBill }}</span>
      <button type="button" (click)="addNormalFirstVisit()" [disabled]="submitting()">Add First Booking</button>
      <button type="button" (click)="addNormalSubsequentVisit()" [disabled]="submitting()">Add Subsequent Booking</button>
      <button type="button" (click)="markAsForeigner()" [disabled]="submitting()">Mark Foreigner</button>
      <button type="button" (click)="markAsLocal()" [disabled]="submitting()">Mark Local</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="strTenderedValue" type="text" formControlName="strTenderedValue" class="w-100 text-end" />
      <!-- TODO(widget-attributes): attributes bound to strTenderedValue not reproduced: onfocus -->
      <span>{{ displayValues.allowedCreditLimit }}</span>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="institution" type="text" formControlName="institution" />
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: autocomplete_columns_not_carried, class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="agentRefNo" type="text" formControlName="agentRefNo" class="mx-2" />
      <!-- TODO(widget-attributes): attributes bound to agentRefNo not reproduced: autocomplete, size -->
      <!-- TODO(widget): p:dataTable bound to clinicController.institution.agentReferenceBooks not emitted: endpoint_not_available -->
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
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="creditCompany" type="text" formControlName="creditCompany" placeholder="Company (Type at least 4 letters to search)" />
      <!-- TODO(widget-attributes): attributes bound to creditCompany not reproduced: class, inputStyleClass -->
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
      <span>{{ displayValues.feeTotalForSelectedBill }}</span>
      <span>{{ displayValues.feeTotalForSelectedBill }}</span>
      <!-- TODO(widget): p:dataTable bound to clinicController.selectedItemFeesWithouZeros not emitted: table_attributes_unsupported (column:rendered) -->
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
      <!-- TODO(widget): ui:repeat bound to clinicController.departmentPreference.channellingBillCopiesList not emitted: repeat_source_unproven -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;clinicController.listAndFilterSessionInstances()&#125; process=&#64;this update=groupFilteredSessions gdManageBookings panelBookingDetails) bound to sessionInstanceFilter: ajax_update_target_static:gdManageBookings -->
      <!-- TODO(p:ajax event=rowSelect listener=#&#123;clinicController.sessionInstanceSelected()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;totalsPanel&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;panelBookingDetails&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;gdManageBookings&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;gpAdditionalItems&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;lstAddedItems&#39;,view).clientId&#125;) bound to clinicController.sessionInstancesFiltered: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change listener=#&#123;clinicController.fillBaseFees&#125; process=lstItems update=totalsPanel :#&#123;p:resolveFirstComponentWithId(&#39;gpFeeTotal&#39;,view).clientId&#125;) bound to itemToAddToBooking: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;gpFeeTotal&#39; -->
      <!-- TODO(p:commandButton class=ui-button-success event=action process=lstItems btnAddItem update=changeItemfees totalsPanel paymentDetails :#&#123;p:resolveFirstComponentWithId(&#39;gpFeeTotal&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;lstAddedItems&#39;,view).clientId&#125; lstItems panelBookingDetails) bound to clinicController.addItemToBooking: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event=blur listener=#&#123;clinicController.calculateSelectedBillSessionTotal&#125; process=txtFeeValueForLocal update=:#&#123;p:resolveFirstComponentWithId(&#39;paymentDetails&#39;,view).clientId&#125;  :#&#123;p:resolveFirstComponentWithId(&#39;totalsPanel&#39;,view).clientId&#125;  :#&#123;p:resolveFirstComponentWithId(&#39;gpFeeTotal&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;panelBookingDetails&#39;,view).clientId&#125;) bound to itemFee.fee: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=blur listener=#&#123;clinicController.calculateSelectedBillSessionTotal&#125; process=txtFeeValueForForeigner update=:#&#123;p:resolveFirstComponentWithId(&#39;lstAddedItems&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;totalsPanel&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;paymentDetails&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;gpFeeTotal&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;panelBookingDetails&#39;,view).clientId&#125;) bound to itemFee.ffee: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-danger event=action process=btnRemoveAdditem update=:#&#123;p:resolveFirstComponentWithId(&#39;lstAddedItems&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;paymentDetails&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;gpFeeTotal&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;panelBookingDetails&#39;,view).clientId&#125;) bound to clinicController.removeAddedAditionalItems: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event=change listener=#&#123;clinicController.calculateSelectedBillSessionTotal()&#125; process=&#64;this update=gdManageBookings :#&#123;p:resolveFirstComponentWithId(&#39;totalsPanel&#39;,view).clientId&#125; paymentDetails lstItems) bound to paymentMethod: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;totalsPanel&#39; -->
      <!-- TODO(p:ajax event=change listener=#&#123;clinicController.calculateSelectedBillSessionTotal()&#125; process=&#64;this update=gdManageBookings :#&#123;p:resolveFirstComponentWithId(&#39;totalsPanel&#39;,view).clientId&#125; paymentDetails lstItems) bound to paymentScheme: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;totalsPanel&#39; -->
      <!-- TODO(p:commandButton class=mx-2 event=action process=&#64;this update=gpLocalForeign totalsPanel panelBookingDetails) bound to clinicController.markAsForeigner: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=mx-2 event=action process=&#64;this update=gpLocalForeign totalsPanel panelBookingDetails) bound to clinicController.markAsLocal: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event=keyup process=paid update=balance) bound to strTenderedValue: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=blur update=paid) bound to strTenderedValue: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event=itemSelect listener=#&#123;clinicController.validateAgentBalance()&#125; process=&#64;this update=balance2 creditLimitofagency totalsPanel agRefLbl agRefTxt :#&#123;p:resolveFirstComponentWithId(&#39;agRefLbl&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;tblAgentBooks&#39;,view).clientId&#125; gdManageBookings) bound to institution: ajax_event_unsupported:itemSelect -->
      <!-- TODO(f:ajax event=itemSelect listener=#&#123;clinicController.calTotals()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;paymentDetails&#39;,view).clientId&#125;) bound to creditCompany: ajax_event_unsupported:itemSelect -->
      <!-- TODO(f:ajax event=itemSelect process=creditCom) bound to clinicController.referredByInstitution: ajax_owner_not_emitted -->
      <!-- TODO(p:commandLink event=action oncomplete=PF(&#39;dlg&#39;).show(); process=btnAddNewDoc update=#&#123;p:resolveFirstComponentWithId(&#39;panDoc&#39;,view).clientId&#125;) bound to doctorController.prepareAdd: ajax_process_target_unresolved:btnAddNewDoc -->
      <!-- TODO(f:ajax event=itemSelect process=creditCom) bound to clinicController.collectingCentre: ajax_owner_not_emitted -->
    </form>
  `,
})
export class SessionsComponent implements OnInit, OnDestroy {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Item>); not extracted yet
  protected readonly itemsAvailableToAddToBookingOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly paymentMethodsForChannelingOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly paymentSchemesForChannelOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly banksOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly paperTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { feeTotalForSelectedBill: number; feeDiscountForSelectedBill: number; feeNetTotalForSelectedBill: number; allowedCreditLimit: number; name: string; nameWithTitle: string; sessionDate: string; startingTime: string; reserveNumbers: string } = { feeTotalForSelectedBill: 0, feeDiscountForSelectedBill: 0, feeNetTotalForSelectedBill: 0, allowedCreditLimit: 0, name: '', nameWithTitle: '', sessionDate: '', startingTime: '', reserveNumbers: '' };
  // TODO(duplicate_control): institution is bound by widgets of different kind or type (AutoComplete:string:-:disabled=false / select(multiple=false):unknown:-:disabled=false); the first defines the form control
  protected readonly form = this.fb.nonNullable.group({
    sessionInstanceFilter: [''],
    itemToAddToBooking: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    paymentScheme: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    strTenderedValue: [''],
    institution: [''],
    agentRefNo: [''],
    no: [''],
    creditCompany: [''],
    name: [''],
    phone: [''],
    fax: [''],
    mobile: [''],
    address: [''],
    code: [''],
    speciality: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    registration: [''],
    qualification: [''],
    channelBillPaperType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected clinicController: { itemsAvailableToAddToBooking: Record<string, string>[]; feeTotalForSelectedBill: number | null; feeDiscountForSelectedBill: number | null; feeNetTotalForSelectedBill: number | null } = { itemsAvailableToAddToBooking: [], feeTotalForSelectedBill: null, feeDiscountForSelectedBill: null, feeNetTotalForSelectedBill: null };

  protected paymentSchemeController: { paymentSchemesForChannel: Record<string, string>[] } = { paymentSchemesForChannel: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly clinicControllerApi: ClinicControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly navigationControllerApi: NavigationControllerApi,
    private readonly paymentSchemeControllerApi: PaymentSchemeControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/clinic/sessions.xhtml@83293)
  // TODO(nav): outcome "/channel/session_instance?faces-redirect=true" -> /session-instance; action method navigateToManageSessionInstance(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/clinic/sessions.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-clinic-sessions-xhtml');
    this.clinicControllerApi.getItemsAvailableToAddToBooking({ fromDate: this.queryText('fromDate'), toDate: this.queryText('toDate') }).subscribe({
      next: (value) => { this.clinicController.itemsAvailableToAddToBooking = value;  },
      error: (error: unknown) => { console.error('clinicController.itemsAvailableToAddToBooking', error); },
    });
    this.paymentSchemeControllerApi.getPaymentSchemesForChannel().subscribe({
      next: (value) => { this.paymentSchemeController.paymentSchemesForChannel = value;  },
      error: (error: unknown) => { console.error('paymentSchemeController.paymentSchemesForChannel', error); },
    });
    this.clinicControllerApi.getFeeTotalForSelectedBill({ fromDate: this.queryText('fromDate'), toDate: this.queryText('toDate') }).subscribe({
      next: (value) => { this.clinicController.feeTotalForSelectedBill = value;  },
      error: (error: unknown) => { console.error('clinicController.feeTotalForSelectedBill', error); },
    });
    this.clinicControllerApi.getFeeDiscountForSelectedBill({ fromDate: this.queryText('fromDate'), toDate: this.queryText('toDate') }).subscribe({
      next: (value) => { this.clinicController.feeDiscountForSelectedBill = value;  },
      error: (error: unknown) => { console.error('clinicController.feeDiscountForSelectedBill', error); },
    });
    this.clinicControllerApi.getFeeNetTotalForSelectedBill({ fromDate: this.queryText('fromDate'), toDate: this.queryText('toDate') }).subscribe({
      next: (value) => { this.clinicController.feeNetTotalForSelectedBill = value;  },
      error: (error: unknown) => { console.error('clinicController.feeNetTotalForSelectedBill', error); },
    });
    this.enumControllerApi.getPaymentMethodsForChanneling$2().subscribe({
      next: (value) => { this.paymentMethodsForChannelingOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForChanneling~2 items', error); },
    });
    this.paymentSchemeControllerApi.getPaymentSchemesForChannel().subscribe({
      next: (value) => { this.paymentSchemesForChannelOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('paymentSchemeController.paymentSchemesForChannel items', error); },
    });
    this.enumControllerApi.getPaperTypes$2().subscribe({
      next: (value) => { this.paperTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paperTypes~2 items', error); },
    });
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
    // TODO(call): form_body_not_proven:iteration_variable_written: clinicController.addToDayToToDateNew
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
    // TODO(call): form_body_not_proven:iteration_variable_written: clinicController.addSingleDateToToDateNew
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
    // TODO(call): form_body_not_proven:iteration_variable_written: clinicController.addTwoDaysNew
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
    // TODO(call): form_body_not_proven:iteration_variable_written: clinicController.addSevenDaysNew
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
    // TODO(call): form_body_not_proven:iteration_variable_written: clinicController.addMonthNew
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
    // TODO(nav): outcome "/cashier/index?faces-redirect=true" -> /webapp-cashier-index; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/clinic/sessions.xhtml)
    // TODO(nav): outcome "/opd/opd_bill?faces-redirect=true" -> /opd-opd-bill; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/clinic/sessions.xhtml)
    // TODO(nav): outcome "/opd/opd_bill_ac?faces-redirect=true" -> /opd-bill-ac; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/clinic/sessions.xhtml)
    this.submitting.set(false);
  }

  protected listCompleted(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: clinicController.listCompleted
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
    // TODO(call): form_body_not_proven:iteration_variable_written: clinicController.listOngoing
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
    // TODO(call): form_body_not_proven:iteration_variable_written: clinicController.listPending
    // business logic not yet extracted for listPending — see eir::uir's module docs
    console.warn("listPending: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected listCancelled(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: clinicController.listCancelled
    // business logic not yet extracted for listCancelled — see eir::uir's module docs
    console.warn("listCancelled: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected listAll(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: clinicController.listAll
    // business logic not yet extracted for listAll — see eir::uir's module docs
    console.warn("listAll: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addItemToBooking(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: clinicController.addItemToBooking
    // business logic not yet extracted for addItemToBooking — see eir::uir's module docs
    console.warn("addItemToBooking: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addNormalFirstVisit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: clinicController.addNormalFirstVisit
    // business logic not yet extracted for addNormalFirstVisit — see eir::uir's module docs
    console.warn("addNormalFirstVisit: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addNormalSubsequentVisit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: clinicController.addNormalSubsequentVisit
    // business logic not yet extracted for addNormalSubsequentVisit — see eir::uir's module docs
    console.warn("addNormalSubsequentVisit: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected markAsForeigner(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: clinicController.markAsForeigner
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
    // TODO(call): form_body_not_proven:iteration_variable_written: clinicController.markAsLocal
    // business logic not yet extracted for markAsLocal — see eir::uir's module docs
    console.warn("markAsLocal: business logic not yet extracted — see eir::uir's module docs");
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
    const body = { departmentPreferenceChannelBillPaperType: this.form.getRawValue().channelBillPaperType } as unknown as ClinicControllerNavigateBackToBookingsFromBillSessionRequest;
    this.clinicControllerApi.navigateBackToBookingsFromBillSession({ fromDate: this.queryText('fromDate'), toDate: this.queryText('toDate') }, body).subscribe({
      next: () => {
        void this.router.navigateByUrl('/sessions');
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
    const body = { sessionInstanceFilter: this.form.getRawValue().sessionInstanceFilter } as unknown as ClinicControllerListAndFilterSessionInstancesRequest;
    this.clinicControllerApi.listAndFilterSessionInstances({ fromDate: this.queryText('fromDate'), toDate: this.queryText('toDate') }, body).subscribe({
      next: () => {
        this.reload_groupFilteredSessions();
        this.reload_panelBookingDetails();
      },
      error: (error: unknown) => {
        console.error('listAndFilterSessionInstances', error);
      },
    });
  }

  private reload_groupFilteredSessions(): void {
  }

  private reload_panelBookingDetails(): void {
    this.clinicControllerApi.getFeeTotalForSelectedBill({ fromDate: this.queryText('fromDate'), toDate: this.queryText('toDate') }).subscribe({
      next: (value) => { this.clinicController.feeTotalForSelectedBill = value;  },
      error: (error: unknown) => { console.error('clinicController.feeTotalForSelectedBill', error); },
    });
  }

  protected show_dlg(): void {
    (document.getElementById('dlg_dlg') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_dlg(): void {
    (document.getElementById('dlg_dlg') as HTMLDialogElement | null)?.close();
  }
}
