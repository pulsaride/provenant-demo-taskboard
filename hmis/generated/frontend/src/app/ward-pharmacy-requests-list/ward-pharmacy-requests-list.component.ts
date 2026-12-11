import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { FacesMessages } from '../messages/faces-messages.service';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { InwardPharmacyEncounterReportControllerApi } from '../api/inward-pharmacy-encounter-report-controller.api';
import { InwardPharmacyEncounterReportControllerFilterWardPharmacyRequestsRequest, InwardPharmacyEncounterReportControllerNavigateToNursingDashboardRequest } from '../api/models';

@Component({
  selector: 'app-ward-pharmacy-requests-list',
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
        <div class="ui-growl ui-widget" id="wardPharmacyRequestsGrowl">
          @for (message of facesMessages.list(); track $index) {
            <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
              <div class="ui-growl-item">
                <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
              </div>
            </div>
          }
        </div>
        <div class="ui-panel">
          <div class="ui-panel-titlebar">
            <span class="ui-panel-title">
              <div class="d-flex justify-content-between align-items-center w-100">
                <div class="d-flex align-items-center gap-2"><!-- TODO(ui_text): output_label_text_not_carried --></div>
                <div class="d-flex gap-2">
                  <button type="button" class="ui-button-info ui-button-outlined" (click)="navigateToNursingDashboard()" [disabled]="submitting()">Nursing Dashboard </button>
                </div>
                <div class="d-flex gap-2"><!-- TODO(ui_text): command_text_not_carried --><!-- TODO(ui_text): command_text_not_carried --></div>
              </div>
            </span>
          </div>
          <div class="ui-panel-content">
            <!-- TODO(ui_text): html_element_not_carried:style -->
            <div class="ui-panel">
              <div class="ui-panel-titlebar"><span class="ui-panel-title"><label>Filters</label></span></div>
              <div class="ui-panel-content">
                <div class="row">
                  <div class="col-md-2">
                    <label for="wardPharmacyRequestStatusFilter">Status</label>
                    <select id="wardPharmacyRequestStatusFilter" formControlName="wardPharmacyRequestStatusFilter">
                      <!-- TODO(options): not emitted: item_attributes_unsupported -->
                      <option value="Issued">Issued</option>
                      <option value="Partially Issued">Partially Issued</option>
                      <option value="Not Issued">Not Issued</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                    <!-- TODO(widget-attributes): attributes bound to wardPharmacyRequestStatusFilter not reproduced: class -->
                  </div>
                  <div class="col-md-3">
                    <label for="wardPharmacyRequestDepartmentFilter">Requested Department</label>
                    <select id="wardPharmacyRequestDepartmentFilter" formControlName="wardPharmacyRequestDepartmentFilter">
                      <!-- TODO(options): not emitted: item_attributes_unsupported -->
                      @for (item of itemsOptions(); track $index) {
                        <option [ngValue]="item.value">{{ item.label }}</option>
                      }
                    </select>
                    <!-- TODO(widget-attributes): attributes bound to wardPharmacyRequestDepartmentFilter not reproduced: class, filter -->
                  </div>
                  <div class="col-md-3">
                    <label for="wardPharmacyRequestPatientFilter">Patient / BHT No</label>
                    <input id="wardPharmacyRequestPatientFilter" type="text" formControlName="wardPharmacyRequestPatientFilter" class="w-100" />
                  </div>
                  <div class="col-md-2">
                    <label for="wardPharmacyRequestFromDate">From</label>
                    <input id="wardPharmacyRequestFromDate" type="text" formControlName="wardPharmacyRequestFromDate" />
                    <!-- TODO(widget-attributes): attributes bound to wardPharmacyRequestFromDate not reproduced: class, inputStyleClass, navigator, pattern -->
                  </div>
                  <div class="col-md-2">
                    <label for="wardPharmacyRequestToDate">To</label>
                    <input id="wardPharmacyRequestToDate" type="text" formControlName="wardPharmacyRequestToDate" />
                    <!-- TODO(widget-attributes): attributes bound to wardPharmacyRequestToDate not reproduced: class, inputStyleClass, navigator, pattern -->
                  </div>
                </div>
                <div class="row mt-2">
                  <div class="col-12 d-flex justify-content-end">
                    <button type="button" class="ui-button-primary" (click)="filterWardPharmacyRequests()" [disabled]="submitting()">Apply Filters </button>
                  </div>
                </div>
              </div>
            </div>
            <div class="ui-panel">
              <div class="ui-panel-titlebar"><span class="ui-panel-title"><label>Pharmacy Requests</label></span></div>
              <div class="ui-panel-content">
      <!-- TODO(widget): p:dataTable bound to inwardPharmacyEncounterReportController.pharmacyRequestBillsToWard not emitted: table_attributes_unsupported (column:headerText, rowExpansion) -->
                <div class="d-flex justify-content-end p-2">
                  <label>Total Net (Issued − Returned): </label>
                  <span>{{ displayValues.pharmacyRequestBillsToWardNetTotal }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      }
      <button type="button" routerLink="/ward-pharmacy-reprint-bht-issue-bill-reprint">ward-pharmacy-reprint-bht-issue-bill-reprint</button>
      <button type="button" routerLink="/ward-pharmacy-reprint-bht-issue-request">ward-pharmacy-reprint-bht-issue-request</button>
    </form>
  `,
})
export class WardPharmacyRequestsListComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Department>); not extracted yet
  protected readonly itemsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { pharmacyRequestBillsToWardNetTotal: number } = { pharmacyRequestBillsToWardNetTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    wardPharmacyRequestStatusFilter: [''],
    wardPharmacyRequestDepartmentFilter: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    wardPharmacyRequestPatientFilter: [''],
    wardPharmacyRequestFromDate: [null as string | null],
    wardPharmacyRequestToDate: [null as string | null],
  });


  protected inwardPharmacyEncounterReportController: { wardPharmacyRequestStatusFilter: string | null; wardPharmacyRequestPatientFilter: string | null; wardPharmacyRequestFromDate: string | null; wardPharmacyRequestToDate: string | null; pharmacyRequestBillsToWardNetTotal: number | null } = { wardPharmacyRequestStatusFilter: null, wardPharmacyRequestPatientFilter: null, wardPharmacyRequestFromDate: null, wardPharmacyRequestToDate: null, pharmacyRequestBillsToWardNetTotal: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    private readonly inwardPharmacyEncounterReportControllerApi: InwardPharmacyEncounterReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-reports-ward-pharmacy-requests-list-xhtml');
    this.inwardPharmacyEncounterReportControllerApi.getWardPharmacyRequestStatusFilter().subscribe({
      next: (value) => { this.inwardPharmacyEncounterReportController.wardPharmacyRequestStatusFilter = value; if (value != null) { this.form.patchValue({ wardPharmacyRequestStatusFilter: value }); } },
      error: (error: unknown) => { console.error('inwardPharmacyEncounterReportController.wardPharmacyRequestStatusFilter', error); },
    });
    this.inwardPharmacyEncounterReportControllerApi.getWardPharmacyRequestPatientFilter().subscribe({
      next: (value) => { this.inwardPharmacyEncounterReportController.wardPharmacyRequestPatientFilter = value; if (value != null) { this.form.patchValue({ wardPharmacyRequestPatientFilter: value }); } },
      error: (error: unknown) => { console.error('inwardPharmacyEncounterReportController.wardPharmacyRequestPatientFilter', error); },
    });
    this.inwardPharmacyEncounterReportControllerApi.getWardPharmacyRequestFromDate().subscribe({
      next: (value) => { this.inwardPharmacyEncounterReportController.wardPharmacyRequestFromDate = value; if (value != null) { this.form.patchValue({ wardPharmacyRequestFromDate: value }); } },
      error: (error: unknown) => { console.error('inwardPharmacyEncounterReportController.wardPharmacyRequestFromDate', error); },
    });
    this.inwardPharmacyEncounterReportControllerApi.getWardPharmacyRequestToDate().subscribe({
      next: (value) => { this.inwardPharmacyEncounterReportController.wardPharmacyRequestToDate = value; if (value != null) { this.form.patchValue({ wardPharmacyRequestToDate: value }); } },
      error: (error: unknown) => { console.error('inwardPharmacyEncounterReportController.wardPharmacyRequestToDate', error); },
    });
    this.inwardPharmacyEncounterReportControllerApi.getPharmacyRequestBillsToWardNetTotal().subscribe({
      next: (value) => { this.inwardPharmacyEncounterReportController.pharmacyRequestBillsToWardNetTotal = value;  },
      error: (error: unknown) => { console.error('inwardPharmacyEncounterReportController.pharmacyRequestBillsToWardNetTotal', error); },
    });
  }

  protected navigateToNursingDashboard(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { wardPharmacyRequestDepartmentFilter: this.form.getRawValue().wardPharmacyRequestDepartmentFilter, wardPharmacyRequestFromDate: this.form.getRawValue().wardPharmacyRequestFromDate, wardPharmacyRequestPatientFilter: this.form.getRawValue().wardPharmacyRequestPatientFilter, wardPharmacyRequestStatusFilter: this.form.getRawValue().wardPharmacyRequestStatusFilter, wardPharmacyRequestToDate: this.form.getRawValue().wardPharmacyRequestToDate } as unknown as InwardPharmacyEncounterReportControllerNavigateToNursingDashboardRequest;
    this.inwardPharmacyEncounterReportControllerApi.navigateToNursingDashboard(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/webapp-nurse-index');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToNursingDashboard', error);
        this.submitting.set(false);
      },
    });
  }

  protected filterWardPharmacyRequests(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { wardPharmacyRequestDepartmentFilter: this.form.getRawValue().wardPharmacyRequestDepartmentFilter, wardPharmacyRequestFromDate: this.form.getRawValue().wardPharmacyRequestFromDate, wardPharmacyRequestPatientFilter: this.form.getRawValue().wardPharmacyRequestPatientFilter, wardPharmacyRequestStatusFilter: this.form.getRawValue().wardPharmacyRequestStatusFilter, wardPharmacyRequestToDate: this.form.getRawValue().wardPharmacyRequestToDate } as unknown as InwardPharmacyEncounterReportControllerFilterWardPharmacyRequestsRequest;
    this.inwardPharmacyEncounterReportControllerApi.filterWardPharmacyRequests(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_form();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('filterWardPharmacyRequests', error);
        this.submitting.set(false);
      },
    });
  }

  private reload_form(): void {
    this.inwardPharmacyEncounterReportControllerApi.getPharmacyRequestBillsToWardNetTotal().subscribe({
      next: (value) => { this.inwardPharmacyEncounterReportController.pharmacyRequestBillsToWardNetTotal = value;  },
      error: (error: unknown) => { console.error('inwardPharmacyEncounterReportController.pharmacyRequestBillsToWardNetTotal', error); },
    });
    this.inwardPharmacyEncounterReportControllerApi.getWardPharmacyRequestFromDate().subscribe({
      next: (value) => { this.inwardPharmacyEncounterReportController.wardPharmacyRequestFromDate = value; if (value != null) { this.form.patchValue({ wardPharmacyRequestFromDate: value }); } },
      error: (error: unknown) => { console.error('inwardPharmacyEncounterReportController.wardPharmacyRequestFromDate', error); },
    });
    this.inwardPharmacyEncounterReportControllerApi.getWardPharmacyRequestPatientFilter().subscribe({
      next: (value) => { this.inwardPharmacyEncounterReportController.wardPharmacyRequestPatientFilter = value; if (value != null) { this.form.patchValue({ wardPharmacyRequestPatientFilter: value }); } },
      error: (error: unknown) => { console.error('inwardPharmacyEncounterReportController.wardPharmacyRequestPatientFilter', error); },
    });
    this.inwardPharmacyEncounterReportControllerApi.getWardPharmacyRequestStatusFilter().subscribe({
      next: (value) => { this.inwardPharmacyEncounterReportController.wardPharmacyRequestStatusFilter = value; if (value != null) { this.form.patchValue({ wardPharmacyRequestStatusFilter: value }); } },
      error: (error: unknown) => { console.error('inwardPharmacyEncounterReportController.wardPharmacyRequestStatusFilter', error); },
    });
    this.inwardPharmacyEncounterReportControllerApi.getWardPharmacyRequestToDate().subscribe({
      next: (value) => { this.inwardPharmacyEncounterReportController.wardPharmacyRequestToDate = value; if (value != null) { this.form.patchValue({ wardPharmacyRequestToDate: value }); } },
      error: (error: unknown) => { console.error('inwardPharmacyEncounterReportController.wardPharmacyRequestToDate', error); },
    });
  }
}
