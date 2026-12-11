import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { AreaControllerApi } from '../api/area-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { OpdBillControllerApi } from '../api/opd-bill-controller.api';
import { PatientControllerApi } from '../api/patient-controller.api';
import { PaymentSchemeControllerApi } from '../api/payment-scheme-controller.api';
import { PharmacyFastRetailSaleForCashierControllerApi } from '../api/pharmacy-fast-retail-sale-for-cashier-controller.api';
import { SessionControllerApi } from '../api/session-controller.api';
import { PaymentMethod } from '../api/models';

@Component({
  selector: 'app-pharmacy-fast-retail-sale-for-cashier',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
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
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:content -->
      <button type="button" (click)="settlePreBill()" [disabled]="submitting()">Settle Bill At Cashier</button>
      <!-- TODO(widget): p:autoComplete bound to selectedAmp not emitted: entity_converter_not_proven:source_shape (accesskey, maxResults, queryDelay) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="intQty" type="text" formControlName="intQty" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to intQty not reproduced: accesskey, autocomplete, onfocus -->
      <label class="w-100">&#160;</label>
      <button type="button" (click)="addBillItemMultipleBatches()" [disabled]="submitting()">Add</button>
      <!-- TODO(widget): output bound to pharmacyFastRetailSaleForCashierController.billItem.instructions not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to pharmacyFastRetailSaleForCashierController.preBill.billItems not emitted: table_attributes_unsupported (ajax, column:rendered, editable, sortBy) -->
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
      <input id="name" type="text" formControlName="name" class="form-control" placeholder="Enter the Name of the patient" />
      <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete, validation_message:validatorMessage -->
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
      <!-- TODO(widget-attributes): attributes bound to mobileNumberStringTransient not reproduced: autocomplete, validation_message:validatorMessage -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="phoneNumberStringTransient" type="text" formControlName="phoneNumberStringTransient" class="form-control" placeholder="Phone Number" />
      <!-- TODO(widget-attributes): attributes bound to phoneNumberStringTransient not reproduced: autocomplete, validation_message:validatorMessage -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="email" type="text" formControlName="email" class="form-control" placeholder="Enter Email here" />
      <!-- TODO(widget-attributes): attributes bound to email not reproduced: autocomplete -->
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
      <label class="mx-3">Name </label>
      <label class="mx-3"> : </label>
      <!-- TODO(widget): p:badge bound to specificStatus not emitted: widget_not_proven -->
      <span>{{ displayValues.nameWithTitle }}</span>
      <label class="mx-3">Gender </label>
      <label class="mx-3"> : </label>
      <!-- TODO(widget): output bound to pharmacyFastRetailSaleForCashierController.patient.person.sex not emitted: endpoint_not_available -->
      <label class="mx-3">Date of Birth </label>
      <label class="mx-3"> : </label>
      <!-- TODO(widget): output bound to pharmacyFastRetailSaleForCashierController.patient.person.dob not emitted: endpoint_not_available -->
      <label class="mx-3">Age </label>
      <label class="mx-3"> : </label>
      <!-- TODO(widget): output bound to pharmacyFastRetailSaleForCashierController.patient.person.ageAsString not emitted: endpoint_not_available -->
      <label class="mx-3">Mobile No. </label>
      <label class="mx-3"> : </label>
      <!-- TODO(widget): output bound to pharmacyFastRetailSaleForCashierController.patient.person.mobile not emitted: endpoint_not_available -->
      <label class="mx-3">Phone No. </label>
      <label class="mx-3"> : </label>
      <!-- TODO(widget): output bound to pharmacyFastRetailSaleForCashierController.patient.person.phone not emitted: endpoint_not_available -->
      <label class="mx-3">Email </label>
      <label class="mx-3"> : </label>
      <label class="mx-3">National ID No. </label>
      <label class="mx-3"> : </label>
      <label class="mx-3">Address </label>
      <label class="mx-3"> : </label>
      <label class="mx-3">Area </label>
      <label class="mx-3"> : </label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentMethod" formControlName="paymentMethod">
        @for (item of paymentMethodsForPharmacyBillingOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentScheme" formControlName="paymentScheme">
        @for (item of itemsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <label>Referring Doctor</label>
      <!-- TODO(widget): p:autoComplete bound to referredBy not emitted: entity_converter_not_proven:source_shape -->
      <label>Comments</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="comment" formControlName="comment" class="w-100 mx-4"></textarea>
      <label>Counter</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="counter" formControlName="counter">
        <option [ngValue]="null">Any</option>
        @for (item of loggableSubDepartmentsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to counter not reproduced: class -->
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
      <label class="m-2">Paper Type</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="pharmacyBillPaperType" formControlName="pharmacyBillPaperType">
        <option [ngValue]="null">Please Select Paper Type</option>
        @for (item of paperTypesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to pharmacyBillPaperType not reproduced: class -->
      <dialog id="dlg_PrintLables">
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="billItem" formControlName="billItem">
          <!-- TODO(options): not emitted: literal_value_type_unproven -->
          <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
        </select>
      <!-- TODO(widget): call bound to pharmacyFastRetailSaleForCashierController.enableLabelPrint not emitted: endpoint_not_available -->
        <button type="button" (click)="hide_PrintLables()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:onShow -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(widget): p:dialog bound to  not emitted: dialog_attributes_unsupported:rendered -->
      <!-- TODO(p:commandButton class=mx-2 event=action) bound to offset:2841: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=mx-2 event=action) bound to offset:3308: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;pharmacyFastRetailSaleForCashierController.handleAmpSelect&#125; process=&#64;this update=txtQty focusQty) bound to pharmacyFastRetailSaleForCashierController.selectedAmp: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton accesskey=a event=action oncomplete=setTimeout(function()&#123;document.getElementById(&#39;acAmp&#39;).focus();&#125;, 100); process=&#64;this acAmp txtQty update=:#&#123;p:resolveFirstComponentWithId(&#39;netTotal&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;dis&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;total&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;panelBillDetails&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;tblBillItem&#39;,view).clientId&#125; acAmp txtQty focusItem :#&#123;p:resolveFirstComponentWithId(&#39;panelError&#39;,view).clientId&#125;) bound to pharmacyFastRetailSaleForCashierController.addBillItemMultipleBatches: ajax_attribute_unsupported:accesskey -->
      <!-- TODO(p:commandButton accesskey=a event=action oncomplete=setTimeout(function()&#123;document.getElementById(&#39;acAmp&#39;).focus();&#125;, 100); process=&#64;this acAmp txtQty update=:#&#123;p:resolveFirstComponentWithId(&#39;netTotal&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;dis&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;total&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;panelBillDetails&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;tblBillItem&#39;,view).clientId&#125; acAmp txtQty focusItem :#&#123;p:resolveFirstComponentWithId(&#39;panelError&#39;,view).clientId&#125;) bound to pharmacyFastRetailSaleForCashierController.addBillItemMultipleBatches: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:ajax event=rowEdit listener=#&#123;pharmacyFastRetailSaleForCashierController.onEdit&#125; update=&#64;this gros :#&#123;p:resolveFirstComponentWithId(&#39;panelBillDetails&#39;,view).clientId&#125;) bound to pharmacyFastRetailSaleForCashierController.preBill.billItems: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowEditCancel listener=#&#123;pharmacyFastRetailSaleForCashierController.onEdit&#125; update=&#64;this gros :#&#123;p:resolveFirstComponentWithId(&#39;panelBillDetails&#39;,view).clientId&#125;) bound to pharmacyFastRetailSaleForCashierController.preBill.billItems: ajax_owner_not_emitted -->
      <!-- TODO(p:commandLink event=action oncomplete=PF(&#39;dlg&#39;).show(); process=showDetails update=#&#123;p:resolveFirstComponentWithId(&#39;panDoc&#39;,view).clientId&#125;) bound to offset:15555: ajax_owner_not_emitted -->
      <!-- TODO(p:commandLink event=action oncomplete=PF(&#39;dlg&#39;).show(); process=showDetails update=#&#123;p:resolveFirstComponentWithId(&#39;panDoc&#39;,view).clientId&#125;) bound to offset:15555: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;substituteDialog&#39;).show(); process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;substituteDlg&#39;,view).clientId&#125;) bound to pharmacyFastRetailSaleForCashierController.prepareSubstitute: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;substituteDlg&#39; -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;substituteDialog&#39;).show(); process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;substituteDlg&#39;,view).clientId&#125;) bound to pharmacyFastRetailSaleForCashierController.prepareSubstitute: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:commandButton class=ui-button-info event=action oncomplete=PF(&#39;instructions&#39;).show(); process=processInstructions update=#&#123;p:resolveFirstComponentWithId(&#39;instructionDetials&#39;,view).clientId&#125;) bound to offset:17248: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-warning event=action oncomplete=PF(&#39;instructions&#39;).hide() process=&#64;this) bound to offset:18738: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-info w-100 event=action oncomplete=PF(&#39;printLabelSectionView&#39;).show() update=printLabelSection) bound to pharmacyFastRetailSaleForCashierController.enableLabelPrint: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-success w-100 event=action process=btnAddRx instructionDetials  update=tblBillItem) bound to pharmacyFastRetailSaleForCashierController.addPrescriptionToBillitem: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-danger event=action process=btnDelete update=tblBillItem :#&#123;p:resolveFirstComponentWithId(&#39;panelBillDetails&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;panelPayment&#39;,view).clientId&#125;) bound to pharmacyFastRetailSaleForCashierController.removeBillItem: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event= process=&#64;this update=viewPatient editPatient btnDone edit) bound to pharmacyFastRetailSaleForCashierController.patientDetailsEditable: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton alt=Save Patient Details class=ui-button-success event=action update=:#&#123;p:resolveFirstComponentWithId(&#39;panelPatient&#39;,view).clientId&#125; ) bound to patientController.saveSelected: ajax_attribute_unsupported:alt -->
      <!-- TODO(p:commandButton event=action process=btnSearchbyPhoneNo txtQuickSearchPhoneNumber panelPayment update=panelPatient selectPatient editPatient viewPatient panelPayment panelBillDetails) bound to patientController.quickSearchPatientLongPhoneNumber: ajax_process_target_unresolved:btnSearchbyPhoneNo -->
      <!-- TODO(p:commandButton event=action process=btnAddNewPatient update=panelPatient selectPatient editPatient viewPatient panelPayment panelBillDetails) bound to patientController.quickSearchNewPatient: ajax_process_target_unresolved:btnAddNewPatient -->
      <!-- TODO(p:commandButton event=action process=btnSelectPt panelPayment update=:#&#123;p:resolveFirstComponentWithId(&#39;panelPatient&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;panelPayment&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;panelBillDetails&#39;,view).clientId&#125;) bound to patientController.selectQuickOneFromQuickSearchPatient: ajax_process_target_unresolved:btnSelectPt -->
      <!-- TODO(p:ajax event=change process=cmbTitle update=cmbSex) bound to title: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event=keyup process=&#64;this update=dpDob) bound to ageYearsComponent: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event=keyup process=&#64;this update=dpDob) bound to ageMonthsComponent: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event=keyup process=&#64;this update=dpDob) bound to ageDaysComponent: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=dateSelect process=&#64;this update=year month day) bound to pharmacyFastRetailSaleForCashierController.patient.person.dob: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change listener=#&#123;pharmacyFastRetailSaleForCashierController.listnerForPaymentMethodChange()&#125; process=&#64;this cmbPs cmbPaymentScheme update=panelBillDetails panelPaymentDetails) bound to paymentMethod: ajax_process_target_unresolved:cmbPs -->
      <!-- TODO(p:ajax event=change listener=#&#123;pharmacyFastRetailSaleForCashierController.listnerForPaymentMethodChange()&#125; process=&#64;this pay  update=panelBillDetails panelPaymentDetails) bound to paymentScheme: ajax_process_search_expression:&#64;this pay -->
      <!-- TODO(p:ajax event=keyup process=total dis netTotal paid update=balance netTotal) bound to cashPaid: ajax_process_target_unresolved:total -->
      <!-- TODO(p:commandButton class=mx-2 event=action) bound to offset:83656: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=mx-2 event=action) bound to offset:84129: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary mx-1 event=action onclick=PF(&#39;fastSaleCashierConfigDialog&#39;).show();) bound to offset:85320: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary mx-1 event=action onclick=PF(&#39;fastSaleCashierConfigDialog&#39;).show();) bound to offset:85320: ajax_script_not_carried:onclick -->
      <!-- TODO(p:commandButton class=ui-button-info mx-3 event=action oncomplete=PF(&#39;PrintLables&#39;).show()) bound to offset:87903: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change process=group update=printLabelSectionAfterSettle) bound to billItem: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton class=m-1 event=action) bound to offset:91744: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=open listener=#&#123;pharmacyConfigController.loadCurrentConfig&#125; update=fastSaleCashierConfigForm) bound to offset:97423: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;fastSaleCashierConfigDialog&#39;).hide(); return false;) bound to offset:100727: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;fastSaleCashierConfigDialog&#39;).hide(); return false;) bound to offset:100727: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class PharmacyFastRetailSaleForCashierComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly titleOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly sexOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly allPatientSpecificLabelsOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly paymentMethodsForPharmacyBillingOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly itemsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly loggableSubDepartmentsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly paperTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { nameWithTitle: string; total: number; discount: number; netTotal: number; balance: number } = { nameWithTitle: '', total: 0, discount: 0, netTotal: 0, balance: 0 };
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
    specificStatus: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    specificStatusComment: [''],
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    paymentScheme: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    comment: [''],
    counter: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    cashPaid: [0],
    pharmacyBillPaperType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    billItem: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected opdBillController: { title: Record<string, string>[]; sex: Record<string, string>[] } = { title: [], sex: [] };

  protected patientController: { quickSearchPhoneNumber: string | null; allPatientSpecificLabels: Record<string, string>[] } = { quickSearchPhoneNumber: null, allPatientSpecificLabels: [] };

  protected paymentSchemeController: { items: Record<string, string>[] } = { items: [] };

  protected pharmacyFastRetailSaleForCashierController: { patientDetailsEditable: boolean | null; paymentMethod: PaymentMethod | null; comment: string | null; cashPaid: number | null; balance: number | null } = { patientDetailsEditable: null, paymentMethod: null, comment: null, cashPaid: null, balance: null };

  protected sessionController: { loggableSubDepartments: Record<string, string>[] } = { loggableSubDepartments: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
    private readonly areaControllerApi: AreaControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly opdBillControllerApi: OpdBillControllerApi,
    private readonly patientControllerApi: PatientControllerApi,
    private readonly paymentSchemeControllerApi: PaymentSchemeControllerApi,
    private readonly pharmacyFastRetailSaleForCashierControllerApi: PharmacyFastRetailSaleForCashierControllerApi,
    private readonly sessionControllerApi: SessionControllerApi,
  ) {}
  // TODO(nav): outcome "/pharmacy/pharmacy_fast_retail_sale_for_cashier?faces-redirect=true" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/pharmacy/pharmacy_fast_retail_sale_for_cashier.xhtml@2654)
  // TODO(nav): outcome "/pharmacy/pharmacy_fast_retail_sale_1?faces-redirect=true" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/pharmacy/pharmacy_fast_retail_sale_for_cashier.xhtml@2841)
  // TODO(nav): outcome "/pharmacy/pharmacy_fast_retail_sale_2?faces-redirect=true" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/pharmacy/pharmacy_fast_retail_sale_for_cashier.xhtml@3081)
  // TODO(nav): outcome "/pharmacy/pharmacy_fast_retail_sale_3?faces-redirect=true" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/pharmacy/pharmacy_fast_retail_sale_for_cashier.xhtml@3308)
  // TODO(nav): outcome "pharmacy_bill_retail_sale" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/pharmacy/pharmacy_fast_retail_sale_for_cashier.xhtml@4215)
  // TODO(nav): outcome "/pharmacy/pharmacy_fast_retail_sale?faces-redirect=true" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/pharmacy/pharmacy_fast_retail_sale_for_cashier.xhtml@83412)
  // TODO(nav): outcome "/pharmacy/pharmacy_fast_retail_sale_1?faces-redirect=true" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/pharmacy/pharmacy_fast_retail_sale_for_cashier.xhtml@83656)
  // TODO(nav): outcome "/pharmacy/pharmacy_fast_retail_sale_2?faces-redirect=true" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/pharmacy/pharmacy_fast_retail_sale_for_cashier.xhtml@83899)
  // TODO(nav): outcome "/pharmacy/pharmacy_fast_retail_sale_3?faces-redirect=true" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/pharmacy/pharmacy_fast_retail_sale_for_cashier.xhtml@84129)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/pharmacy/pharmacy_fast_retail_sale_for_cashier.xhtml@85783)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/pharmacy/pharmacy_fast_retail_sale_for_cashier.xhtml@86534)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/pharmacy/pharmacy_fast_retail_sale_for_cashier.xhtml@87283)
  // TODO(nav): outcome "pharmacy_bill_retail_sale" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/pharmacy/pharmacy_fast_retail_sale_for_cashier.xhtml@91215)
  // TODO(nav): outcome "pharmacy_fast_retail_sale?faces-redirect=true" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/pharmacy/pharmacy_fast_retail_sale_for_cashier.xhtml@91744)
  // TODO(nav): outcome (none) unresolved: action_method_return_type_not_string; action method saveSelected(path): argument binding unproven, no call emitted (source: src/main/webapp/pharmacy/pharmacy_fast_retail_sale_for_cashier.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.pharmacyFastRetailSaleForCashierControllerApi.getPatientDetailsEditable().subscribe({
      next: (value) => { this.pharmacyFastRetailSaleForCashierController.patientDetailsEditable = value; /* TODO(read): scalar_control_not_proven: pharmacyFastRetailSaleForCashierController.patientDetailsEditable */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('pharmacyFastRetailSaleForCashierController.patientDetailsEditable', error); },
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
    this.pharmacyFastRetailSaleForCashierControllerApi.getPaymentMethod().subscribe({
      next: (value) => { this.pharmacyFastRetailSaleForCashierController.paymentMethod = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('pharmacyFastRetailSaleForCashierController.paymentMethod', error); },
    });
    this.paymentSchemeControllerApi.getItems().subscribe({
      next: (value) => { this.paymentSchemeController.items = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('paymentSchemeController.items', error); },
    });
    this.pharmacyFastRetailSaleForCashierControllerApi.getComment().subscribe({
      next: (value) => { this.pharmacyFastRetailSaleForCashierController.comment = value; if (value != null) { this.form.patchValue({ comment: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('pharmacyFastRetailSaleForCashierController.comment', error); },
    });
    this.sessionControllerApi.getLoggableSubDepartments().subscribe({
      next: (value) => { this.sessionController.loggableSubDepartments = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('sessionController.loggableSubDepartments', error); },
    });
    this.pharmacyFastRetailSaleForCashierControllerApi.getCashPaid().subscribe({
      next: (value) => { this.pharmacyFastRetailSaleForCashierController.cashPaid = value; /* TODO(read): scalar_control_not_proven: pharmacyFastRetailSaleForCashierController.cashPaid */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('pharmacyFastRetailSaleForCashierController.cashPaid', error); },
    });
    this.pharmacyFastRetailSaleForCashierControllerApi.getBalance().subscribe({
      next: (value) => { this.pharmacyFastRetailSaleForCashierController.balance = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('pharmacyFastRetailSaleForCashierController.balance', error); },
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
    this.enumControllerApi.getPaymentMethodsForPharmacyBilling$1().subscribe({
      next: (value) => { this.paymentMethodsForPharmacyBillingOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForPharmacyBilling~1 items', error); },
    });
    this.paymentSchemeControllerApi.getItems().subscribe({
      next: (value) => { this.itemsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('paymentSchemeController.items items', error); },
    });
    this.sessionControllerApi.getLoggableSubDepartments().subscribe({
      next: (value) => { this.loggableSubDepartmentsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('sessionController.loggableSubDepartments items', error); },
    });
    this.enumControllerApi.getPaperTypes$2().subscribe({
      next: (value) => { this.paperTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paperTypes~2 items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('specificStatus', this.allPatientSpecificLabelsOptions(), (item) => item.value);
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

  protected settlePreBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: pharmacyFastRetailSaleForCashierController.settlePreBill
    // business logic not yet extracted for settlePreBill — see eir::uir's module docs
    console.warn("settlePreBill: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addBillItemMultipleBatches(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: pharmacyFastRetailSaleForCashierController.addBillItemMultipleBatches
    // business logic not yet extracted for addBillItemMultipleBatches — see eir::uir's module docs
    console.warn("addBillItemMultipleBatches: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected show_PrintLables(): void {
    (document.getElementById('dlg_PrintLables') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_PrintLables(): void {
    (document.getElementById('dlg_PrintLables') as HTMLDialogElement | null)?.close();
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
