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
import { DialogHost } from '../ui/dialog-host';
import { EncounterLaboratoryChartViewControllerApi } from '../api/encounter-laboratory-chart-view-controller.api';
import { EncounterLaboratoryChartViewControllerInvestigationListView } from '../api/models';

@Component({
  selector: 'app-bht-lab-investigation-list',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="navigateToBackInpatientDashboard()" data-legacy-body>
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
                  <div class="mt-2"><!-- TODO(ui_text): text_expression_not_carried --></div>
                </div>
                <div class="d-flex gap-2">
                  <button type="submit" [disabled]="submitting()">Back to Inpatient Dashboard </button>
                </div>
              </div>
            </span>
          </div>
          <div class="ui-panel-content">
            <div class="row mt-3">
              <div class="col-md-3 card">
                <div class="alert alert-warning align-items-center mt-3" role="alert">
                  <div class="d-flex">
                    <div style="width: 100px;"><i class="bi bi-exclamation-triangle mx-2" style="font-size: 55px; color: red; align-content: center; align-items: center;"></i></div>
                    <div>
                      <h4 class="alert-heading">Notice !</h4>
                      <div> This includes inward patient reports <b>( IP )</b> approved during the above period. </div>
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
                    @for (pi of encounterLaboratoryChartViewController.investigationList; track $index) {
                      <tr>
                        <td>
                            <!-- TODO(ui_text): output_label_text_not_carried -->
                        </td>
                        <td>
                            <!-- TODO(ui_text): output_label_text_not_carried -->
                        </td>
                        <td>
                            <button type="button" (click)="processChart(pi.id)">Process Chart </button>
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
export class BhtLabInvestigationListComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected encounterLaboratoryChartViewController: { lineModel: string | null; investigationList: EncounterLaboratoryChartViewControllerInvestigationListView[] } = { lineModel: null, investigationList: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    private readonly dialogHost: DialogHost,
    private readonly encounterLaboratoryChartViewControllerApi: EncounterLaboratoryChartViewControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-lab-bht-lab-investigation-list-xhtml');
    this.encounterLaboratoryChartViewControllerApi.getLineModel().subscribe({
      next: (value) => { this.encounterLaboratoryChartViewController.lineModel = value;  },
      error: (error: unknown) => { console.error('encounterLaboratoryChartViewController.lineModel', error); },
    });
    this.encounterLaboratoryChartViewControllerApi.getInvestigationList().subscribe({
      next: (value) => { this.encounterLaboratoryChartViewController.investigationList = value;  },
      error: (error: unknown) => { console.error('encounterLaboratoryChartViewController.investigationList', error); },
    });
  }

  protected navigateToBackInpatientDashboard(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.encounterLaboratoryChartViewControllerApi.navigateToBackInpatientDashboard().subscribe({
      next: () => {
        void this.router.navigateByUrl('/admission-profile');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToBackInpatientDashboard', error);
        this.submitting.set(false);
      },
    });
  }

  protected processChart(investigationId: number | null): void {
    if (investigationId === null) {
      console.error('processChart: a required request parameter is null');
      return;
    }
    this.encounterLaboratoryChartViewControllerApi.processChart({ investigationId }).subscribe({
      next: (answer) => { this.dialogHost.run(answer, { onReturn: () => {  }, update: (id) => { this.reloadTarget(id); } }); this.load(); },
      error: (error: unknown) => { console.error('processChart', error); },
    });
  }

  /** The ids a server answer asks to re-render; an id this screen does not hold is ignored. */
  private reloadTarget(id: string): void {
    switch (id.split(':').pop()) {
      default:
        break;
    }
  }
}
