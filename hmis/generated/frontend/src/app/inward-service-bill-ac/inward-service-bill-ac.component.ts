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
import { BookingControllerViewScopeApi } from '../api/booking-controller-view-scope.api';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { NavigationControllerApi } from '../api/navigation-controller.api';
import { OpdBillControllerApi } from '../api/opd-bill-controller.api';
import { PatientControllerApi } from '../api/patient-controller.api';
import { PaymentSchemeControllerApi } from '../api/payment-scheme-controller.api';

@Component({
  selector: 'app-inward-service-bill-ac',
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
      <button type="button" (click)="navigateToNewInwardServiceBill()" [disabled]="submitting()">New Inward Service Bill</button>
      <label class="mt-2">Type Patient Name or BHT : </label>
      <!-- TODO(widget): p:autoComplete bound to patientEncounter not emitted: entity_converter_not_proven:source_shape -->
      <button type="button" (click)="selectPatientEncounter()" [disabled]="submitting()">Select</button>
      <!-- TODO(widget): ui:repeat bound to opdBillController.opdItemDepartments not emitted: repeat_source_unproven -->
      <!-- TODO(widget): p:autoComplete bound to itemLight not emitted: entity_converter_not_proven:source_shape (converter, multiple, onfocus, scrollHeight) -->
      <!-- TODO(widget): p:selectOneListbox bound to itemLight not emitted: widget_not_proven -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="currentBillItemQty" type="text" formControlName="currentBillItemQty" class="w-100 mb-2" placeholder="Quentity" />
      <!-- TODO(widget-attributes): attributes bound to currentBillItemQty not reproduced: autocomplete, onfocus -->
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
      <!-- TODO(widget): p:dataTable bound to opdBillController.lstBillEntries not emitted: table_attributes_unsupported (column:headerText) -->
      <!-- TODO(widget): p:dataTable bound to opdBillController.lstBillFees not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to opdBillController.billFeeBundleEntrys not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to opdBillController.lstBillComponents not emitted: endpoint_not_available -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentMethod" formControlName="paymentMethod">
        @for (item of paymentMethodsForOpdBillingOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to paymentMethod not reproduced: class -->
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
      <!-- TODO(p:commandButton event=action process=btnNavigateToChannelBookingByDates update=&#64;all) bound to bookingControllerViewScope.navigateToChannelBookingFromMenuByDate: ajax_process_target_unresolved:btnNavigateToChannelBookingByDates -->
      <!-- TODO(p:commandButton class=ui-button-primary m-1 event=action process=btnNewOpdBill update=&#64;all) bound to opdBillController.navigateToNewInwardServiceBill: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=m-1 #&#123;dept eq opdBillController.selectedOpdItemDepartment ? &#39;ui-button-success&#39; : &#39;ui-button-primary&#39;&#125; event=action process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;acIx&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;departments&#39;,view).clientId&#125;) bound to opdBillController.departmentChanged: ajax_attribute_el:class -->
      <!-- TODO(p:ajax event=itemSelect process=&#64;this update=tblSs panelQty panelSessions) bound to opdBillController.itemLight: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=blur process=&#64;this update=tblSs panelQty panelSessions) bound to opdBillController.itemLight: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=keyup process=&#64;this update=tblSs panelQty panelSessions) bound to opdBillController.itemLight: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=w-100 ui-button-success event=action process=txtQty acIx btnAddIx :#&#123;p:resolveFirstComponentWithId(&#39;cmbPs&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;pay&#39;,view).clientId&#125; panelBillItems update= msg tblBillItem  :#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39;,view).clientId&#125; acIx pIxAdd txtQty focusLstIx :#&#123;p:resolveFirstComponentWithId(&#39;paymentDetails&#39;,view).clientId&#125;  :#&#123;p:resolveFirstComponentWithId(&#39;patientDeposit&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;txtVal&#39;,view).clientId&#125;) bound to opdBillController.addToBill: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event= process=calSessionDate update=dlgSessions) bound to sessionDate: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=blur process=calSessionDate update=dlgSessions) bound to sessionDate: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton class=w-100 mx-1 ui-button-secondary event=action onclick=function () &#123;                                                                     PF(&#39;dlgSessions&#39;).show();                                                                 &#125; process=btnViewSessions update=dlgSessions) bound to offset:19269: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=w-100 mx-1 ui-button-secondary event=action onclick=function () &#123;                                                                     PF(&#39;dlgSessions&#39;).show();                                                                 &#125; process=btnViewSessions update=dlgSessions) bound to offset:19269: ajax_script_not_carried:onclick -->
      <!-- TODO(f:ajax event=dateSelect listener=#&#123;opdBillController.fillBillSessionsLstner&#125; process=calS update=tblSs :#&#123;p:resolveFirstComponentWithId(&#39;lblTemS&#39;,view).clientId&#125;) bound to sessionDate: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;lblTemS&#39; -->
      <!-- TODO(p:ajax event=change process=&#64;this update=acIx) bound to department: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton class=w-100 mt-5 ui-button-warning event=action process=btnRefreshItemLight update=acIx departments) bound to opdBillController.fillDepartmentOpdItems: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event= process=btnRemove update=:#&#123;p:resolveFirstComponentWithId(&#39;tblBillItem&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;tabBillFee&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39;,view).clientId&#125;) bound to opdBillController.removeBillItem: ajax_process_target_unresolved:btnRemove -->
      <!-- TODO(p:ajax event=change listener=#&#123;opdBillController.changeTheSelectedFeeFromFeeBundle(billFeeBundleEntry.selectedBillFee)&#125; update=&#64;form) bound to billFeeBundleEntry.selectedBillFee: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= process=drSp update=drs) bound to speciality: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton event=action process=btnChangeDocByFee  drs update=:#&#123;p:resolveFirstComponentWithId(&#39;panelWorkingStaff&#39;,view).clientId&#125;) bound to opdBillController.changeBillDoctorByFee: ajax_process_target_unresolved:btnChangeDocByFee -->
      <!-- TODO(f:ajax event=keyup listener=#&#123;opdBillController.feeChangeListener(billFeeBundleEntry.selectedBillFee)&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;tblRequests&#39;,view).clientId&#125;  :#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39;,view).clientId&#125;) bound to billFeeBundleEntry.selectedBillFee.feeGrossValue: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=blur listener=#&#123;opdBillController.feeChangeListener(billFeeBundleEntry.selectedBillFee)&#125; process=&#64;this :#&#123;p:resolveFirstComponentWithId(&#39;tabBillFeeBundled&#39;,view).clientId&#125; update=:#&#123;p:resolveFirstComponentWithId(&#39;panelBillItems&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;msg&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39;,view).clientId&#125;) bound to billFeeBundleEntry.selectedBillFee.feeGrossValue: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change listener=#&#123;opdBillController.listnerForPaymentMethodChange()&#125; process=&#64;this cmbPs update=:#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39;,view).clientId&#125;  tblBillItem paymentDetails) bound to paymentMethod: ajax_process_search_expression:&#64;this cmbPs -->
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;opdBillController.calTotals()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39;,view).clientId&#125;  :#&#123;p:resolveFirstComponentWithId(&#39;tblRequests&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;tblBillItem&#39;,view).clientId&#125;) bound to opdBillController.toStaff: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;opdBillController.calTotals()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39;,view).clientId&#125;  :#&#123;p:resolveFirstComponentWithId(&#39;tblRequests&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;tblBillItem&#39;,view).clientId&#125;) bound to opdBillController.toStaff: ajax_owner_not_emitted -->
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
export class InwardServiceBillAcComponent implements OnInit, OnDestroy {
  protected readonly submitting = signal(false);

  protected readonly labsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly paymentMethodsForOpdBillingOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly paymentSchemesForOPDOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly titleOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { total: number; discount: number; netTotal: number; vat: number; cashBalance: number } = { total: 0, discount: 0, netTotal: 0, vat: 0, cashBalance: 0 };
  protected readonly form = this.fb.nonNullable.group({
    currentBillItemQty: [0],
    sessionDate: [null as string | null],
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    paymentScheme: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    comment: [''],
    strTenderedValue: [''],
    title: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    name: [''],
    phone: [''],
    fax: [''],
    mobile: [''],
    address: [''],
    code: [''],
    speciality: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    registration: [''],
    qualification: [''],
  });


  protected departmentController: { labs: Record<string, string>[] } = { labs: [] };

  protected enumController: { paymentMethodsForOpdBilling: Record<string, string>[] } = { paymentMethodsForOpdBilling: [] };

  protected opdBillController: { currentBillItemQty: number | null; sessionDate: string | null; comment: string | null; total: number | null; discount: number | null; netTotal: number | null; vat: number | null; strTenderedValue: string | null; title: Record<string, string>[] } = { currentBillItemQty: null, sessionDate: null, comment: null, total: null, discount: null, netTotal: null, vat: null, strTenderedValue: null, title: [] };

  protected paymentSchemeController: { paymentSchemesForOPD: Record<string, string>[] } = { paymentSchemesForOPD: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly bookingControllerViewScopeApi: BookingControllerViewScopeApi,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly navigationControllerApi: NavigationControllerApi,
    private readonly opdBillControllerApi: OpdBillControllerApi,
    private readonly patientControllerApi: PatientControllerApi,
    private readonly paymentSchemeControllerApi: PaymentSchemeControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-inward-service-bill-ac-xhtml');
    this.opdBillControllerApi.getCurrentBillItemQty().subscribe({
      next: (value) => { this.opdBillController.currentBillItemQty = value; /* TODO(read): scalar_control_not_proven: opdBillController.currentBillItemQty */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('opdBillController.currentBillItemQty', error); },
    });
    this.opdBillControllerApi.getSessionDate().subscribe({
      next: (value) => { this.opdBillController.sessionDate = value; if (value != null) { this.form.patchValue({ sessionDate: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('opdBillController.sessionDate', error); },
    });
    this.departmentControllerApi.getLabs().subscribe({
      next: (value) => { this.departmentController.labs = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('departmentController.labs', error); },
    });
    this.enumControllerApi.getPaymentMethodsForOpdBilling().subscribe({
      next: (value) => { this.enumController.paymentMethodsForOpdBilling = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForOpdBilling', error); },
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
    this.opdBillControllerApi.getTitle().subscribe({
      next: (value) => { this.opdBillController.title = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('opdBillController.title', error); },
    });
    this.departmentControllerApi.getLabs().subscribe({
      next: (value) => { this.labsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('departmentController.labs items', error); },
    });
    this.enumControllerApi.getPaymentMethodsForOpdBilling().subscribe({
      next: (value) => { this.paymentMethodsForOpdBillingOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForOpdBilling items', error); },
    });
    this.paymentSchemeControllerApi.getPaymentSchemesForOPD().subscribe({
      next: (value) => { this.paymentSchemesForOPDOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('paymentSchemeController.paymentSchemesForOPD items', error); },
    });
    this.opdBillControllerApi.getTitle().subscribe({
      next: (value) => { this.titleOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('opdBillController.title items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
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
    // TODO(nav): outcome "/cashier/index?faces-redirect=true" -> /webapp-cashier-index; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/inward/inward_service_bill_ac.xhtml)
    // TODO(nav): outcome "/channel/channel_booking_by_date?faces-redirect=true" -> /channel-booking-by-date; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/inward/inward_service_bill_ac.xhtml)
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

  protected navigateToNewInwardServiceBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome "/cashier/index?faces-redirect=true" -> /webapp-cashier-index; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/inward/inward_service_bill_ac.xhtml)
    // TODO(nav): outcome "/inward/inward_service_bill?faces-redirect=true" -> /inward-service-bill; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/inward/inward_service_bill_ac.xhtml)
    // TODO(nav): outcome "/inward/inward_service_bill_ac?faces-redirect=true" -> /inward-service-bill-ac; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/inward/inward_service_bill_ac.xhtml)
    this.opdBillControllerApi.navigateToNewInwardServiceBill().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToNewInwardServiceBill', error);
        this.submitting.set(false);
      },
    });
  }

  protected selectPatientEncounter(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: opdBillController.selectPatientEncounter
    // business logic not yet extracted for selectPatientEncounter — see eir::uir's module docs
    console.warn("selectPatientEncounter: business logic not yet extracted — see eir::uir's module docs");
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

  protected navigateToSearchPatients(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: opdBillController.navigateToSearchPatients
    // business logic not yet extracted for navigateToSearchPatients — see eir::uir's module docs
    console.warn("navigateToSearchPatients: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /opd-patient-search; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/inward/inward_service_bill_ac.xhtml)
    this.submitting.set(false);
  }

  protected navigateToOpdPatientProfile(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_service_bill_ac.xhtml)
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
}
