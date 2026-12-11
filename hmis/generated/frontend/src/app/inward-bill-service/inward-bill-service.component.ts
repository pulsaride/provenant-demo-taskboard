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
import { BhtSummeryControllerApi } from '../api/bht-summery-controller.api';
import { BillBhtControllerApi } from '../api/bill-bht-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { NursingWorkBenchControllerApi } from '../api/nursing-work-bench-controller.api';
import { PatientControllerApi } from '../api/patient-controller.api';
import { Priority } from '../api/models';

@Component({
  selector: 'app-inward-bill-service',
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
      <button type="button" (click)="navigateToBackNursingWorkBench()" [disabled]="submitting()">Nursing WorkBench</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="institution" formControlName="institution" (change)="ajax_institution_valueChange()">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        @for (item of loggableInstitutionsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: label -->
      <!-- TODO(widget): admcc:admission_search bound to patientEncounter not emitted: widget_not_proven -->
      <!-- TODO(widget): output bound to billBhtController.patientEncounter.patient.person.nameWithTitle not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to billBhtController.patientEncounter.bhtNo not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to billBhtController.patientEncounter.patient.phn not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to billBhtController.patientEncounter.currentPatientRoom.roomFacilityCharge.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): call bound to pageAdminController.navigateToPageAdmin not emitted: endpoint_not_available -->
      <button type="button" (click)="resetBillData()" [disabled]="submitting()">New Bill</button>
      <button type="button" (click)="navigateToSearchPatients()" [disabled]="submitting()">Search Patients</button>
      <button type="button" (click)="navigateToOpdPatientProfile()" [disabled]="submitting()">Patient Profile</button>
      <!-- TODO(widget): f:setPropertyActionListener bound to patient not emitted: widget_not_proven -->
      <button type="button" (click)="navigateToInpatientProfile()" [disabled]="submitting()">Inpatient Dashboard</button>
      <!-- TODO(widget): f:setPropertyActionListener bound to patientEncounter not emitted: widget_not_proven -->
      <!-- TODO(widget): f:setPropertyActionListener bound to patientEncounter not emitted: widget_not_proven -->
      <button type="button" (click)="navigateToBackNursingWorkBench()" [disabled]="submitting()">Nursing WorkBench</button>
      <label>Name</label>
      <label class="mx-2">:</label>
      <!-- TODO(widget): output bound to billBhtController.patientEncounter.patient.person.nameWithTitle not emitted: endpoint_not_available -->
      <label>Gender</label>
      <label class="mx-2">:</label>
      <!-- TODO(widget): output bound to billBhtController.patientEncounter.patient.person.sex not emitted: endpoint_not_available -->
      <label>Age</label>
      <label class="mx-2">:</label>
      <!-- TODO(widget): output bound to billBhtController.patientEncounter.patient.person.ageAsString not emitted: endpoint_not_available -->
      <label>Mobile No.</label>
      <label class="mx-2">:</label>
      <!-- TODO(widget): output bound to billBhtController.patientEncounter.patient.person.mobile not emitted: endpoint_not_available -->
      <label>Phone No.</label>
      <label class="mx-2">:</label>
      <!-- TODO(widget): output bound to billBhtController.patientEncounter.patient.person.phone not emitted: endpoint_not_available -->
      <label>NIC</label>
      <label class="mx-2">:</label>
      <label class="mt-2">Referring Doctor</label>
      <!-- TODO(widget): p:autoComplete bound to referredBy not emitted: entity_converter_not_proven:source_shape -->
      <button type="button" (click)="reloadItemLights()" [disabled]="submitting()">Reload</button>
      <button type="button" (click)="settleBill()" [disabled]="submitting()">Settle</button>
      <!-- TODO(widget): ui:repeat bound to billBhtController.inwardItemDepartments not emitted: endpoint_not_available -->
      <label>Investigation or Service</label>
      <!-- TODO(widget): p:selectOneListbox bound to itemLight not emitted: widget_not_proven -->
      <!-- TODO(widget): p:inputText bound to currentBillItemQty not emitted: converter_number_unsupported (child:f:convertNumber) -->
      <label>Details</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="descreption" formControlName="descreption" class="w-100"></textarea>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="currentBillItemPriority" formControlName="currentBillItemPriority">
        @for (item of prioritiesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to currentBillItemPriority not reproduced: child:p:column, class, var -->
      <label>Date</label>
      <!-- TODO(widget): p:datePicker bound to billTime not emitted: widget_type_unproven (showButtonBar, showTime, timeInput) -->
      <button type="button" (click)="addToBill()" [disabled]="submitting()">Add</button>
      <!-- TODO(widget): p:dataTable bound to billBhtController.lstBillEntries not emitted: table_attributes_unsupported (column:class, column:rendered) -->
      <!-- TODO(widget): p:dataTable bound to billBhtController.lstBillComponents not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to billBhtController.lstBillFees not emitted: table_attributes_unsupported (column:class, column:rendered, rowExpandMode, rowExpansion) -->
      <label>Gross Total</label>
      <span>{{ displayValues.total }}</span>
      <label>Discount</label>
      <span>{{ displayValues.discount }}</span>
      <label>Service Charge</label>
      <span>{{ displayValues.marginTotal }}</span>
      <label>Net Total</label>
      <span>{{ displayValues.netTotal }}</span>
      <label>VAT</label>
      <span>{{ displayValues.vat }}</span>
      <label>Net Total + VAT</label>
      <span>{{ displayValues.vatPlusNetTotal }}</span>
      <label class="mt-2">Paper Format</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="inwardServiceBillPaperType" formControlName="inwardServiceBillPaperType">
        <option [ngValue]="null">Select Format</option>
        @for (item of paperTypesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <button type="button" (click)="navigateToPrintLabelsForInvestigations()" [disabled]="submitting()">To Print Labels</button>
      <button type="button" (click)="navigateToSampleManegmentFromInward()" [disabled]="submitting()">To Manage Samples</button>
      <!-- TODO(widget): ui:repeat bound to billBhtController.bills not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to billBhtController.bills not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to billBhtController.bills not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to billBhtController.bills not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to billBhtController.bills not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to billBhtController.bills not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to billBhtController.bills not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to billBhtController.bills not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to billBhtController.bills not emitted: table_attributes_unsupported (column:class, column:rendered, resizeMode) -->
      <dialog id="dlg_inwardServiceBillPrintConfigDialog">
        <header>Inward Service Bill - Print Format Settings</header>
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="printFormatFiveFiveCustom1" type="checkbox" formControlName="printFormatFiveFiveCustom1" />
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="printFormatFiveFivePrinted" type="checkbox" formControlName="printFormatFiveFivePrinted" />
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="printFormatPos" type="checkbox" formControlName="printFormatPos" />
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="printFormatA4" type="checkbox" formControlName="printFormatA4" />
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="printFormatA4Printed" type="checkbox" formControlName="printFormatA4Printed" />
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="printFormatFiveFiveCustom3" type="checkbox" formControlName="printFormatFiveFiveCustom3" />
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="printFormatFiveEightInch" type="checkbox" formControlName="printFormatFiveEightInch" />
        <button type="button" (click)="saveInwardServiceBillPrintConfig()" [disabled]="submitting()">Apply &amp; Close</button>
        <button type="button" (click)="hide_inwardServiceBillPrintConfigDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:closeOnEscape -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <!-- TODO(p:commandButton class=m-1 #&#123;dept eq billBhtController.selectedInwardItemDepartment ? &#39;ui-button-success&#39; : &#39;ui-button-primary&#39;&#125; event=action process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;itm&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;departments&#39;,view).clientId&#125;) bound to billBhtController.departmentChanged: ajax_attribute_el:class -->
      <!-- TODO(p:ajax event= process=itm update=gpQtyLbl gpQtyTxt slmPriority) bound to billBhtController.itemLight: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= process=tblpriority update=tblpriority) bound to bi.billItem.priority: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=keyup listener=#&#123;billBhtController.feeChanged(bif)&#125; process=&#64;this update= :#&#123;p:resolveFirstComponentWithId(&#39;tblRequests&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;details&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39;,view).clientId&#125; matrix feeValue) bound to bif.feeGrossValue: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;inwardServiceBillPrintConfigDialog&#39;).show();) bound to offset:77056: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=open listener=#&#123;billBhtController.loadInwardServiceBillPrintConfig&#125; update=inwardServiceBillPrintConfigForm) bound to offset:96728: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;inwardServiceBillPrintConfigDialog&#39;).hide();                                     return false;) bound to offset:101467: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;inwardServiceBillPrintConfigDialog&#39;).hide();                                     return false;) bound to offset:101467: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class InwardBillServiceComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly loggableInstitutionsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly prioritiesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly paperTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { total: number; discount: number; marginTotal: number; netTotal: number; vat: number; vatPlusNetTotal: number } = { total: 0, discount: 0, marginTotal: 0, netTotal: 0, vat: 0, vatPlusNetTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    descreption: [''],
    currentBillItemPriority: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    inwardServiceBillPaperType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    printFormatFiveFiveCustom1: [false],
    printFormatFiveFivePrinted: [false],
    printFormatPos: [false],
    printFormatA4: [false],
    printFormatA4Printed: [false],
    printFormatFiveFiveCustom3: [false],
    printFormatFiveEightInch: [false],
  });


  protected billBhtController: { currentBillItemQty: number | null; currentBillItemPriority: Priority | null; total: number | null; discount: number | null; marginTotal: number | null; netTotal: number | null; vat: number | null; vatPlusNetTotal: number | null; printFormatFiveFiveCustom1: boolean | null; printFormatFiveFivePrinted: boolean | null; printFormatPos: boolean | null; printFormatA4: boolean | null; printFormatA4Printed: boolean | null; printFormatFiveFiveCustom3: boolean | null; printFormatFiveEightInch: boolean | null } = { currentBillItemQty: null, currentBillItemPriority: null, total: null, discount: null, marginTotal: null, netTotal: null, vat: null, vatPlusNetTotal: null, printFormatFiveFiveCustom1: null, printFormatFiveFivePrinted: null, printFormatPos: null, printFormatA4: null, printFormatA4Printed: null, printFormatFiveFiveCustom3: null, printFormatFiveEightInch: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly bhtSummeryControllerApi: BhtSummeryControllerApi,
    private readonly billBhtControllerApi: BillBhtControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly nursingWorkBenchControllerApi: NursingWorkBenchControllerApi,
    private readonly patientControllerApi: PatientControllerApi,
  ) {}
  // TODO(nav): outcome "/inward/inward_bill_outside_charge?faces-redirect=true" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/inward/inward_bill_service.xhtml@15108)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/inward/inward_bill_service.xhtml@76572)
  // TODO(nav): outcome (none) unresolved: action_method_non_literal_return; action method navigateToManageBillByAtomicBillTypeByBillId(path): argument binding unproven, no call emitted (source: src/main/webapp/inward/inward_bill_service.xhtml)
  // TODO(nav): outcome "/admin/page_configuration_view?faces-redirect=true" -> /page-configuration-view; action method navigateToPageAdmin(literal): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/inward/inward_bill_service.xhtml)
  // TODO(nav): outcome "/inward/inward_lab_dashboard?faces-redirect=true" -> /inward-lab-dashboard; action method navigateToSampleManagementFromOPDBatchBillView(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/inward/inward_bill_service.xhtml)
  // TODO(nav): outcome "/lab/generate_barcode_p?faces-redirect=true" -> /generate-barcode-p; action method navigateToSampleManagementFromOPDBatchBillView(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/inward/inward_bill_service.xhtml)
  // TODO(nav): outcome "/lab/laboratory_management_dashboard?faces-redirect=true" -> /laboratory-management-dashboard; action method navigateToSampleManagementFromOPDBatchBillView(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/inward/inward_bill_service.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-inward-bill-service-xhtml');
    this.billBhtControllerApi.getCurrentBillItemQty().subscribe({
      next: (value) => { this.billBhtController.currentBillItemQty = value; /* TODO(read): scalar_control_not_proven: billBhtController.currentBillItemQty */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('billBhtController.currentBillItemQty', error); },
    });
    this.billBhtControllerApi.getCurrentBillItemPriority().subscribe({
      next: (value) => { this.billBhtController.currentBillItemPriority = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('billBhtController.currentBillItemPriority', error); },
    });
    this.billBhtControllerApi.getTotal().subscribe({
      next: (value) => { this.billBhtController.total = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('billBhtController.total', error); },
    });
    this.billBhtControllerApi.getDiscount().subscribe({
      next: (value) => { this.billBhtController.discount = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('billBhtController.discount', error); },
    });
    this.billBhtControllerApi.getMarginTotal().subscribe({
      next: (value) => { this.billBhtController.marginTotal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('billBhtController.marginTotal', error); },
    });
    this.billBhtControllerApi.getNetTotal().subscribe({
      next: (value) => { this.billBhtController.netTotal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('billBhtController.netTotal', error); },
    });
    this.billBhtControllerApi.getVat().subscribe({
      next: (value) => { this.billBhtController.vat = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('billBhtController.vat', error); },
    });
    this.billBhtControllerApi.getVatPlusNetTotal().subscribe({
      next: (value) => { this.billBhtController.vatPlusNetTotal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('billBhtController.vatPlusNetTotal', error); },
    });
    this.billBhtControllerApi.getPrintFormatFiveFiveCustom1().subscribe({
      next: (value) => { this.billBhtController.printFormatFiveFiveCustom1 = value; /* TODO(read): scalar_control_not_proven: billBhtController.printFormatFiveFiveCustom1 */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('billBhtController.printFormatFiveFiveCustom1', error); },
    });
    this.billBhtControllerApi.getPrintFormatFiveFivePrinted().subscribe({
      next: (value) => { this.billBhtController.printFormatFiveFivePrinted = value; /* TODO(read): scalar_control_not_proven: billBhtController.printFormatFiveFivePrinted */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('billBhtController.printFormatFiveFivePrinted', error); },
    });
    this.billBhtControllerApi.getPrintFormatPos().subscribe({
      next: (value) => { this.billBhtController.printFormatPos = value; /* TODO(read): scalar_control_not_proven: billBhtController.printFormatPos */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('billBhtController.printFormatPos', error); },
    });
    this.billBhtControllerApi.getPrintFormatA4().subscribe({
      next: (value) => { this.billBhtController.printFormatA4 = value; /* TODO(read): scalar_control_not_proven: billBhtController.printFormatA4 */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('billBhtController.printFormatA4', error); },
    });
    this.billBhtControllerApi.getPrintFormatA4Printed().subscribe({
      next: (value) => { this.billBhtController.printFormatA4Printed = value; /* TODO(read): scalar_control_not_proven: billBhtController.printFormatA4Printed */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('billBhtController.printFormatA4Printed', error); },
    });
    this.billBhtControllerApi.getPrintFormatFiveFiveCustom3().subscribe({
      next: (value) => { this.billBhtController.printFormatFiveFiveCustom3 = value; /* TODO(read): scalar_control_not_proven: billBhtController.printFormatFiveFiveCustom3 */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('billBhtController.printFormatFiveFiveCustom3', error); },
    });
    this.billBhtControllerApi.getPrintFormatFiveEightInch().subscribe({
      next: (value) => { this.billBhtController.printFormatFiveEightInch = value; /* TODO(read): scalar_control_not_proven: billBhtController.printFormatFiveEightInch */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('billBhtController.printFormatFiveEightInch', error); },
    });
    this.enumControllerApi.getPriorities$1().subscribe({
      next: (value) => { this.prioritiesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.priorities~1 items', error); },
    });
    this.enumControllerApi.getPaperTypes$1().subscribe({
      next: (value) => { this.paperTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paperTypes~1 items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('currentBillItemPriority', this.prioritiesOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected navigateToBackNursingWorkBench(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.nursingWorkBenchControllerApi.navigateToBackNursingWorkBench().subscribe({
      next: () => {
        void this.router.navigateByUrl('/webapp-nurse-index');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToBackNursingWorkBench', error);
        this.submitting.set(false);
      },
    });
  }

  protected resetBillData(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: billBhtController.resetBillData
    // business logic not yet extracted for resetBillData — see eir::uir's module docs
    console.warn("resetBillData: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToSearchPatients(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.patientControllerApi.navigateToSearchPatients().subscribe({
      next: () => {
        void this.router.navigateByUrl('/opd-patient-search');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToSearchPatients', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToOpdPatientProfile(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_bill_service.xhtml)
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

  protected navigateToInpatientProfile(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_bill_service.xhtml)
    this.bhtSummeryControllerApi.navigateToInpatientProfile().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToInpatientProfile', error);
        this.submitting.set(false);
      },
    });
  }

  protected reloadItemLights(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: billBhtController.reloadItemLights
    // business logic not yet extracted for reloadItemLights — see eir::uir's module docs
    console.warn("reloadItemLights: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected settleBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: billBhtController.settleBill
    // business logic not yet extracted for settleBill — see eir::uir's module docs
    console.warn("settleBill: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addToBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: billBhtController.addToBill
    // business logic not yet extracted for addToBill — see eir::uir's module docs
    console.warn("addToBill: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToPrintLabelsForInvestigations(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: billBhtController.navigateToPrintLabelsForInvestigations
    // business logic not yet extracted for navigateToPrintLabelsForInvestigations — see eir::uir's module docs
    console.warn("navigateToPrintLabelsForInvestigations: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /inward-bill-service-investigation-label-print; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/inward/inward_bill_service.xhtml)
    this.submitting.set(false);
  }

  protected navigateToSampleManegmentFromInward(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: billBhtController.navigateToSampleManegmentFromInward
    // business logic not yet extracted for navigateToSampleManegmentFromInward — see eir::uir's module docs
    console.warn("navigateToSampleManegmentFromInward: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /generate-barcode-p; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/inward/inward_bill_service.xhtml)
    this.submitting.set(false);
  }

  protected saveInwardServiceBillPrintConfig(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: billBhtController.saveInwardServiceBillPrintConfig
    // business logic not yet extracted for saveInwardServiceBillPrintConfig — see eir::uir's module docs
    console.warn("saveInwardServiceBillPrintConfig: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_institution_valueChange(): void {
    if (this.form.controls['institution'].invalid) {
      this.form.controls['institution'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_not_available for bhtSummeryController.onInstitutionChange
  }

  protected show_inwardServiceBillPrintConfigDialog(): void {
    (document.getElementById('dlg_inwardServiceBillPrintConfigDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_inwardServiceBillPrintConfigDialog(): void {
    (document.getElementById('dlg_inwardServiceBillPrintConfigDialog') as HTMLDialogElement | null)?.close();
  }
}
