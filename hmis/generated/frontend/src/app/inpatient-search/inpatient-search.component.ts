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
import { AdmissionControllerApi } from '../api/admission-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { NursingWorkBenchControllerApi } from '../api/nursing-work-bench-controller.api';
import { AdmissionStatus } from '../api/models';

@Component({
  selector: 'app-inpatient-search',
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
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <div class="ui-panel">
          <div class="ui-panel-titlebar">
            <span class="ui-panel-title">
              <div class="d-flex justify-content-between align-items-center">
                <div><i class="fa fa-search"></i>&ngsp;<label class="mx-2">Admissions</label></div>
                <div>
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <button type="button" (click)="navigateToBackNursingWorkBench()" [disabled]="submitting()">Nursing WorkBench</button>
                </div>
              </div>
            </span>
          </div>
          <div class="ui-panel-content">
            <div class="row">
              <div class="col-2">
                <label>From Date</label>
                <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven (inputStyleClass, maxdate, showButtonBar, showTime, timeInput) -->
                <label>To Date</label>
                <!-- TODO(widget): p:datePicker bound to toDate not emitted: widget_type_unproven (inputStyleClass, showButtonBar, showTime, timeInput) -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="searchAdmissions()" [disabled]="submitting()">Search</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="searchAdmissionsByAdmittedDepartmentAnyInstitute()" [disabled]="submitting()">Any Institute</button>
                <button type="button" (click)="searchAdmissionsByAdmittedDepartmentLoggedInstitute()" [disabled]="submitting()">Logged Institute</button>
                <button type="button" (click)="searchAdmissionsByAdmittedDepartmentLoggedDepartment()" [disabled]="submitting()">Logged Department</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="searchAdmissionsByCurrentDepartmentAnyInstitute()" [disabled]="submitting()">Any Institute</button>
                <button type="button" (click)="searchAdmissionsByCurrentDepartmentLoggedInstitute()" [disabled]="submitting()">Logged Institute</button>
                <button type="button" (click)="searchAdmissionsByCurrentDepartmentLoggedDepartment()" [disabled]="submitting()">Logged Department</button>
                <label>BHT No</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="bhtNumberForSearch" type="text" formControlName="bhtNumberForSearch" class="w-100" />
                <label>Patient Name</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="patientNameForSearch" type="text" formControlName="patientNameForSearch" class="w-100" />
                <label>MRN / PHN No</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="patientNumberForSearch" type="text" formControlName="patientNumberForSearch" class="w-100" />
                <label>Patient Phone</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="patientPhoneNumberForSearch" type="text" formControlName="patientPhoneNumberForSearch" class="w-100" />
                <label>Patient NIC / Passport</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="patientIdentityNumberForSearch" type="text" formControlName="patientIdentityNumberForSearch" class="w-100" />
                Patient Area
                <!-- TODO(widget): p:autoComplete bound to patientArea not emitted: widget_attributes_unsupported (maxResults) -->
                <label>Referring Doctor</label>
                <!-- TODO(widget): p:autoComplete bound to referringDoctorForSearch not emitted: entity_converter_not_proven:source_shape -->
                <!-- TODO(ui_text): output_label_text_not_carried -->
                <!-- TODO(ui_text): output_label_text_not_carried -->
                <label>Occupation</label>
                <!-- TODO(widget): p:autoComplete bound to occupationForSearch not emitted: entity_converter_not_proven:source_shape (maxResults) -->
                <label>Insurance Company</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <select id="creditCompanyForSearch" formControlName="creditCompanyForSearch">
                  <option [ngValue]="null">All</option>
                  @for (item of creditCompaniesOptions(); track $index) {
                    <option [ngValue]="item.value">{{ item.label }}</option>
                  }
                </select>
                <!-- TODO(widget-attributes): attributes bound to creditCompanyForSearch not reproduced: appendTo, autoWidth, class, filter -->
                <label>Status</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <select id="admissionStatusForSearch" formControlName="admissionStatusForSearch">
                  <option [ngValue]="null">Any Status</option>
                  @for (item of admissionStatusesOptions(); track $index) {
                    <option [ngValue]="item.value">{{ item.label }}</option>
                  }
                </select>
                <!-- TODO(widget-attributes): attributes bound to admissionStatusForSearch not reproduced: appendTo, class -->
                <label>Admission Type</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <select id="admissionTypeForSearch" formControlName="admissionTypeForSearch">
                  <option [ngValue]="null">All</option>
                  <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
                </select>
                <!-- TODO(widget-attributes): attributes bound to admissionTypeForSearch not reproduced: appendTo, class -->
                <label>Institution</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <select id="institutionForSearch" formControlName="institutionForSearch">
                  <option [ngValue]="null">All</option>
                  @for (item of companiesOptions(); track $index) {
                    <option [ngValue]="item.value">{{ item.label }}</option>
                  }
                </select>
                <!-- TODO(widget-attributes): attributes bound to institutionForSearch not reproduced: appendTo, autoWidth, class, filter -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <label>Site</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <select id="site" formControlName="site">
                  <option [ngValue]="null">All</option>
                  @for (item of sitesOptions(); track $index) {
                    <option [ngValue]="item.value">{{ item.label }}</option>
                  }
                </select>
                <!-- TODO(widget-attributes): attributes bound to site not reproduced: appendTo, autoWidth, class, filter -->
                <label>Department</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <select id="loggedDepartment" formControlName="loggedDepartment">
                  <option [ngValue]="null">All</option>
                  <!-- TODO(options): not emitted: item_attributes_unsupported -->
                </select>
                <!-- TODO(widget-attributes): attributes bound to loggedDepartment not reproduced: appendTo, autoWidth, class, filter -->
              </div>
              <div class="col-10">
                <div class="p-1">
      <!-- TODO(widget): p:dataTable bound to admissionController.items not emitted: table_attributes_unsupported (column:rendered) -->
                </div>
              </div>
            </div>
          </div>
        </div>
      }
      <!-- TODO(p:ajax event= listener=#&#123;admissionController.onInstitutionForSearchChange&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;cmbSite&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;cmbFromLoggedDepartment&#39;,view).clientId&#125;) bound to institutionForSearch: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;cmbSite&#39; -->
      <!-- TODO(p:ajax event= listener=#&#123;admissionController.onSiteForSearchChange&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;cmbFromLoggedDepartment&#39;,view).clientId&#125;) bound to site: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;cmbFromLoggedDepartment&#39; -->
    </form>
  `,
})
export class InpatientSearchComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly creditCompaniesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly admissionStatusesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly sitesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    bhtNumberForSearch: [''],
    patientNameForSearch: [''],
    patientNumberForSearch: [''],
    patientPhoneNumberForSearch: [''],
    patientIdentityNumberForSearch: [''],
    creditCompanyForSearch: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    admissionStatusForSearch: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    admissionTypeForSearch: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    institutionForSearch: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    site: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    loggedDepartment: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected admissionController: { fromDate: string | null; toDate: string | null; bhtNumberForSearch: string | null; patientNameForSearch: string | null; patientNumberForSearch: string | null; patientPhoneNumberForSearch: string | null; patientIdentityNumberForSearch: string | null; occupationForSearch: string | null; admissionStatusForSearch: AdmissionStatus | null } = { fromDate: null, toDate: null, bhtNumberForSearch: null, patientNameForSearch: null, patientNumberForSearch: null, patientPhoneNumberForSearch: null, patientIdentityNumberForSearch: null, occupationForSearch: null, admissionStatusForSearch: null };

  protected enumController: { admissionStatuses: Record<string, string>[] } = { admissionStatuses: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    private readonly admissionControllerApi: AdmissionControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly nursingWorkBenchControllerApi: NursingWorkBenchControllerApi,
  ) {}
  // TODO(nav): outcome "/inward/convert_inward_admission?faces-redirect=true" -> /convert-inward-admission; action method navigateToConvertNonBhtToBht(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/inward/inpatient_search.xhtml)
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method navigateToNursingWorkBenchWithAdmission(path): argument binding unproven, no call emitted (source: src/main/webapp/inward/inpatient_search.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-inpatient-search-xhtml');
    this.admissionControllerApi.getFromDate().subscribe({
      next: (value) => { this.admissionController.fromDate = value; /* TODO(read): scalar_control_not_proven: admissionController.fromDate */ },
      error: (error: unknown) => { console.error('admissionController.fromDate', error); },
    });
    this.admissionControllerApi.getToDate().subscribe({
      next: (value) => { this.admissionController.toDate = value; /* TODO(read): scalar_control_not_proven: admissionController.toDate */ },
      error: (error: unknown) => { console.error('admissionController.toDate', error); },
    });
    this.admissionControllerApi.getBhtNumberForSearch().subscribe({
      next: (value) => { this.admissionController.bhtNumberForSearch = value; if (value != null) { this.form.patchValue({ bhtNumberForSearch: value }); } },
      error: (error: unknown) => { console.error('admissionController.bhtNumberForSearch', error); },
    });
    this.admissionControllerApi.getPatientNameForSearch().subscribe({
      next: (value) => { this.admissionController.patientNameForSearch = value; if (value != null) { this.form.patchValue({ patientNameForSearch: value }); } },
      error: (error: unknown) => { console.error('admissionController.patientNameForSearch', error); },
    });
    this.admissionControllerApi.getPatientNumberForSearch().subscribe({
      next: (value) => { this.admissionController.patientNumberForSearch = value; if (value != null) { this.form.patchValue({ patientNumberForSearch: value }); } },
      error: (error: unknown) => { console.error('admissionController.patientNumberForSearch', error); },
    });
    this.admissionControllerApi.getPatientPhoneNumberForSearch().subscribe({
      next: (value) => { this.admissionController.patientPhoneNumberForSearch = value; if (value != null) { this.form.patchValue({ patientPhoneNumberForSearch: value }); } },
      error: (error: unknown) => { console.error('admissionController.patientPhoneNumberForSearch', error); },
    });
    this.admissionControllerApi.getPatientIdentityNumberForSearch().subscribe({
      next: (value) => { this.admissionController.patientIdentityNumberForSearch = value; if (value != null) { this.form.patchValue({ patientIdentityNumberForSearch: value }); } },
      error: (error: unknown) => { console.error('admissionController.patientIdentityNumberForSearch', error); },
    });
    this.admissionControllerApi.getOccupationForSearch().subscribe({
      next: (value) => { this.admissionController.occupationForSearch = value; /* TODO(read): scalar_control_not_proven: admissionController.occupationForSearch */ },
      error: (error: unknown) => { console.error('admissionController.occupationForSearch', error); },
    });
    this.admissionControllerApi.getAdmissionStatusForSearch().subscribe({
      next: (value) => { this.admissionController.admissionStatusForSearch = value;  },
      error: (error: unknown) => { console.error('admissionController.admissionStatusForSearch', error); },
    });
    this.enumControllerApi.getAdmissionStatuses().subscribe({
      next: (value) => { this.enumController.admissionStatuses = value;  },
      error: (error: unknown) => { console.error('enumController.admissionStatuses', error); },
    });
    this.enumControllerApi.getAdmissionStatuses().subscribe({
      next: (value) => { this.admissionStatusesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.admissionStatuses items', error); },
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
        void this.router.navigateByUrl('/webapp-nurse-index');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToBackNursingWorkBench', error);
        this.submitting.set(false);
      },
    });
  }

  protected searchAdmissions(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: admissionController.searchAdmissions
    // business logic not yet extracted for searchAdmissions — see eir::uir's module docs
    console.warn("searchAdmissions: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected searchAdmissionsByAdmittedDepartmentAnyInstitute(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: admissionController.searchAdmissionsByAdmittedDepartmentAnyInstitute
    // business logic not yet extracted for searchAdmissionsByAdmittedDepartmentAnyInstitute — see eir::uir's module docs
    console.warn("searchAdmissionsByAdmittedDepartmentAnyInstitute: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected searchAdmissionsByAdmittedDepartmentLoggedInstitute(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: admissionController.searchAdmissionsByAdmittedDepartmentLoggedInstitute
    // business logic not yet extracted for searchAdmissionsByAdmittedDepartmentLoggedInstitute — see eir::uir's module docs
    console.warn("searchAdmissionsByAdmittedDepartmentLoggedInstitute: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected searchAdmissionsByAdmittedDepartmentLoggedDepartment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: admissionController.searchAdmissionsByAdmittedDepartmentLoggedDepartment
    // business logic not yet extracted for searchAdmissionsByAdmittedDepartmentLoggedDepartment — see eir::uir's module docs
    console.warn("searchAdmissionsByAdmittedDepartmentLoggedDepartment: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected searchAdmissionsByCurrentDepartmentAnyInstitute(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: admissionController.searchAdmissionsByCurrentDepartmentAnyInstitute
    // business logic not yet extracted for searchAdmissionsByCurrentDepartmentAnyInstitute — see eir::uir's module docs
    console.warn("searchAdmissionsByCurrentDepartmentAnyInstitute: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected searchAdmissionsByCurrentDepartmentLoggedInstitute(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: admissionController.searchAdmissionsByCurrentDepartmentLoggedInstitute
    // business logic not yet extracted for searchAdmissionsByCurrentDepartmentLoggedInstitute — see eir::uir's module docs
    console.warn("searchAdmissionsByCurrentDepartmentLoggedInstitute: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected searchAdmissionsByCurrentDepartmentLoggedDepartment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: admissionController.searchAdmissionsByCurrentDepartmentLoggedDepartment
    // business logic not yet extracted for searchAdmissionsByCurrentDepartmentLoggedDepartment — see eir::uir's module docs
    console.warn("searchAdmissionsByCurrentDepartmentLoggedDepartment: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
