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
import { PatientControllerApi } from '../api/patient-controller.api';
import { PatientControllerClearSearchDetailsRequest, PatientControllerNavigateToAddNewPatientForOpticianRequest, PatientControllerSearchPatientForOpticianRequest } from '../api/models';

@Component({
  selector: 'app-patient-management',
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
        <div class="ui-panel" style="height: 100vh;">
          <div class="ui-panel-titlebar"><span class="ui-panel-title"></span></div>
          <div class="ui-panel-content">
            <div>
              <!-- TODO(ui_text): label_not_extracted -->
              <input id="searchPatientPhoneNumber" type="text" formControlName="searchPatientPhoneNumber" class="mx-2" placeholder="Phone Number" />
              <button type="button" (click)="searchByPatientPhoneNumberForPatientLookup()" [disabled]="submitting()">Quick Search</button>
            </div>
            <div class="row">
              <div class="col-md-2">
                <div class="mb-3">
                  <label class="form-label">Name</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="searchName" type="text" formControlName="searchName" class="form-control" />
                </div>
                <div class="mb-3">
                  <label class="form-label">Phone Number</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="searchPhone" type="text" formControlName="searchPhone" class="form-control" />
                  <!-- TODO(widget-attributes): attributes bound to searchPhone not reproduced: autocomplete, validation_message:validatorMessage -->
                </div>
                <div class="mb-3">
                  <label class="form form-label">NIC / Passport</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="searchNic" type="text" formControlName="searchNic" class="form form-control" />
                  <!-- TODO(widget-attributes): attributes bound to searchNic not reproduced: autocomplete -->
                </div>
                <div class="mb-3">
                  <label class="form form-label">PHN</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="searchPhn" type="text" formControlName="searchPhn" class="form form-control" />
                  <!-- TODO(widget-attributes): attributes bound to searchPhn not reproduced: autocomplete -->
                </div>
                <div class="mb-3">
                  <label class="form form-label">Patient Code</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="searchPatientCode" type="text" formControlName="searchPatientCode" class="form form-control" />
                  <!-- TODO(widget-attributes): attributes bound to searchPatientCode not reproduced: autocomplete -->
                </div>
                <div class="mb-3">
                  <label class="form form-label">Patient ID</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="searchPatientId" type="text" formControlName="searchPatientId" class="form form-control" />
                  <!-- TODO(widget-attributes): attributes bound to searchPatientId not reproduced: autocomplete -->
                </div>
                <div class="mb-3">
                  <label class="form form-label">Bill ID</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="searchBillId" type="text" formControlName="searchBillId" class="form form-control" />
                  <!-- TODO(widget-attributes): attributes bound to searchBillId not reproduced: autocomplete -->
                </div>
                <div class="mb-3">
                  <label class="form form-label">Sample ID</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="searchSampleId" type="text" formControlName="searchSampleId" class="form form-control" />
                  <!-- TODO(widget-attributes): attributes bound to searchSampleId not reproduced: autocomplete -->
                </div>
              </div>
              <div class="col-md-10">
                <div class="mb-3 w-100 d-flex align-items-center justify-content-between">
                  <div>
                    <button type="button" (click)="navigateToAddNewPatientForOptician()" [disabled]="submitting()">New</button>
                    <button type="button" (click)="searchPatientForOptician()" [disabled]="submitting()">Search</button>
                    <button type="button" (click)="clearSearchDetails()" [disabled]="submitting()">Clear</button>
                  </div>
                </div>
      <!-- TODO(widget): p:dataTable bound to patientController.searchedPatients not emitted: endpoint_not_available -->
              </div>
            </div>
          </div>
        </div>
        <div class="container"></div>
      }
    </form>
  `,
})
export class PatientManagementComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    searchPatientPhoneNumber: [''],
    searchName: [''],
    searchPhone: [''],
    searchNic: [''],
    searchPhn: [''],
    searchPatientCode: [''],
    searchPatientId: [''],
    searchBillId: [''],
    searchSampleId: [''],
  });


  protected patientController: { searchPatientPhoneNumber: string | null; searchName: string | null; searchPhone: string | null; searchNic: string | null; searchPhn: string | null; searchPatientCode: string | null; searchPatientId: string | null; searchBillId: string | null; searchSampleId: string | null } = { searchPatientPhoneNumber: null, searchName: null, searchPhone: null, searchNic: null, searchPhn: null, searchPatientCode: null, searchPatientId: null, searchBillId: null, searchSampleId: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    private readonly patientControllerApi: PatientControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-optician-patient-management-xhtml');
    this.patientControllerApi.getSearchPatientPhoneNumber().subscribe({
      next: (value) => { this.patientController.searchPatientPhoneNumber = value; if (value != null) { this.form.patchValue({ searchPatientPhoneNumber: value }); } },
      error: (error: unknown) => { console.error('patientController.searchPatientPhoneNumber', error); },
    });
    this.patientControllerApi.getSearchName().subscribe({
      next: (value) => { this.patientController.searchName = value; if (value != null) { this.form.patchValue({ searchName: value }); } },
      error: (error: unknown) => { console.error('patientController.searchName', error); },
    });
    this.patientControllerApi.getSearchPhone().subscribe({
      next: (value) => { this.patientController.searchPhone = value; if (value != null) { this.form.patchValue({ searchPhone: value }); } },
      error: (error: unknown) => { console.error('patientController.searchPhone', error); },
    });
    this.patientControllerApi.getSearchNic().subscribe({
      next: (value) => { this.patientController.searchNic = value; if (value != null) { this.form.patchValue({ searchNic: value }); } },
      error: (error: unknown) => { console.error('patientController.searchNic', error); },
    });
    this.patientControllerApi.getSearchPhn().subscribe({
      next: (value) => { this.patientController.searchPhn = value; if (value != null) { this.form.patchValue({ searchPhn: value }); } },
      error: (error: unknown) => { console.error('patientController.searchPhn', error); },
    });
    this.patientControllerApi.getSearchPatientCode().subscribe({
      next: (value) => { this.patientController.searchPatientCode = value; if (value != null) { this.form.patchValue({ searchPatientCode: value }); } },
      error: (error: unknown) => { console.error('patientController.searchPatientCode', error); },
    });
    this.patientControllerApi.getSearchPatientId().subscribe({
      next: (value) => { this.patientController.searchPatientId = value; if (value != null) { this.form.patchValue({ searchPatientId: value }); } },
      error: (error: unknown) => { console.error('patientController.searchPatientId', error); },
    });
    this.patientControllerApi.getSearchBillId().subscribe({
      next: (value) => { this.patientController.searchBillId = value; if (value != null) { this.form.patchValue({ searchBillId: value }); } },
      error: (error: unknown) => { console.error('patientController.searchBillId', error); },
    });
    this.patientControllerApi.getSearchSampleId().subscribe({
      next: (value) => { this.patientController.searchSampleId = value; if (value != null) { this.form.patchValue({ searchSampleId: value }); } },
      error: (error: unknown) => { console.error('patientController.searchSampleId', error); },
    });
  }

  protected searchByPatientPhoneNumberForPatientLookup(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/optician/patient_management.xhtml)
    const body: string = this.form.getRawValue().searchPatientPhoneNumber;
    this.patientControllerApi.searchByPatientPhoneNumberForPatientLookup(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('searchByPatientPhoneNumberForPatientLookup', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAddNewPatientForOptician(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { searchBillId: this.form.getRawValue().searchBillId, searchName: this.form.getRawValue().searchName, searchNic: this.form.getRawValue().searchNic, searchPatientCode: this.form.getRawValue().searchPatientCode, searchPatientId: this.form.getRawValue().searchPatientId, searchPhn: this.form.getRawValue().searchPhn, searchPhone: this.form.getRawValue().searchPhone, searchSampleId: this.form.getRawValue().searchSampleId } as unknown as PatientControllerNavigateToAddNewPatientForOpticianRequest;
    this.patientControllerApi.navigateToAddNewPatientForOptician(body).subscribe({
      next: () => {
        void this.router.navigateByUrl('/optician-patient-edit');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAddNewPatientForOptician', error);
        this.submitting.set(false);
      },
    });
  }

  protected searchPatientForOptician(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/optician/patient_management.xhtml)
    const body = { searchBillId: this.form.getRawValue().searchBillId, searchName: this.form.getRawValue().searchName, searchNic: this.form.getRawValue().searchNic, searchPatientCode: this.form.getRawValue().searchPatientCode, searchPatientId: this.form.getRawValue().searchPatientId, searchPhn: this.form.getRawValue().searchPhn, searchPhone: this.form.getRawValue().searchPhone, searchSampleId: this.form.getRawValue().searchSampleId } as unknown as PatientControllerSearchPatientForOpticianRequest;
    this.patientControllerApi.searchPatientForOptician(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('searchPatientForOptician', error);
        this.submitting.set(false);
      },
    });
  }

  protected clearSearchDetails(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { searchBillId: this.form.getRawValue().searchBillId, searchName: this.form.getRawValue().searchName, searchNic: this.form.getRawValue().searchNic, searchPatientCode: this.form.getRawValue().searchPatientCode, searchPatientId: this.form.getRawValue().searchPatientId, searchPhn: this.form.getRawValue().searchPhn, searchPhone: this.form.getRawValue().searchPhone, searchSampleId: this.form.getRawValue().searchSampleId } as unknown as PatientControllerClearSearchDetailsRequest;
    this.patientControllerApi.clearSearchDetails(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('clearSearchDetails', error);
        this.submitting.set(false);
      },
    });
  }
}
