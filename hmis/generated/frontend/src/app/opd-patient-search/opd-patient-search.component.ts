import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { PatientControllerApi } from '../api/patient-controller.api';
import { PatientControllerClearSearchDetailsRequest, PatientControllerNavigateToAddNewPatientForOpdRequest, PatientControllerSearchPatientForOpdRequest, SpecificPatientStatus } from '../api/models';

@Component({
  selector: 'app-opd-patient-search',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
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
              <input id="searchPatientPhoneNumber" type="text" formControlName="searchPatientPhoneNumber" class="mx-2" placeholder="Phone Number or PHN " />
              <button type="button" (click)="searchByPatientPhoneNumberForPatientLookup()" [disabled]="submitting()">Quick Search</button>
            </div>
            <div class="row">
              <div class="col-md-2">
                <div class="mb-3 w-100 d-flex align-items-center justify-content-between">
                  <div>
                    <button type="button" (click)="navigateToAddNewPatientForOpd()" [disabled]="submitting()">New</button>
                    <button type="button" (click)="searchPatientForOpd()" [disabled]="submitting()">Search</button>
                    <button type="button" (click)="clearSearchDetails()" [disabled]="submitting()">Clear</button>
                  </div>
                </div>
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
                  <label class="form form-label">MRN</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="searchMrn" type="text" formControlName="searchMrn" class="form form-control" />
                  <!-- TODO(widget-attributes): attributes bound to searchMrn not reproduced: autocomplete -->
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
                <div class="mb-3">
                  <label class="form form-label">Patient Specific Status</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <select id="specificPatientStatus" formControlName="specificPatientStatus">
                    <!-- TODO(options): not emitted: item_attributes_unsupported -->
                    @for (item of allPatientSpecificLabelsOptions(); track $index) {
                      <option [ngValue]="item.value">{{ item.label }}</option>
                    }
                  </select>
                  <!-- TODO(widget-attributes): attributes bound to specificPatientStatus not reproduced: class -->
                </div>
                <div class="mb-3">
                  <label class="form form-label">Patient Active Status</label>
                  <br>
                  <!-- TODO(widget): p:selectBooleanButton bound to blackListStatus not emitted: widget_attributes_unsupported (offIcon, onIcon) -->
                </div>
              </div>
              <div class="col-md-10">
      <!-- TODO(widget): p:dataTable bound to patientController.searchedPatients not emitted: endpoint_not_available -->
              </div>
            </div>
          </div>
        </div>
        <div class="container"></div>
      }
      <button type="button" routerLink="/patient-deposit-history">patient-deposit-history</button>
    </form>
  `,
})
export class OpdPatientSearchComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly allPatientSpecificLabelsOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    searchPatientPhoneNumber: [''],
    searchName: [''],
    searchPhone: [''],
    searchNic: [''],
    searchPhn: [''],
    searchMrn: [''],
    searchPatientCode: [''],
    searchPatientId: [''],
    searchBillId: [''],
    searchSampleId: [''],
    specificPatientStatus: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected patientController: { searchPatientPhoneNumber: string | null; searchName: string | null; searchPhone: string | null; searchNic: string | null; searchPhn: string | null; searchMrn: string | null; searchPatientCode: string | null; searchPatientId: string | null; searchBillId: string | null; searchSampleId: string | null; specificPatientStatus: SpecificPatientStatus | null; allPatientSpecificLabels: Record<string, string>[]; blackListStatus: boolean | null } = { searchPatientPhoneNumber: null, searchName: null, searchPhone: null, searchNic: null, searchPhn: null, searchMrn: null, searchPatientCode: null, searchPatientId: null, searchBillId: null, searchSampleId: null, specificPatientStatus: null, allPatientSpecificLabels: [], blackListStatus: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    private readonly patientControllerApi: PatientControllerApi,
  ) {}
  // TODO(nav): outcome "/lab/patient_lab_investigation_list?faces-redirect=true" -> /patient-lab-investigation-list; action method navigateToProcessInvestigations(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/opd/patient_search.xhtml)
  // TODO(nav): outcome "/patient_deposit/receive?faces-redirect=true" -> /patient-deposit-receive; action method navigateToReciveDepositWithPatient(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/opd/patient_search.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-opd-patient-search-xhtml');
    this.patientControllerApi.getSearchPatientPhoneNumber().subscribe({
      next: (value) => { this.patientController.searchPatientPhoneNumber = value; if (value != null) { this.form.patchValue({ searchPatientPhoneNumber: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientController.searchPatientPhoneNumber', error); },
    });
    this.patientControllerApi.getSearchName().subscribe({
      next: (value) => { this.patientController.searchName = value; if (value != null) { this.form.patchValue({ searchName: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientController.searchName', error); },
    });
    this.patientControllerApi.getSearchPhone().subscribe({
      next: (value) => { this.patientController.searchPhone = value; if (value != null) { this.form.patchValue({ searchPhone: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientController.searchPhone', error); },
    });
    this.patientControllerApi.getSearchNic().subscribe({
      next: (value) => { this.patientController.searchNic = value; if (value != null) { this.form.patchValue({ searchNic: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientController.searchNic', error); },
    });
    this.patientControllerApi.getSearchPhn().subscribe({
      next: (value) => { this.patientController.searchPhn = value; if (value != null) { this.form.patchValue({ searchPhn: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientController.searchPhn', error); },
    });
    this.patientControllerApi.getSearchMrn().subscribe({
      next: (value) => { this.patientController.searchMrn = value; if (value != null) { this.form.patchValue({ searchMrn: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientController.searchMrn', error); },
    });
    this.patientControllerApi.getSearchPatientCode().subscribe({
      next: (value) => { this.patientController.searchPatientCode = value; if (value != null) { this.form.patchValue({ searchPatientCode: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientController.searchPatientCode', error); },
    });
    this.patientControllerApi.getSearchPatientId().subscribe({
      next: (value) => { this.patientController.searchPatientId = value; if (value != null) { this.form.patchValue({ searchPatientId: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientController.searchPatientId', error); },
    });
    this.patientControllerApi.getSearchBillId().subscribe({
      next: (value) => { this.patientController.searchBillId = value; if (value != null) { this.form.patchValue({ searchBillId: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientController.searchBillId', error); },
    });
    this.patientControllerApi.getSearchSampleId().subscribe({
      next: (value) => { this.patientController.searchSampleId = value; if (value != null) { this.form.patchValue({ searchSampleId: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientController.searchSampleId', error); },
    });
    this.patientControllerApi.getSpecificPatientStatus().subscribe({
      next: (value) => { this.patientController.specificPatientStatus = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientController.specificPatientStatus', error); },
    });
    this.patientControllerApi.getAllPatientSpecificLabels().subscribe({
      next: (value) => { this.patientController.allPatientSpecificLabels = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientController.allPatientSpecificLabels', error); },
    });
    this.patientControllerApi.getBlackListStatus().subscribe({
      next: (value) => { this.patientController.blackListStatus = value; /* TODO(read): scalar_control_not_proven: patientController.blackListStatus */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientController.blackListStatus', error); },
    });
    this.patientControllerApi.getAllPatientSpecificLabels().subscribe({
      next: (value) => { this.allPatientSpecificLabelsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientController.allPatientSpecificLabels items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('specificPatientStatus', this.allPatientSpecificLabelsOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected searchByPatientPhoneNumberForPatientLookup(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/opd/patient_search.xhtml)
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

  protected navigateToAddNewPatientForOpd(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { searchBillId: this.form.getRawValue().searchBillId, searchName: this.form.getRawValue().searchName, searchNic: this.form.getRawValue().searchNic, searchPatientCode: this.form.getRawValue().searchPatientCode, searchPatientId: this.form.getRawValue().searchPatientId, searchPhn: this.form.getRawValue().searchPhn, searchPhone: this.form.getRawValue().searchPhone, searchSampleId: this.form.getRawValue().searchSampleId } as unknown as PatientControllerNavigateToAddNewPatientForOpdRequest;
    this.patientControllerApi.navigateToAddNewPatientForOpd(body).subscribe({
      next: () => {
        void this.router.navigateByUrl('/opd-patient-edit');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAddNewPatientForOpd', error);
        this.submitting.set(false);
      },
    });
  }

  protected searchPatientForOpd(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/opd/patient_search.xhtml)
    const body = { searchBillId: this.form.getRawValue().searchBillId, searchName: this.form.getRawValue().searchName, searchNic: this.form.getRawValue().searchNic, searchPatientCode: this.form.getRawValue().searchPatientCode, searchPatientId: this.form.getRawValue().searchPatientId, searchPhn: this.form.getRawValue().searchPhn, searchPhone: this.form.getRawValue().searchPhone, searchSampleId: this.form.getRawValue().searchSampleId } as unknown as PatientControllerSearchPatientForOpdRequest;
    this.patientControllerApi.searchPatientForOpd(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('searchPatientForOpd', error);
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
