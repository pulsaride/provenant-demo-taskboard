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
import { AdmissionControllerApi } from '../api/admission-controller.api';
import { BhtSummeryControllerApi } from '../api/bht-summery-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { PatientControllerApi } from '../api/patient-controller.api';
import { PharmacyRequestForBhtControllerApi } from '../api/pharmacy-request-for-bht-controller.api';
import { PharmacyRequestForBhtControllerItemsWithoutStocksView } from '../api/models';

@Component({
  selector: 'app-ward-pharmacy-bht-issue-request-edit',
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
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1520')) {
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <span>{{ displayValues.name }}</span>
        <button type="button" (click)="navigateToInpatientProfile()" [disabled]="submitting()">Inpatient Dashboard</button>
        <button type="button" (click)="navigateToSearchPatients()" [disabled]="submitting()">Lookup</button>
        <button type="button" (click)="navigateToOpdPatientProfile()" [disabled]="submitting()">Profile</button>
        <!-- TODO(widget): f:setPropertyActionListener bound to patient not emitted: widget_not_proven -->
        <button type="button" (click)="resetAll()" [disabled]="submitting()">New Bill</button>
        <button type="button" (click)="settleEditedPharmacyBhtIssueRequest()" [disabled]="submitting()">Settle</button>
        <button type="button" (click)="calculateAllRates()" [disabled]="submitting()">Settle</button>
        <span>{{ displayValues.errorMessage }}</span>
        <label>Medicines/Devices</label>
        <label>Quantity</label>
        <!-- TODO(widget): p:autoComplete bound to item not emitted: widget_attributes_unsupported (accesskey, queryDelay) -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="qty" type="text" formControlName="qty" class="w-100" />
        <!-- TODO(widget-attributes): attributes bound to qty not reproduced: accesskey, autocomplete -->
        <button type="button" (click)="addBillItem()" [disabled]="submitting()">Add</button>
      <!-- TODO(widget): p:dataTable bound to pharmacyRequestForBhtController.preBill.billItems not emitted: table_attributes_unsupported (editable, sortBy) -->
        <label>These </label>
        <label> available Stocks </label>
        <label> that can be used as </label>
        <label> replacement.</label>
      <!-- TODO(widget): p:dataTable bound to pharmacyRequestForBhtController.replaceableStocks not emitted: table_attributes_unsupported (ajax, column:rendered, selection, selectionMode) -->
      <!-- TODO(widget): p:dataTable bound to pharmacyRequestForBhtController.itemsWithoutStocks not emitted: table_attributes_unsupported (ajax, selection, selectionMode) -->
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <button type="button" (click)="navigateToSearchPatients()" [disabled]="submitting()">Lookup</button>
        <button type="button" (click)="navigateToOpdPatientProfile()" [disabled]="submitting()">Patient Profile</button>
        <!-- TODO(widget): f:setPropertyActionListener bound to patient not emitted: widget_not_proven -->
        <button type="button" (click)="navigateToAdmissionProfilePage()" [disabled]="submitting()">Inpatient Dashboard</button>
        <!-- TODO(widget): f:setPropertyActionListener bound to patientEncounter not emitted: widget_not_proven -->
        <button type="button" (click)="resetAll()" [disabled]="submitting()">New Medicine Request for BHT</button>
        <label class="m-2">Paper Type</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="pharmacyBillPaperType" formControlName="pharmacyBillPaperType">
          <option [ngValue]="null">Please Select Paper Type</option>
          @for (item of paperTypesOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget-attributes): attributes bound to pharmacyBillPaperType not reproduced: class -->
      }
      <!-- TODO(p:ajax event=focus process=acStock) bound to pharmacyRequestForBhtController.item: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=query process=acStock update=:#&#123;p:resolveFirstComponentWithId(&#39;tabI&#39;,view).clientId&#125;) bound to pharmacyRequestForBhtController.item: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;pharmacyRequestForBhtController.handleSelect&#125; update=focusQty) bound to pharmacyRequestForBhtController.item: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;pharmacyRequestForBhtController.calculateBillItemListner&#125; process=acStock txtQty) bound to qty: ajax_process_target_unresolved:acStock -->
      <!-- TODO(p:ajax event=blur listener=#&#123;pharmacyRequestForBhtController.calculateBillItemListner&#125; process=acStock txtQty) bound to qty: ajax_process_target_unresolved:acStock -->
      <!-- TODO(p:commandButton accesskey=a class=ui-button-success event=action process=&#64;this acStock txtQty update=:#&#123;p:resolveFirstComponentWithId(&#39;tblBillItem&#39;,view).clientId&#125; acStock focusItem :#&#123;p:resolveFirstComponentWithId(&#39;panelError&#39;,view).clientId&#125; txtQty) bound to pharmacyRequestForBhtController.addBillItem: ajax_attribute_unsupported:accesskey -->
      <!-- TODO(p:ajax event=rowSelect listener=#&#123;pharmacyRequestForBhtController.makeStockAsBillItemStock()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;acStock&#39;,view).clientId&#125;) bound to pharmacyRequestForBhtController.replaceableStocks: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowUnselect listener=#&#123;pharmacyRequestForBhtController.makeStockAsBillItemStock()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;acStock&#39;,view).clientId&#125;) bound to pharmacyRequestForBhtController.replaceableStocks: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowSelect listener=#&#123;pharmacyRequestForBhtController.selectReplaceableStocksNew()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;lstReplaceableBatch&#39;,view).clientId&#125;) bound to pharmacyRequestForBhtController.itemsWithoutStocks: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowUnselect listener=#&#123;pharmacyRequestForBhtController.selectReplaceableStocksNew()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;lstReplaceableBatch&#39;,view).clientId&#125;) bound to pharmacyRequestForBhtController.itemsWithoutStocks: ajax_owner_not_emitted -->
    </form>
  `,
})
export class WardPharmacyBhtIssueRequestEditComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paperTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string; errorMessage: string } = { name: '', errorMessage: '' };
  protected readonly form = this.fb.nonNullable.group({
    qty: [0],
    pharmacyBillPaperType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected pharmacyRequestForBhtController: { errorMessage: string | null; qty: number | null; itemsWithoutStocks: PharmacyRequestForBhtControllerItemsWithoutStocksView[] } = { errorMessage: null, qty: null, itemsWithoutStocks: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly admissionControllerApi: AdmissionControllerApi,
    private readonly bhtSummeryControllerApi: BhtSummeryControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly patientControllerApi: PatientControllerApi,
    private readonly pharmacyRequestForBhtControllerApi: PharmacyRequestForBhtControllerApi,
  ) {}
  // TODO(nav): outcome "pharmacy_bill_issue_bht" unresolved: target_view_not_captured (source: src/main/webapp/ward/ward_pharmacy_bht_issue_request_edit.xhtml@4503)
  // TODO(nav): outcome "pharmacy_bill_issue_request" unresolved: target_view_not_captured (source: src/main/webapp/ward/ward_pharmacy_bht_issue_request_edit.xhtml@27705)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-ward-ward-pharmacy-bht-issue-request-edit-xhtml');
    this.pharmacyRequestForBhtControllerApi.getErrorMessage().subscribe({
      next: (value) => { this.pharmacyRequestForBhtController.errorMessage = value;  },
      error: (error: unknown) => { console.error('pharmacyRequestForBhtController.errorMessage', error); },
    });
    this.pharmacyRequestForBhtControllerApi.getQty().subscribe({
      next: (value) => { this.pharmacyRequestForBhtController.qty = value; /* TODO(read): scalar_control_not_proven: pharmacyRequestForBhtController.qty */ },
      error: (error: unknown) => { console.error('pharmacyRequestForBhtController.qty', error); },
    });
    this.pharmacyRequestForBhtControllerApi.getItemsWithoutStocks().subscribe({
      next: (value) => { this.pharmacyRequestForBhtController.itemsWithoutStocks = value;  },
      error: (error: unknown) => { console.error('pharmacyRequestForBhtController.itemsWithoutStocks', error); },
    });
    this.enumControllerApi.getPaperTypes$2().subscribe({
      next: (value) => { this.paperTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paperTypes~2 items', error); },
    });
  }

  protected navigateToInpatientProfile(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/ward/ward_pharmacy_bht_issue_request_edit.xhtml)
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
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/ward/ward_pharmacy_bht_issue_request_edit.xhtml)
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

  protected resetAll(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: pharmacyRequestForBhtController.resetAll
    // business logic not yet extracted for resetAll — see eir::uir's module docs
    console.warn("resetAll: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected settleEditedPharmacyBhtIssueRequest(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: pharmacyRequestForBhtController.settleEditedPharmacyBhtIssueRequest
    // business logic not yet extracted for settleEditedPharmacyBhtIssueRequest — see eir::uir's module docs
    console.warn("settleEditedPharmacyBhtIssueRequest: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected calculateAllRates(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: pharmacyRequestForBhtController.calculateAllRates
    // business logic not yet extracted for calculateAllRates — see eir::uir's module docs
    console.warn("calculateAllRates: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addBillItem(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: pharmacyRequestForBhtController.addBillItem
    // business logic not yet extracted for addBillItem — see eir::uir's module docs
    console.warn("addBillItem: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToAdmissionProfilePage(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/ward/ward_pharmacy_bht_issue_request_edit.xhtml)
    this.admissionControllerApi.navigateToAdmissionProfilePage().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAdmissionProfilePage', error);
        this.submitting.set(false);
      },
    });
  }

  protected ajax_qty_blur_2(): void {
    if (this.form.controls['qty'].invalid) {
      this.form.controls['qty'].markAsTouched();
      return;
    }
  }
}
