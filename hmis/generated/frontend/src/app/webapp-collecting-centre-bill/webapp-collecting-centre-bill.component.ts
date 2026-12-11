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
import { CollectingCentreBillControllerApi } from '../api/collecting-centre-bill-controller.api';
import { PatientControllerApi } from '../api/patient-controller.api';
import { CollectingCentreBillControllerLastBillItemView } from '../api/models';

@Component({
  selector: 'app-webapp-collecting-centre-bill',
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
      <label class="mt-1">Select Collecting Centre</label>
      <!-- TODO(widget): p:autoComplete bound to collectingCentre not emitted: entity_converter_not_proven:converter_attribute (converter, maxResults) -->
      <button type="button" (click)="selectCollectingCentre()" [disabled]="submitting()">Select</button>
      <button type="button" (click)="navigateToCollectingCenterBillingromMenu()" [disabled]="submitting()">Change Collecting Centre</button>
      <!-- TODO(widget): p:autoComplete bound to itemLight not emitted: entity_converter_not_proven:source_shape (converter, multiple, scrollHeight) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="qty" type="text" formControlName="qty" />
      <!-- TODO(widget-attributes): attributes bound to qty not reproduced: autocomplete -->
      <button type="button" (click)="addToBill()" [disabled]="submitting()">Add</button>
      <!-- TODO(widget): p:dataTable bound to collectingCentreBillController.lstBillEntries not emitted: table_attributes_unsupported (column:rendered) -->
      <!-- TODO(widget): p:dataTable bound to collectingCentreBillController.lstBillComponents not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to collectingCentreBillController.lstBillFees not emitted: endpoint_not_available -->
      <label class="mt-1">Date for appointment</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="sessionDate" type="text" formControlName="sessionDate" />
      <!-- TODO(widget-attributes): attributes bound to sessionDate not reproduced: class, inputStyleClass, pattern -->
      <!-- TODO(widget): p:dataTable bound to collectingCentreBillController.billSessions not emitted: endpoint_not_available -->
      <button type="button" (click)="navigateToCollectingCenterBillingromCollectingCenterBilling()" [disabled]="submitting()">New Bill</button>
      <button type="button" (click)="navigateToSearchPatients()" [disabled]="submitting()">Lookup</button>
      <button type="button" (click)="navigateToOpdPatientProfile()" [disabled]="submitting()">Profile</button>
      <!-- TODO(widget): f:setPropertyActionListener bound to patient not emitted: widget_not_proven -->
      <button type="button" (click)="settleCcBill()" [disabled]="submitting()">Settle</button>
      <label class="mr-4">Reference No</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="referralId" formControlName="referralId">
        <option value="">Select</option>
        @for (item of referralIdsOptions(); track $index) {
          <option [ngValue]="item">{{ item }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to referralId not reproduced: class, filter, filterMatchMode -->
      <label class="my-1">Balance</label>
      <span>{{ displayValues.ccBalance }}</span>
      <label class="my-1">Available Balance</label>
      <span>{{ displayValues.ccAvailableBalance }}</span>
      <label class="my-1">Allowed Credit Limit</label>
      <span>{{ displayValues.ccAllowedCreditLImit }}</span>
      <label class="my-1">Max Credit Limit</label>
      <span>{{ displayValues.ccMaxCreditLimit }}</span>
      <!-- TODO(widget): p:dataTable bound to collectingCentreBillController.bookSummeryRows not emitted: table_attributes_unsupported (column:headerText) -->
      <label>External Doctor</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="externalDoctor" type="text" formControlName="externalDoctor" class="form-control" placeholder="Enter the Name of the External Doctor" />
      <!-- TODO(widget-attributes): attributes bound to externalDoctor not reproduced: autocomplete -->
      <label>Referring Doctor</label>
      <button type="button" (click)="prepareAdd()" [disabled]="submitting()">&#160;(+)</button>
      <dialog id="dlg_dlg">
        <header>Add New Doctor</header>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="name" type="text" formControlName="name" class="w-100" />
        <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="phone" type="text" formControlName="phone" class="w-100" />
        <!-- TODO(widget-attributes): attributes bound to phone not reproduced: autocomplete -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="fax" type="text" formControlName="fax" class="w-100" />
        <!-- TODO(widget-attributes): attributes bound to fax not reproduced: autocomplete -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="mobile" type="text" formControlName="mobile" class="w-100" />
        <!-- TODO(widget-attributes): attributes bound to mobile not reproduced: autocomplete -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="address" type="text" formControlName="address" class="w-100" />
        <!-- TODO(widget-attributes): attributes bound to address not reproduced: autocomplete -->
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="speciality" formControlName="speciality">
          <option [ngValue]="null">Please select a speciality</option>
          <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
        </select>
        <!-- TODO(widget-attributes): attributes bound to speciality not reproduced: class, size -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="registration" type="text" formControlName="registration" class="w-100" />
        <!-- TODO(widget-attributes): attributes bound to registration not reproduced: autocomplete -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="qualification" type="text" formControlName="qualification" class="w-100" />
        <!-- TODO(widget-attributes): attributes bound to qualification not reproduced: autocomplete -->
        <button type="button" (click)="saveSelected()" [disabled]="submitting()">Add New</button>
        <button type="button" (click)="hide_dlg()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(widget): p:autoComplete bound to referredBy not emitted: entity_converter_not_proven:source_shape -->
      <label>Referring Institution</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="referredByInstitution" type="text" formControlName="referredByInstitution" placeholder="Type at least 4 letters to search" />
      <!-- TODO(widget-attributes): attributes bound to referredByInstitution not reproduced: autocomplete_columns_not_carried, class, inputStyleClass -->
      <label>Comments</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="comment" formControlName="comment" class="w-100 mb-1"></textarea>
      <span>{{ displayValues.netTotal }}</span>
      <span>{{ displayValues.totalCCFee }}</span>
      <span>{{ displayValues.totalHosFee }}</span>
      <span>{{ displayValues.totalStaffFee }}</span>
      <!-- TODO(p:ajax event=itemSelect process=&#64;this) bound to collectingCentreBillController.itemLight: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=blur process=&#64;this) bound to collectingCentreBillController.itemLight: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=keyup process=&#64;this) bound to collectingCentreBillController.itemLight: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class= mx-1 ui-button-success event=action process=txtQty :#&#123;p:resolveFirstComponentWithId(&#39;acIx&#39;,view).clientId&#125; btnAddIx update=msg focusIx tblBillItem acIx :#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39;,view).clientId&#125;  pIxAdd) bound to collectingCentreBillController.addToBill: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton event=action process=btnRemove update=:#&#123;p:resolveFirstComponentWithId(&#39;tblBillItem&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39;,view).clientId&#125;) bound to collectingCentreBillController.removeBillItem: ajax_process_target_unresolved:btnRemove -->
      <!-- TODO(f:ajax event=keyup listener=#&#123;collectingCentreBillController.feeChangeListener(bif)&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;tblRequests&#39;,view).clientId&#125;  :#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39;,view).clientId&#125;) bound to bif.feeGrossValue: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=dateSelect process=calS update=tblSs :#&#123;p:resolveFirstComponentWithId(&#39;lblTemS&#39;,view).clientId&#125;) bound to sessionDate: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;lblTemS&#39; -->
      <!-- TODO(p:commandLink event=action oncomplete=PF(&#39;dlg&#39;).show(); process=btnAddNewDoc update=#&#123;p:resolveFirstComponentWithId(&#39;panDoc&#39;,view).clientId&#125;) bound to doctorController.prepareAdd: ajax_process_target_unresolved:btnAddNewDoc -->
      <!-- TODO(p:commandButton class=ui-button-success event=action oncomplete=dlg.hide(); process=btnDocSave panDoc update=panDoc :#&#123;p:resolveFirstComponentWithId(&#39;cmbDoc&#39;,view).clientId&#125;) bound to doctorController.saveSelected: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-success event=action oncomplete=dlg.hide(); process=btnDocSave panDoc update=panDoc :#&#123;p:resolveFirstComponentWithId(&#39;cmbDoc&#39;,view).clientId&#125;) bound to doctorController.saveSelected: ajax_script_not_carried:oncomplete -->
    </form>
  `,
})
export class WebappCollectingCentreBillComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly referralIdsOptions = signal<ReadonlyArray<string>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { ccBalance: number; ccAvailableBalance: number; ccAllowedCreditLImit: number; ccMaxCreditLimit: number; netTotal: number; totalCCFee: number; totalHosFee: number; totalStaffFee: number } = { ccBalance: 0, ccAvailableBalance: 0, ccAllowedCreditLImit: 0, ccMaxCreditLimit: 0, netTotal: 0, totalCCFee: 0, totalHosFee: 0, totalStaffFee: 0 };
  protected readonly form = this.fb.nonNullable.group({
    qty: [0],
    sessionDate: [null as string | null],
    referralId: [''],
    externalDoctor: [''],
    name: [''],
    phone: [''],
    fax: [''],
    mobile: [''],
    address: [''],
    speciality: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    registration: [''],
    qualification: [''],
    referredByInstitution: [''],
    comment: [''],
  });


  protected collectingCentreBillController: { sessionDate: string | null; lastBillItem: CollectingCentreBillControllerLastBillItemView | null; referralId: string | null; referralIds: string[]; ccBalance: number | null; ccAvailableBalance: number | null; ccAllowedCreditLImit: number | null; ccMaxCreditLimit: number | null; externalDoctor: string | null; comment: string | null; netTotal: number | null; totalCCFee: number | null; totalHosFee: number | null; totalStaffFee: number | null } = { sessionDate: null, lastBillItem: null, referralId: null, referralIds: [], ccBalance: null, ccAvailableBalance: null, ccAllowedCreditLImit: null, ccMaxCreditLimit: null, externalDoctor: null, comment: null, netTotal: null, totalCCFee: null, totalHosFee: null, totalStaffFee: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    private readonly collectingCentreBillControllerApi: CollectingCentreBillControllerApi,
    private readonly patientControllerApi: PatientControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-collecting-centre-bill-xhtml');
    this.collectingCentreBillControllerApi.getSessionDate().subscribe({
      next: (value) => { this.collectingCentreBillController.sessionDate = value; if (value != null) { this.form.patchValue({ sessionDate: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('collectingCentreBillController.sessionDate', error); },
    });
    this.collectingCentreBillControllerApi.getLastBillItem().subscribe({
      next: (value) => { this.collectingCentreBillController.lastBillItem = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('collectingCentreBillController.lastBillItem', error); },
    });
    this.collectingCentreBillControllerApi.getReferralId().subscribe({
      next: (value) => { this.collectingCentreBillController.referralId = value; if (value != null) { this.form.patchValue({ referralId: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('collectingCentreBillController.referralId', error); },
    });
    this.collectingCentreBillControllerApi.getReferralIds().subscribe({
      next: (value) => { this.collectingCentreBillController.referralIds = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('collectingCentreBillController.referralIds', error); },
    });
    this.collectingCentreBillControllerApi.getCcBalance().subscribe({
      next: (value) => { this.collectingCentreBillController.ccBalance = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('collectingCentreBillController.ccBalance', error); },
    });
    this.collectingCentreBillControllerApi.getCcAvailableBalance().subscribe({
      next: (value) => { this.collectingCentreBillController.ccAvailableBalance = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('collectingCentreBillController.ccAvailableBalance', error); },
    });
    this.collectingCentreBillControllerApi.getCcAllowedCreditLImit().subscribe({
      next: (value) => { this.collectingCentreBillController.ccAllowedCreditLImit = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('collectingCentreBillController.ccAllowedCreditLImit', error); },
    });
    this.collectingCentreBillControllerApi.getCcMaxCreditLimit().subscribe({
      next: (value) => { this.collectingCentreBillController.ccMaxCreditLimit = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('collectingCentreBillController.ccMaxCreditLimit', error); },
    });
    this.collectingCentreBillControllerApi.getExternalDoctor().subscribe({
      next: (value) => { this.collectingCentreBillController.externalDoctor = value; if (value != null) { this.form.patchValue({ externalDoctor: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('collectingCentreBillController.externalDoctor', error); },
    });
    this.collectingCentreBillControllerApi.getComment().subscribe({
      next: (value) => { this.collectingCentreBillController.comment = value; if (value != null) { this.form.patchValue({ comment: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('collectingCentreBillController.comment', error); },
    });
    this.collectingCentreBillControllerApi.getNetTotal().subscribe({
      next: (value) => { this.collectingCentreBillController.netTotal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('collectingCentreBillController.netTotal', error); },
    });
    this.collectingCentreBillControllerApi.getTotalCCFee().subscribe({
      next: (value) => { this.collectingCentreBillController.totalCCFee = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('collectingCentreBillController.totalCCFee', error); },
    });
    this.collectingCentreBillControllerApi.getTotalHosFee().subscribe({
      next: (value) => { this.collectingCentreBillController.totalHosFee = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('collectingCentreBillController.totalHosFee', error); },
    });
    this.collectingCentreBillControllerApi.getTotalStaffFee().subscribe({
      next: (value) => { this.collectingCentreBillController.totalStaffFee = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('collectingCentreBillController.totalStaffFee', error); },
    });
    this.collectingCentreBillControllerApi.getReferralIds().subscribe({
      next: (value) => { this.referralIdsOptions.set(value as unknown as ReadonlyArray<string>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('collectingCentreBillController.referralIds items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('referralId', this.referralIdsOptions(), (item) => item);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected selectCollectingCentre(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: collectingCentreBillController.selectCollectingCentre
    // business logic not yet extracted for selectCollectingCentre — see eir::uir's module docs
    console.warn("selectCollectingCentre: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToCollectingCenterBillingromMenu(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: collectingCentreBillController.navigateToCollectingCenterBillingromMenu
    // business logic not yet extracted for navigateToCollectingCenterBillingromMenu — see eir::uir's module docs
    console.warn("navigateToCollectingCenterBillingromMenu: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /webapp-collecting-centre-bill; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/collecting_centre/bill.xhtml)
    this.submitting.set(false);
  }

  protected addToBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: collectingCentreBillController.addToBill
    // business logic not yet extracted for addToBill — see eir::uir's module docs
    console.warn("addToBill: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToCollectingCenterBillingromCollectingCenterBilling(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: collectingCentreBillController.navigateToCollectingCenterBillingromCollectingCenterBilling
    // business logic not yet extracted for navigateToCollectingCenterBillingromCollectingCenterBilling — see eir::uir's module docs
    console.warn("navigateToCollectingCenterBillingromCollectingCenterBilling: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /webapp-collecting-centre-bill; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/collecting_centre/bill.xhtml)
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
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/collecting_centre/bill.xhtml)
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

  protected settleCcBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: collectingCentreBillController.settleCcBill
    // business logic not yet extracted for settleCcBill — see eir::uir's module docs
    console.warn("settleCcBill: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/collecting_centre/bill.xhtml)
    this.submitting.set(false);
  }

  protected prepareAdd(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: doctorController.prepareAdd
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

  protected show_dlg(): void {
    (document.getElementById('dlg_dlg') as HTMLDialogElement | null)?.show();
  }

  protected hide_dlg(): void {
    (document.getElementById('dlg_dlg') as HTMLDialogElement | null)?.close();
  }
}
