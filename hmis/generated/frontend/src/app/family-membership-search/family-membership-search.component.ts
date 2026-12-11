import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { PatientControllerApi } from '../api/patient-controller.api';
import { PatientControllerSearchFamilyByAddressRequest, PatientControllerSearchFamilyByChhNameRequest, PatientControllerSearchFamilyByNICRequest, PatientControllerSearchFamilyRequest } from '../api/models';

@Component({
  selector: 'app-family-membership-search',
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
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <label class="d-block mb-3">Choose a search method below:</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="searchMembershipCardNo" type="text" formControlName="searchMembershipCardNo" class="w-100" placeholder="Enter card number or phone number" />
        <!-- TODO(widget-attributes): attributes bound to searchMembershipCardNo not reproduced: autocomplete -->
        <button type="button" (click)="searchFamily()" [disabled]="submitting()">Search</button>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="searchText" type="text" formControlName="searchText" class="w-100" placeholder="Enter chief householder name" />
        <!-- TODO(widget-attributes): attributes bound to searchText not reproduced: autocomplete -->
        <button type="button" (click)="searchFamilyByChhName()" [disabled]="submitting()">Search</button>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="searchNic" type="text" formControlName="searchNic" class="w-100" placeholder="Enter NIC number" />
        <!-- TODO(widget-attributes): attributes bound to searchNic not reproduced: autocomplete -->
        <button type="button" (click)="searchFamilyByNIC()" [disabled]="submitting()">Search</button>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="searchPatientAddress" type="text" formControlName="searchPatientAddress" class="w-100" placeholder="Enter address" />
        <!-- TODO(widget-attributes): attributes bound to searchPatientAddress not reproduced: autocomplete -->
        <button type="button" (click)="searchFamilyByAddress()" [disabled]="submitting()">Search</button>
      <!-- TODO(widget): p:dataTable bound to patientController.families not emitted: endpoint_not_available -->
      }
    </form>
  `,
})
export class FamilyMembershipSearchComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    searchMembershipCardNo: [''],
    searchText: [''],
    searchNic: [''],
    searchPatientAddress: [''],
  });


  protected patientController: { searchMembershipCardNo: string | null; searchText: string | null; searchNic: string | null; searchPatientAddress: string | null } = { searchMembershipCardNo: null, searchText: null, searchNic: null, searchPatientAddress: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly patientControllerApi: PatientControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-membership-family-membership-search-xhtml');
    this.patientControllerApi.getSearchMembershipCardNo().subscribe({
      next: (value) => { this.patientController.searchMembershipCardNo = value; if (value != null) { this.form.patchValue({ searchMembershipCardNo: value }); } },
      error: (error: unknown) => { console.error('patientController.searchMembershipCardNo', error); },
    });
    this.patientControllerApi.getSearchText().subscribe({
      next: (value) => { this.patientController.searchText = value; if (value != null) { this.form.patchValue({ searchText: value }); } },
      error: (error: unknown) => { console.error('patientController.searchText', error); },
    });
    this.patientControllerApi.getSearchNic().subscribe({
      next: (value) => { this.patientController.searchNic = value; if (value != null) { this.form.patchValue({ searchNic: value }); } },
      error: (error: unknown) => { console.error('patientController.searchNic', error); },
    });
    this.patientControllerApi.getSearchPatientAddress().subscribe({
      next: (value) => { this.patientController.searchPatientAddress = value; if (value != null) { this.form.patchValue({ searchPatientAddress: value }); } },
      error: (error: unknown) => { console.error('patientController.searchPatientAddress', error); },
    });
  }

  protected searchFamily(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/membership/family_membership_search.xhtml)
    const body = { searchMembershipCardNo: this.form.getRawValue().searchMembershipCardNo, searchNic: this.form.getRawValue().searchNic, searchPatientAddress: this.form.getRawValue().searchPatientAddress, searchText: this.form.getRawValue().searchText } as unknown as PatientControllerSearchFamilyRequest;
    this.patientControllerApi.searchFamily(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('searchFamily', error);
        this.submitting.set(false);
      },
    });
  }

  protected searchFamilyByChhName(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/membership/family_membership_search.xhtml)
    const body = { searchMembershipCardNo: this.form.getRawValue().searchMembershipCardNo, searchNic: this.form.getRawValue().searchNic, searchPatientAddress: this.form.getRawValue().searchPatientAddress, searchText: this.form.getRawValue().searchText } as unknown as PatientControllerSearchFamilyByChhNameRequest;
    this.patientControllerApi.searchFamilyByChhName(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('searchFamilyByChhName', error);
        this.submitting.set(false);
      },
    });
  }

  protected searchFamilyByNIC(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/membership/family_membership_search.xhtml)
    const body = { searchMembershipCardNo: this.form.getRawValue().searchMembershipCardNo, searchNic: this.form.getRawValue().searchNic, searchPatientAddress: this.form.getRawValue().searchPatientAddress, searchText: this.form.getRawValue().searchText } as unknown as PatientControllerSearchFamilyByNICRequest;
    this.patientControllerApi.searchFamilyByNIC(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('searchFamilyByNIC', error);
        this.submitting.set(false);
      },
    });
  }

  protected searchFamilyByAddress(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/membership/family_membership_search.xhtml)
    const body = { searchMembershipCardNo: this.form.getRawValue().searchMembershipCardNo, searchNic: this.form.getRawValue().searchNic, searchPatientAddress: this.form.getRawValue().searchPatientAddress, searchText: this.form.getRawValue().searchText } as unknown as PatientControllerSearchFamilyByAddressRequest;
    this.patientControllerApi.searchFamilyByAddress(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('searchFamilyByAddress', error);
        this.submitting.set(false);
      },
    });
  }
}
