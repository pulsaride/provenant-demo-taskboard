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
import { PatientControllerClearSearchDetailsRequest, PatientControllerSearchPersonsRequest, PatientControllerSearchedPersonsView, PatientControllerToAddNewPatientRequest } from '../api/models';

@Component({
  selector: 'app-person-search',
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
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Patient Search</span></div>
          <div class="ui-panel-content">
            <div class="row">
              <div class="col-md-3">
                <div class="mb-3">
                  <label class="form-label">Name</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="searchName" type="text" formControlName="searchName" class="form-control" />
                </div>
                <div class="mb-3">
                  <label class="form-label">Phone Number</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="searchPhone" type="text" formControlName="searchPhone" class="form-control" />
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
              <div class="col-md-9">
                <div class="mb-3">
                  <button type="button" class="btn btn-warning" (click)="toAddNewPatient()" [disabled]="submitting()">New</button>
                  <button type="button" class="btn btn-primary ms-2" (click)="searchPersons()" [disabled]="submitting()">Search</button>
                  <button type="button" class="btn btn-danger ms-2" (click)="clearSearchDetails()" [disabled]="submitting()">Clear</button>
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    @for (p of pageOf(patientController.searchedPersons, tablePage1(), tableSize1()); track $index) {
                      <tr>
                        <td>
      <!-- TODO(widget): element bound to patientController.searchedPersons not emitted: not_modelled_in_repeat -->
                            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                            <br>
      <!-- TODO(widget): element bound to patientController.searchedPersons not emitted: not_modelled_in_repeat -->
                            <br>
      <!-- TODO(widget): element bound to patientController.searchedPersons not emitted: not_modelled_in_repeat -->
                            <br>
      <!-- TODO(widget): element bound to patientController.searchedPersons not emitted: not_modelled_in_repeat -->
                            <br>
                            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                            <br>
      <!-- TODO(widget): element bound to patientController.searchedPersons not emitted: not_modelled_in_repeat -->
                            <br>
                        </td>
                        <td>
                            <div class="row g-2">
                              <div class="col-auto m-2 ">
      <!-- TODO(widget): p:command bound to toEmrPatientProfile not emitted: row_command_not_carried:property_action_listener -->
                                <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener -->
      <!-- TODO(widget): p:command bound to navigateToNewOpdVisitFromSearch not emitted: row_command_not_carried:property_action_listener -->
                                <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener -->
      <!-- TODO(widget): p:command bound to navigateToNewDataEntryForm not emitted: row_command_not_carried:property_action_listener -->
                                <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener -->
      <!-- TODO(widget): p:command bound to toEmrPatientProfile not emitted: row_command_not_carried:property_action_listener -->
                                <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener -->
                              </div>
                            </div>
                        </td>
                      </tr>
                    }
                  </tbody>
                </table>
                <nav class="paginator">
                  <span class="report">({{ tablePage1() + 1 }} of {{ pageCount(patientController.searchedPersons, tableSize1()) }})</span>
                  <button type="button" aria-label="first" (click)="goToPage(tablePage1, 0, pageCount(patientController.searchedPersons, tableSize1()))"></button>
                  <button type="button" aria-label="previous" (click)="goToPage(tablePage1, tablePage1() - 1, pageCount(patientController.searchedPersons, tableSize1()))"></button>
                  @for (n of pageNumbers(patientController.searchedPersons, tableSize1()); track n) {
                    <span class="ui-paginator-page" role="button" tabindex="0" (click)="tablePage1.set(n - 1)" (keydown.enter)="tablePage1.set(n - 1)">{{ n }}</span>
                  }
                  <button type="button" aria-label="next" (click)="goToPage(tablePage1, tablePage1() + 1, pageCount(patientController.searchedPersons, tableSize1()))"></button>
                  <button type="button" aria-label="last" (click)="goToPage(tablePage1, pageCount(patientController.searchedPersons, tableSize1()) - 1, pageCount(patientController.searchedPersons, tableSize1()))"></button>
                  <select (change)="tableSize1.set(+$any($event.target).value); tablePage1.set(0)">
                    <option value="5">5</option>
                    <option value="10">10</option>
                    <option value="20">20</option>
                  </select>
                </nav>
              </div>
            </div>
            <div class="container"></div>
          </div>
        </div>
      }
    </form>
  `,
})
export class PersonSearchComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    searchName: [''],
    searchPhone: [''],
    searchNic: [''],
    searchPhn: [''],
    searchPatientCode: [''],
    searchPatientId: [''],
    searchBillId: [''],
    searchSampleId: [''],
  });


  protected patientController: { searchName: string | null; searchPhone: string | null; searchNic: string | null; searchPhn: string | null; searchPatientCode: string | null; searchPatientId: string | null; searchBillId: string | null; searchSampleId: string | null; searchedPersons: PatientControllerSearchedPersonsView[] } = { searchName: null, searchPhone: null, searchNic: null, searchPhn: null, searchPatientCode: null, searchPatientId: null, searchBillId: null, searchSampleId: null, searchedPersons: [] };

  protected readonly tablePage1 = signal(0);
  protected readonly tableSize1 = signal(10);

  protected pageOf<T>(rows: readonly T[] | null | undefined, page: number, size: number): T[] {
    const all = rows ?? [];
    return size > 0 ? all.slice(page * size, page * size + size) : [...all];
  }

  protected pageCount(rows: readonly unknown[] | null | undefined, size: number): number {
    return size > 0 ? Math.max(1, Math.ceil((rows ?? []).length / size)) : 1;
  }

  protected pageNumbers(rows: readonly unknown[] | null | undefined, size: number): number[] {
    return Array.from({ length: this.pageCount(rows, size) }, (_, i) => i + 1);
  }

  protected goToPage(target: { set(value: number): void }, page: number, count: number): void {
    target.set(Math.min(Math.max(page, 0), count - 1));
  }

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
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-emr-person-search-xhtml');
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
    this.patientControllerApi.getSearchedPersons().subscribe({
      next: (value) => { this.patientController.searchedPersons = value;  },
      error: (error: unknown) => { console.error('patientController.searchedPersons', error); },
    });
  }

  protected toAddNewPatient(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { searchBillId: this.form.getRawValue().searchBillId, searchName: this.form.getRawValue().searchName, searchNic: this.form.getRawValue().searchNic, searchPatientCode: this.form.getRawValue().searchPatientCode, searchPatientId: this.form.getRawValue().searchPatientId, searchPhn: this.form.getRawValue().searchPhn, searchPhone: this.form.getRawValue().searchPhone, searchSampleId: this.form.getRawValue().searchSampleId } as unknown as PatientControllerToAddNewPatientRequest;
    this.patientControllerApi.toAddNewPatient(body).subscribe({
      next: () => {
        void this.router.navigateByUrl('/webapp-emr-patient');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('toAddNewPatient', error);
        this.submitting.set(false);
      },
    });
  }

  protected searchPersons(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { searchBillId: this.form.getRawValue().searchBillId, searchName: this.form.getRawValue().searchName, searchNic: this.form.getRawValue().searchNic, searchPatientCode: this.form.getRawValue().searchPatientCode, searchPatientId: this.form.getRawValue().searchPatientId, searchPhn: this.form.getRawValue().searchPhn, searchPhone: this.form.getRawValue().searchPhone, searchSampleId: this.form.getRawValue().searchSampleId } as unknown as PatientControllerSearchPersonsRequest;
    this.patientControllerApi.searchPersons(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('searchPersons', error);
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
