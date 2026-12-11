import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { FacesMessages } from '../messages/faces-messages.service';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { ConversationContext } from '../api/conversation';
import { AdmissionControllerApi } from '../api/admission-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { NursingWorkBenchControllerApi } from '../api/nursing-work-bench-controller.api';
import { PatientControllerApi } from '../api/patient-controller.api';
import { PharmacySaleBhtControllerApi } from '../api/pharmacy-sale-bht-controller.api';
import { PharmacySaleBhtControllerDischargeConversionReportView } from '../api/models';

@Component({
  selector: 'app-pharmacy-discharge-medicine-issue',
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
        <div class="ui-growl ui-widget" id="panelErrorMsg">
          @for (message of facesMessages.list(); track $index) {
            <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
              <div class="ui-growl-item">
                <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span>@if (message.detail) {<span [class]="'ui-growl' + '-detail'">{{ message.detail }}</span>}</div>
              </div>
            </div>
          }
        </div>
        <div id="settlingOverlay" style="display:none;position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.6);z-index:99999;align-items:center;justify-content:center;">
          <div style="background:#fff;border-radius:8px;padding:2rem 3rem;text-align:center;box-shadow:0 4px 16px rgba(0,0,0,0.4);min-width:280px;">
            <i class="fa-solid fa-spinner fa-spin fa-2x text-success mb-3 d-block"></i>
            <h5 class="mb-1">Settling Bill</h5>
            <p class="text-muted mb-0 small">Please wait, do not close this page...</p>
          </div>
        </div>
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <button type="button" (click)="navigateToBackNursingWorkBench()" [disabled]="submitting()">Nursing WorkBench</button>
        <!-- TODO(widget): admcc:admission_search bound to patientEncounter not emitted: widget_not_proven -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <button type="button" (click)="resetAllForDischargeIssue()" [disabled]="submitting()">New Bill</button>
        <button type="button" (click)="navigateToSearchPatients()" [disabled]="submitting()">Patient Lookup</button>
        <button type="button" (click)="navigateToOpdPatientProfile()" [disabled]="submitting()">Patient Profile</button>
        <!-- TODO(widget): f:setPropertyActionListener bound to patient not emitted: widget_not_proven -->
        <button type="button" (click)="navigateToAdmissionProfilePage()" [disabled]="submitting()">Inpatient Dashboard</button>
        <!-- TODO(widget): f:setPropertyActionListener bound to patientEncounter not emitted: widget_not_proven -->
        <button type="button" (click)="navigateToBackNursingWorkBench()" [disabled]="submitting()">Nursing WorkBench</button>
        <!-- TODO(widget): p:command bound to settlePharmacyDischargeIssue not emitted: command_script_not_carried:onclick -->
      <!-- TODO(widget): p:dataTable bound to pharmacySaleBhtController.dischargeConversionReport not emitted: table_attributes_unsupported (size, stripedRows) -->
        <label class="form-label">Medicine</label>
        <!-- TODO(widget): p:autoComplete bound to selectedStockDto not emitted: entity_converter_not_proven:source_shape (accesskey, converter, maxResults, queryDelay) -->
        <label class="form-label text-end">Quantity</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="qty" type="text" formControlName="qty" class="w-100 form-control text-end" />
        <!-- TODO(widget-attributes): attributes bound to qty not reproduced: accesskey, autocomplete, onfocus -->
        <!-- TODO(widget): p:inputText bound to netValue not emitted: converter_number_unsupported (child:f:convertNumber) -->
        <label class="form-label">&#160;&#160;</label>
        <button type="button" (click)="addBillItem()" [disabled]="submitting()">Add</button>
      <!-- TODO(widget): p:dataTable bound to pharmacySaleBhtController.preBill.billItems not emitted: table_attributes_unsupported (column:class, column:rendered, sortBy) -->
        <button type="button" (click)="resetAllForDischargeIssue()" [disabled]="submitting()">New Bill</button>
        <button type="button" (click)="navigateToSearchPatients()" [disabled]="submitting()">Patient Lookup</button>
        <button type="button" (click)="navigateToOpdPatientProfile()" [disabled]="submitting()">Patient Profile</button>
        <!-- TODO(widget): f:setPropertyActionListener bound to patient not emitted: widget_not_proven -->
        <button type="button" (click)="navigateToAdmissionProfilePage()" [disabled]="submitting()">Inpatient Dashboard</button>
        <!-- TODO(widget): f:setPropertyActionListener bound to patientEncounter not emitted: widget_not_proven -->
        <button type="button" (click)="navigateToBackNursingWorkBench()" [disabled]="submitting()">Nursing WorkBench</button>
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
      <!-- TODO(p:commandButton class=ui-button-success mx-2 event=action onclick=if(!confirm(&#39;Are you sure you want to settle this discharge medicine issue?&#39;))&#123;return false;&#125; var o=document.getElementById(&#39;settlingOverlay&#39;); o.style.display=&#39;flex&#39;; o.style.pointerEvents=&#39;all&#39;; oncomplete=document.getElementById(&#39;settlingOverlay&#39;).style.display=&#39;none&#39;; ondblclick=return false; update=&#64;form) bound to pharmacySaleBhtController.settlePharmacyDischargeIssue: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-success mx-2 event=action onclick=if(!confirm(&#39;Are you sure you want to settle this discharge medicine issue?&#39;))&#123;return false;&#125; var o=document.getElementById(&#39;settlingOverlay&#39;); o.style.display=&#39;flex&#39;; o.style.pointerEvents=&#39;all&#39;; oncomplete=document.getElementById(&#39;settlingOverlay&#39;).style.display=&#39;none&#39;; ondblclick=return false; update=&#64;form) bound to pharmacySaleBhtController.settlePharmacyDischargeIssue: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;pharmacySaleBhtController.handleStockSelect&#125; process=acStockWithoutTotalStock update=txtRate txtValue focusQty) bound to pharmacySaleBhtController.selectedStockDto: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;pharmacySaleBhtController.calculateBillItemListner&#125; process=acStock txtQty update=txtRate txtValue) bound to qty: ajax_listener_event_parameter -->
      <!-- TODO(p:ajax event=blur listener=#&#123;pharmacySaleBhtController.calculateBillItemListner&#125; process=acStock txtQty update=txtRate txtValue) bound to qty: ajax_listener_event_parameter -->
      <!-- TODO(p:commandButton accesskey=a class=ui-button-success w-100 event=action process=&#64;this txtQty acStock update=pBis acStock txtQty txtRate txtValue focusItem panelErrorMsg) bound to pharmacySaleBhtController.addBillItem: ajax_attribute_unsupported:accesskey -->
      <!-- TODO(p:ajax event=change listener=#&#123;pharmacySaleBhtController.onEdit(bi)&#125; update=:bill:pBis panelErrorMsg) bound to qty: ajax_listener_unresolved -->
    </form>
  `,
})
export class PharmacyDischargeMedicineIssueComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paperTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    qty: [0],
    pharmacyBillPaperType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected pharmacySaleBhtController: { qty: number | null; dischargeConversionReport: PharmacySaleBhtControllerDischargeConversionReportView[] } = { qty: null, dischargeConversionReport: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly admissionControllerApi: AdmissionControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly nursingWorkBenchControllerApi: NursingWorkBenchControllerApi,
    private readonly patientControllerApi: PatientControllerApi,
    private readonly pharmacySaleBhtControllerApi: PharmacySaleBhtControllerApi,
  ) {}
  // TODO(nav): outcome "pharmacy_discharge_medicine_issue" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/inward/pharmacy_discharge_medicine_issue.xhtml@8419)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/inward/pharmacy_discharge_medicine_issue.xhtml@36573)
  // TODO(nav): outcome "pharmacy_discharge_medicine_issue?faces-redirect=true" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/inward/pharmacy_discharge_medicine_issue.xhtml@37970)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-pharmacy-discharge-medicine-issue-xhtml');
    this.pharmacySaleBhtControllerApi.getQty().subscribe({
      next: (value) => { this.pharmacySaleBhtController.qty = value; /* TODO(read): scalar_control_not_proven: pharmacySaleBhtController.qty */ },
      error: (error: unknown) => { console.error('pharmacySaleBhtController.qty', error); },
    });
    this.pharmacySaleBhtControllerApi.getDischargeConversionReport().subscribe({
      next: (value) => { this.pharmacySaleBhtController.dischargeConversionReport = value;  },
      error: (error: unknown) => { console.error('pharmacySaleBhtController.dischargeConversionReport', error); },
    });
    this.enumControllerApi.getPaperTypes$2().subscribe({
      next: (value) => { this.paperTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paperTypes~2 items', error); },
    });
  }

  protected navigateToBackNursingWorkBench(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.nursingWorkBenchControllerApi.navigateToBackNursingWorkBench().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/webapp-nurse-index');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToBackNursingWorkBench', error);
        this.submitting.set(false);
      },
    });
  }

  protected resetAllForDischargeIssue(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacySaleBhtControllerApi.resetAllForDischargeIssue().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('resetAllForDischargeIssue', error);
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
        this.facesMessages.clear();
        void this.router.navigateByUrl('/opd-patient-search');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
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
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/pharmacy_discharge_medicine_issue.xhtml)
    this.patientControllerApi.navigateToOpdPatientProfile().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToOpdPatientProfile', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAdmissionProfilePage(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/pharmacy_discharge_medicine_issue.xhtml)
    this.admissionControllerApi.navigateToAdmissionProfilePage().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToAdmissionProfilePage', error);
        this.submitting.set(false);
      },
    });
  }

  protected addBillItem(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: pharmacySaleBhtController.addBillItem
    // business logic not yet extracted for addBillItem — see eir::uir's module docs
    console.warn("addBillItem: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
