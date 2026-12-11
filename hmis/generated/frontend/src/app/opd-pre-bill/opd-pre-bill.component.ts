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
import { DepartmentControllerApi } from '../api/department-controller.api';
import { NavigationControllerApi } from '../api/navigation-controller.api';
import { OpdPreBillControllerApi } from '../api/opd-pre-bill-controller.api';
import { PatientControllerApi } from '../api/patient-controller.api';

@Component({
  selector: 'app-opd-pre-bill',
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
      <!-- TODO(ui_text): content_outside_define -->
      <dialog id="dlg_dlgSessions">
        <header>Session</header>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="sessionDate" type="text" formControlName="sessionDate" />
        <!-- TODO(widget-attributes): attributes bound to sessionDate not reproduced: class, inputStyleClass, pattern -->
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="department" formControlName="department">
          <option [ngValue]="null">Select Department</option>
          @for (item of labsOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
      <!-- TODO(widget): p:dataTable bound to opdPreBillController.billSessions not emitted: endpoint_not_available -->
        <button type="button" (click)="hide_dlgSessions()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <!-- TODO(widget): ui:repeat bound to opdPreBillController.opdItemDepartments not emitted: repeat_source_unproven -->
      <!-- TODO(widget): p:selectOneListbox bound to itemLight not emitted: widget_not_proven -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="qty" type="text" formControlName="qty" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to qty not reproduced: autocomplete -->
      <button type="button" (click)="addToBill()" [disabled]="submitting()">Add</button>
      <label class="form-label">Filter by Department</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="department" formControlName="department">
        <option [ngValue]="null">Filter by Department</option>
        @for (item of labsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: class -->
      <label class="form-label">Schedule</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="sessionDate" type="text" formControlName="sessionDate" />
      <!-- TODO(widget-attributes): attributes bound to sessionDate not reproduced: class, inputStyleClass, navigator, pattern -->
      <label class="form-label">&#160;</label>
      <!-- TODO(widget): p:dataTable bound to opdPreBillController.lstBillEntries not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to opdPreBillController.lstBillComponents not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to opdPreBillController.lstBillFees not emitted: endpoint_not_available -->
      <button type="button" (click)="settleBill()" [disabled]="submitting()">Settle</button>
      <button type="button" (click)="navigateToBillingForCashierFromMenu()" [disabled]="submitting()">New Bill</button>
      <button type="button" (click)="prepareNewBill()" [disabled]="submitting()">New Bill</button>
      <button type="button" (click)="navigateToSearchPatients()" [disabled]="submitting()">Lookup</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="comment" type="text" formControlName="comment" class="w-100" placeholder="Comments" />
      <button type="button" (click)="markAsForeigner()" [disabled]="submitting()">Mark Foreigner</button>
      <button type="button" (click)="markAsLocal()" [disabled]="submitting()">Mark Local</button>
      <!-- TODO(widget): p:selectOneListbox bound to selectedCurrentlyWorkingStaff not emitted: widget_not_proven -->
      <label>Institution</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="referredByInstitution" type="text" formControlName="referredByInstitution" placeholder="Type at least 4 letters to search" />
      <!-- TODO(widget-attributes): attributes bound to referredByInstitution not reproduced: autocomplete_columns_not_carried, class, inputStyleClass -->
      <button type="button" (click)="prepareAdd()" [disabled]="submitting()">&#160;(+)</button>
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
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(widget): p:autoComplete bound to referredBy not emitted: entity_converter_not_proven:source_shape -->
      <label>Centre</label>
      <button type="button" (click)="navigateToCollectingCenter()" [disabled]="submitting()">&#160;(+)</button>
      <button type="button" (click)="prepareAdd()" [disabled]="submitting()">&#160;(+)</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="collectingCentre" type="text" formControlName="collectingCentre" placeholder="Type at least 4 letters to search" />
      <!-- TODO(widget-attributes): attributes bound to collectingCentre not reproduced: autocomplete_columns_not_carried, class, inputStyleClass -->
      <label>Company</label>
      <button type="button" (click)="navigateToCreditCompany()" [disabled]="submitting()">&#160;(+)</button>
      <button type="button" (click)="prepareAdd()" [disabled]="submitting()">&#160;(+)</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="creditCompany" type="text" formControlName="creditCompany" placeholder="Type at least 4 letters to search" />
      <!-- TODO(widget-attributes): attributes bound to creditCompany not reproduced: class, inputStyleClass -->
      <label>Staff</label>
      <!-- TODO(widget): p:autoComplete bound to toStaff not emitted: entity_converter_not_proven:source_shape -->
      <label>Total</label>
      <span>{{ displayValues.total }}</span>
      <label>Discount</label>
      <span>{{ displayValues.discount }}</span>
      <label>Net Total</label>
      <span>{{ displayValues.netTotal }}</span>
      <button type="button" (click)="prepareNewBill()" [disabled]="submitting()">New Bill</button>
      <!-- TODO(f:ajax event=dateSelect listener=#&#123;opdPreBillController.fillBillSessions&#125; process=calS update=tblSs :#&#123;p:resolveFirstComponentWithId(&#39;lblTemS&#39;,view).clientId&#125;) bound to sessionDate: ajax_listener_event_parameter -->
      <!-- TODO(p:ajax event=change process=&#64;this update=acIx) bound to department: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton class=m-1 #&#123;dept eq opdPreBillController.selectedOpdItemDepartment ? &#39;ui-button-success&#39; : &#39;ui-button-primary&#39;&#125; event=action process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;acIx&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;departments&#39;,view).clientId&#125;) bound to opdPreBillController.departmentChanged: ajax_attribute_el:class -->
      <!-- TODO(p:ajax event= listener=#&#123;opdPreBillController.fillBillSessions&#125; process=acIx update=tblSs txtQty) bound to opdPreBillController.itemLight: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=w-100 mx-1 my-1 ui-button-success event=action onerror=Please Select Item process=acIx btnAddIx txtQty panelBillItems update=focusIx tblBillItem :#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39;,view).clientId&#125;  pIxAdd) bound to opdPreBillController.addToBill: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=w-100 mx-1 my-1 ui-button-success event=action onerror=Please Select Item process=acIx btnAddIx txtQty panelBillItems update=focusIx tblBillItem :#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39;,view).clientId&#125;  pIxAdd) bound to opdPreBillController.addToBill: ajax_script_not_carried:onerror -->
      <!-- TODO(p:ajax event=change process=&#64;this update=acIx) bound to department: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton class=w-100 mx-1 ui-button-secondary event=action onclick=PF(&#39;dlgSessions&#39;).show(); process=&#64;this) bound to offset:13175: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action process=btnRemove update=:#&#123;p:resolveFirstComponentWithId(&#39;tblBillItem&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39;,view).clientId&#125;) bound to opdPreBillController.removeBillItem: ajax_process_target_unresolved:btnRemove -->
      <!-- TODO(f:ajax event=keyup listener=#&#123;opdPreBillController.feeChangeListener(bif)&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;tblRequests&#39;,view).clientId&#125;  :#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39;,view).clientId&#125;) bound to bif.feeGrossValue: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=mx-1 event=action process=&#64;this update=gpLocalForeign :#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;creditCompany&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;creditStaff&#39;,view).clientId&#125;  tblBillItem paymentDetails) bound to opdPreBillController.markAsForeigner: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=mx-1 event=action process=&#64;this update=gpLocalForeign :#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;creditCompany&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;creditStaff&#39;,view).clientId&#125;  tblBillItem paymentDetails) bound to opdPreBillController.markAsLocal: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event= process=&#64;this) bound to opdPreBillController.selectedCurrentlyWorkingStaff: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=itemSelect process=creditCom) bound to referredByInstitution: ajax_event_unsupported:itemSelect -->
      <!-- TODO(p:commandLink event=action oncomplete=PF(&#39;dlg&#39;).show(); process=btnAddNewDoc update=#&#123;p:resolveFirstComponentWithId(&#39;panDoc&#39;,view).clientId&#125;) bound to doctorController.prepareAdd: ajax_process_target_unresolved:btnAddNewDoc -->
      <!-- TODO(p:commandButton event=action oncomplete=dlg.hide(); process=btnDocSave panDoc update=panDoc :#&#123;p:resolveFirstComponentWithId(&#39;cmbDoc&#39;,view).clientId&#125;) bound to doctorController.saveSelected: ajax_process_target_unresolved:btnDocSave -->
      <!-- TODO(p:commandButton event=action oncomplete=dlg.hide(); process=btnDocSave panDoc update=panDoc :#&#123;p:resolveFirstComponentWithId(&#39;cmbDoc&#39;,view).clientId&#125;) bound to doctorController.saveSelected: ajax_script_not_carried:oncomplete -->
      <!-- TODO(f:ajax event=itemSelect process=creditCom) bound to collectingCentre: ajax_event_unsupported:itemSelect -->
      <!-- TODO(f:ajax event=itemSelect listener=#&#123;opdBillController.calTotals()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39;,view).clientId&#125;  :#&#123;p:resolveFirstComponentWithId(&#39;tblRequests&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;tblBillItem&#39;,view).clientId&#125;) bound to creditCompany: ajax_event_unsupported:itemSelect -->
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;opdBillController.calTotals()&#125; process=&#64;this update=creditCompany :#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39;,view).clientId&#125;  :#&#123;p:resolveFirstComponentWithId(&#39;tblRequests&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;tblBillItem&#39;,view).clientId&#125;) bound to opdBillController.toStaff: ajax_owner_not_emitted -->
    </form>
  `,
})
export class OpdPreBillComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly labsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { total: number; discount: number; netTotal: number } = { total: 0, discount: 0, netTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    sessionDate: [null as string | null],
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    qty: [0],
    comment: [''],
    referredByInstitution: [''],
    name: [''],
    phone: [''],
    fax: [''],
    mobile: [''],
    address: [''],
    code: [''],
    speciality: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    registration: [''],
    qualification: [''],
    collectingCentre: [''],
    creditCompany: [''],
  });


  protected departmentController: { labs: Record<string, string>[] } = { labs: [] };

  protected opdPreBillController: { sessionDate: string | null; comment: string | null; total: number | null; discount: number | null; netTotal: number | null } = { sessionDate: null, comment: null, total: null, discount: null, netTotal: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly navigationControllerApi: NavigationControllerApi,
    private readonly opdPreBillControllerApi: OpdPreBillControllerApi,
    private readonly patientControllerApi: PatientControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/opd/opd_pre_bill.xhtml@47837)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-opd-opd-pre-bill-xhtml');
    this.opdPreBillControllerApi.getSessionDate().subscribe({
      next: (value) => { this.opdPreBillController.sessionDate = value; if (value != null) { this.form.patchValue({ sessionDate: value }); } },
      error: (error: unknown) => { console.error('opdPreBillController.sessionDate', error); },
    });
    this.departmentControllerApi.getLabs().subscribe({
      next: (value) => { this.departmentController.labs = value;  },
      error: (error: unknown) => { console.error('departmentController.labs', error); },
    });
    this.opdPreBillControllerApi.getComment().subscribe({
      next: (value) => { this.opdPreBillController.comment = value; if (value != null) { this.form.patchValue({ comment: value }); } },
      error: (error: unknown) => { console.error('opdPreBillController.comment', error); },
    });
    this.opdPreBillControllerApi.getTotal().subscribe({
      next: (value) => { this.opdPreBillController.total = value;  },
      error: (error: unknown) => { console.error('opdPreBillController.total', error); },
    });
    this.opdPreBillControllerApi.getDiscount().subscribe({
      next: (value) => { this.opdPreBillController.discount = value;  },
      error: (error: unknown) => { console.error('opdPreBillController.discount', error); },
    });
    this.opdPreBillControllerApi.getNetTotal().subscribe({
      next: (value) => { this.opdPreBillController.netTotal = value;  },
      error: (error: unknown) => { console.error('opdPreBillController.netTotal', error); },
    });
    this.departmentControllerApi.getLabs().subscribe({
      next: (value) => { this.labsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('departmentController.labs items', error); },
    });
  }

  protected addToBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: opdPreBillController.addToBill
    // business logic not yet extracted for addToBill — see eir::uir's module docs
    console.warn("addToBill: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected settleBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: opdPreBillController.settleBill
    // business logic not yet extracted for settleBill — see eir::uir's module docs
    console.warn("settleBill: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/opd/opd_pre_bill.xhtml)
    // TODO(nav): outcome "/opd/opd_pre_bill?faces-redirect=true" -> /opd-pre-bill; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/opd/opd_pre_bill.xhtml)
    this.submitting.set(false);
  }

  protected navigateToBillingForCashierFromMenu(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.opdPreBillControllerApi.navigateToBillingForCashierFromMenu().subscribe({
      next: () => {
        void this.router.navigateByUrl('/opd-pre-bill');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToBillingForCashierFromMenu', error);
        this.submitting.set(false);
      },
    });
  }

  protected prepareNewBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.opdPreBillControllerApi.prepareNewBill().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('prepareNewBill', error);
        this.submitting.set(false);
      },
    });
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

  protected markAsForeigner(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: opdPreBillController.markAsForeigner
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
    // TODO(call): form_body_not_proven:iteration_variable_written: opdPreBillController.markAsLocal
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

  protected show_dlgSessions(): void {
    (document.getElementById('dlg_dlgSessions') as HTMLDialogElement | null)?.show();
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
