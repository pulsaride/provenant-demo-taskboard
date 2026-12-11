import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { InstitutionLabSumeryControllerApi } from '../api/institution-lab-sumery-controller.api';
import { InstitutionLabSumeryControllerCreatePatientInvestigaationListRequest, InstitutionLabSumeryControllerListAllPatientInvestigationsRequest } from '../api/models';

@Component({
  selector: 'app-search-for-reporting',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="listAllPatientInvestigations()" data-legacy-body>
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
        <div class="ui-panel">
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Search Bills</span></div>
          <div class="ui-panel-content">
            <table>
              <tbody>
                <tr>
                  <td>
                    <table class="ui-panelgrid">
                      <tbody>
                        <tr>
                          <td class="ui-panelgrid-cell">
                            <button type="submit" [disabled]="submitting()">List All</button>
                          </td>
                          <td class="ui-panelgrid-cell">
                            <!-- TODO(ui_text): label_not_extracted -->
                            <input id="txtSearch" type="text" formControlName="txtSearch" (keyup)="ajax_txtSearch_keyup()" />
                            <!-- TODO(widget-attributes): attributes bound to txtSearch not reproduced: autocomplete -->
                          </td>
                          <td class="ui-panelgrid-cell"><label>From Date</label></td>
                          <td class="ui-panelgrid-cell">
                            <!-- TODO(ui_text): label_not_extracted -->
                            <input id="fromDate" type="text" formControlName="fromDate" (change)="ajax_fromDate_dateSelect()" />
                            <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: pattern -->
                          </td>
                          <td class="ui-panelgrid-cell"><label>To Date</label></td>
                          <td class="ui-panelgrid-cell">
                            <!-- TODO(ui_text): label_not_extracted -->
                            <input id="toDate" type="text" formControlName="toDate" (change)="ajax_toDate_dateSelect()" />
                            <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: navigator, pattern -->
                          </td>
                        </tr>
                      </tbody>
                    </table>
      <!-- TODO(widget): p:dataTable bound to institutionLabSumeryController.patientInvestigations not emitted: endpoint_not_available -->
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      }
      <button type="button" routerLink="/lab-patient-report">lab-patient-report</button>
      <button type="button" routerLink="/single-worksheet">single-worksheet</button>
      <!-- TODO(p:commandButton event=action process=btnSample update=tblBills) bound to patientInvestigationController.markAsSampled: ajax_process_target_unresolved:btnSample -->
      <!-- TODO(p:commandButton event=action process=btnReceive update=tblBills) bound to patientInvestigationController.markAsReceived: ajax_process_target_unresolved:btnReceive -->
    </form>
  `,
})
export class SearchForReportingComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    txtSearch: [''],
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected institutionLabSumeryController: { txtSearch: string | null; fromDate: string | null; toDate: string | null } = { txtSearch: null, fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly institutionLabSumeryControllerApi: InstitutionLabSumeryControllerApi,
  ) {}
  // TODO(nav): outcome "patient" unresolved: target_view_not_captured (source: src/main/webapp/lab/search_for_reporting.xhtml@3158)
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method lastPatientReport(path): argument binding unproven, no call emitted (source: src/main/webapp/lab/search_for_reporting.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-lab-search-for-reporting-xhtml');
    this.institutionLabSumeryControllerApi.getTxtSearch().subscribe({
      next: (value) => { this.institutionLabSumeryController.txtSearch = value; if (value != null) { this.form.patchValue({ txtSearch: value }); } },
      error: (error: unknown) => { console.error('institutionLabSumeryController.txtSearch', error); },
    });
    this.institutionLabSumeryControllerApi.getFromDate().subscribe({
      next: (value) => { this.institutionLabSumeryController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('institutionLabSumeryController.fromDate', error); },
    });
    this.institutionLabSumeryControllerApi.getToDate().subscribe({
      next: (value) => { this.institutionLabSumeryController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('institutionLabSumeryController.toDate', error); },
    });
  }

  protected listAllPatientInvestigations(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate, txtSearch: this.form.getRawValue().txtSearch } as unknown as InstitutionLabSumeryControllerListAllPatientInvestigationsRequest;
    this.institutionLabSumeryControllerApi.listAllPatientInvestigations(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('listAllPatientInvestigations', error);
        this.submitting.set(false);
      },
    });
  }

  protected ajax_txtSearch_keyup(): void {
    if (this.form.controls['txtSearch'].invalid) {
      this.form.controls['txtSearch'].markAsTouched();
      return;
    }
    if (this.form.controls['fromDate'].invalid) {
      this.form.controls['fromDate'].markAsTouched();
      return;
    }
    if (this.form.controls['toDate'].invalid) {
      this.form.controls['toDate'].markAsTouched();
      return;
    }
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate, txtSearch: this.form.getRawValue().txtSearch } as unknown as InstitutionLabSumeryControllerCreatePatientInvestigaationListRequest;
    this.institutionLabSumeryControllerApi.createPatientInvestigaationList(body).subscribe({
      next: () => {
        this.reload_tblBills();
      },
      error: (error: unknown) => {
        console.error('createPatientInvestigaationList', error);
      },
    });
  }

  protected ajax_fromDate_dateSelect(): void {
    if (this.form.controls['txtSearch'].invalid) {
      this.form.controls['txtSearch'].markAsTouched();
      return;
    }
    if (this.form.controls['fromDate'].invalid) {
      this.form.controls['fromDate'].markAsTouched();
      return;
    }
    if (this.form.controls['toDate'].invalid) {
      this.form.controls['toDate'].markAsTouched();
      return;
    }
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate, txtSearch: this.form.getRawValue().txtSearch } as unknown as InstitutionLabSumeryControllerCreatePatientInvestigaationListRequest;
    this.institutionLabSumeryControllerApi.createPatientInvestigaationList(body).subscribe({
      next: () => {
        this.reload_tblBills();
      },
      error: (error: unknown) => {
        console.error('createPatientInvestigaationList', error);
      },
    });
  }

  protected ajax_toDate_dateSelect(): void {
    if (this.form.controls['txtSearch'].invalid) {
      this.form.controls['txtSearch'].markAsTouched();
      return;
    }
    if (this.form.controls['fromDate'].invalid) {
      this.form.controls['fromDate'].markAsTouched();
      return;
    }
    if (this.form.controls['toDate'].invalid) {
      this.form.controls['toDate'].markAsTouched();
      return;
    }
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate, txtSearch: this.form.getRawValue().txtSearch } as unknown as InstitutionLabSumeryControllerCreatePatientInvestigaationListRequest;
    this.institutionLabSumeryControllerApi.createPatientInvestigaationList(body).subscribe({
      next: () => {
        this.reload_tblBills();
      },
      error: (error: unknown) => {
        console.error('createPatientInvestigaationList', error);
      },
    });
  }

  private reload_tblBills(): void {
  }
}
