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
import { LaboratoryChartViewControllerApi } from '../api/laboratory-chart-view-controller.api';
import { LaboratoryChartViewControllerInvestigationListView, LaboratoryChartViewControllerNavigateToPatientListRequest, LaboratoryChartViewControllerPatientView, LaboratoryChartViewControllerProcessInvestigationsInPatientRequest } from '../api/models';

@Component({
  selector: 'app-patient-lab-investigation-list',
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
        <div class="ui-panel">
          <div class="ui-panel-titlebar">
            <span class="ui-panel-title">
              <div class="d-flex justify-content-between">
                <div class="d-flex gap-2">
                  <div class="mt-2"><span>{{ laboratoryChartViewController.patient?.person?.nameWithTitle }} All Lab Result Summary</span></div>
                </div>
                <div class="d-flex gap-2">
                  <button type="button" (click)="navigateToPatientList()" [disabled]="submitting()">Back to Patient List </button>
                </div>
              </div>
            </span>
          </div>
          <div class="ui-panel-content">
            <div class="d-flex justify-content-center">
              <div class="d-flex gap-4">
                <label class="mt-2">From Date </label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="fromDate" type="text" formControlName="fromDate" />
                <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, navigator, pattern -->
                <label class="mt-2">To Date </label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="toDate" type="text" formControlName="toDate" />
                <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, navigator, pattern -->
                <button type="button" (click)="processInvestigationsInPatient()" [disabled]="submitting()">Search All </button>
              </div>
            </div>
            <div class="row mt-3">
              <div class="col-md-3 card">
                <div class="alert alert-warning align-items-center mt-3" role="alert">
                  <div class="d-flex">
                    <div style="width: 100px;"><i class="bi bi-exclamation-triangle mx-2" style="font-size: 55px; color: red; align-content: center; align-items: center;"></i></div>
                    <div>
                      <h4 class="alert-heading">Notice !</h4>
                      <div> This includes all reports <b>( OPD / IP / CC )</b> approved during the above period. </div>
                    </div>
                  </div>
                </div>
                <table>
                  <thead>
                    <tr>
                      <th style="width: 2em;">#</th>
                      <th>Investigation</th>
                      <th style="width: 10em;">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    @for (pi of laboratoryChartViewController.investigationList; track $index) {
                      <tr>
                        <td>
                            <!-- TODO(ui_text): output_label_text_not_carried -->
                        </td>
                        <td>
                            <!-- TODO(ui_text): output_label_text_not_carried -->
                        </td>
                        <td>
      <!-- TODO(widget): call bound to laboratoryChartViewController.processChart not emitted: endpoint_not_available -->
                        </td>
                      </tr>
                    }
                  </tbody>
                </table>
              </div>
              <div class="col-md-9">
                <div class="ui-panel">
                  <div class="ui-panel-titlebar"><span class="ui-panel-title">Result Chart</span></div>
                  <div class="ui-panel-content">
                    <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                    <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                    <!-- TODO(widget): p:chart bound to lineModel not emitted: widget_not_proven -->
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      }
    </form>
  `,
})
export class PatientLabInvestigationListComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected laboratoryChartViewController: { patient: LaboratoryChartViewControllerPatientView | null; fromDate: string | null; toDate: string | null; lineModel: string | null; investigationList: LaboratoryChartViewControllerInvestigationListView[] } = { patient: null, fromDate: null, toDate: null, lineModel: null, investigationList: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    private readonly laboratoryChartViewControllerApi: LaboratoryChartViewControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-lab-patient-lab-investigation-list-xhtml');
    this.laboratoryChartViewControllerApi.getPatient().subscribe({
      next: (value) => { this.laboratoryChartViewController.patient = value;  },
      error: (error: unknown) => { console.error('laboratoryChartViewController.patient', error); },
    });
    this.laboratoryChartViewControllerApi.getFromDate().subscribe({
      next: (value) => { this.laboratoryChartViewController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('laboratoryChartViewController.fromDate', error); },
    });
    this.laboratoryChartViewControllerApi.getToDate().subscribe({
      next: (value) => { this.laboratoryChartViewController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('laboratoryChartViewController.toDate', error); },
    });
    this.laboratoryChartViewControllerApi.getLineModel().subscribe({
      next: (value) => { this.laboratoryChartViewController.lineModel = value;  },
      error: (error: unknown) => { console.error('laboratoryChartViewController.lineModel', error); },
    });
    this.laboratoryChartViewControllerApi.getInvestigationList().subscribe({
      next: (value) => { this.laboratoryChartViewController.investigationList = value;  },
      error: (error: unknown) => { console.error('laboratoryChartViewController.investigationList', error); },
    });
  }

  protected navigateToPatientList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as LaboratoryChartViewControllerNavigateToPatientListRequest;
    this.laboratoryChartViewControllerApi.navigateToPatientList(body).subscribe({
      next: () => {
        void this.router.navigateByUrl('/opd-patient-search');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPatientList', error);
        this.submitting.set(false);
      },
    });
  }

  protected processInvestigationsInPatient(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as LaboratoryChartViewControllerProcessInvestigationsInPatientRequest;
    this.laboratoryChartViewControllerApi.processInvestigationsInPatient(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('processInvestigationsInPatient', error);
        this.submitting.set(false);
      },
    });
  }
}
