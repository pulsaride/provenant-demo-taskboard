import { ChangeDetectionStrategy, Component } from '@angular/core';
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
import { ConversationContext } from '../api/conversation';
import { InwardReservationControllerApi } from '../api/inward-reservation-controller.api';
import { NursingWorkBenchControllerApi } from '../api/nursing-work-bench-controller.api';
import { PatientTransferControllerApi } from '../api/patient-transfer-controller.api';
import { TheatreDashboardControllerApi } from '../api/theatre-dashboard-controller.api';

@Component({
  selector: 'app-theatre-dashboard',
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
        <!-- TODO(ui_text): layout_attributes_unsupported:class -->
      <!-- TODO(widget): output bound to sessionController.institution.name not emitted: endpoint_not_available -->
        <button type="button" (click)="navigateToTheatreDashboard()" [disabled]="submitting()">Refresh</button>
        <button type="button" (click)="navigateToTheatreAccept()" [disabled]="submitting()">Theatre Accept</button>
        <button type="button" (click)="navigateToTheatreScheduleCalendar()" [disabled]="submitting()">Theatre Schedule</button>
        <button type="button" (click)="navigatetoNursingWorkBench()" [disabled]="submitting()">Back to Workbench</button>
        <div class="row g-3 mb-3">
          <div class="col-6 col-md-3">
            <div class="card text-center border-warning h-100">
              <div class="card-body py-2">
                <div style="font-size:2rem; font-weight:700; color:#f59e0b;"><!-- TODO(ui_text): text_expression_not_carried --></div>
                <div class="text-muted small">Awaiting Acceptance</div>
              </div>
            </div>
          </div>
          <div class="col-6 col-md-3">
            <div class="card text-center border-danger h-100">
              <div class="card-body py-2">
                <div style="font-size:2rem; font-weight:700; color:#ef4444;"><!-- TODO(ui_text): text_expression_not_carried --></div>
                <div class="text-muted small">In Theatre</div>
              </div>
            </div>
          </div>
          <div class="col-6 col-md-3">
            <div class="card text-center border-info h-100">
              <div class="card-body py-2">
                <div style="font-size:2rem; font-weight:700; color:#0ea5e9;"><!-- TODO(ui_text): text_expression_not_carried --></div>
                <div class="text-muted small">Pending Return to Ward</div>
              </div>
            </div>
          </div>
          <div class="col-6 col-md-3">
            <div class="card text-center border-secondary h-100">
              <div class="card-body py-2">
                <div style="font-size:2rem; font-weight:700; color:#64748b;"><!-- TODO(ui_text): text_expression_not_carried --></div>
                <div class="text-muted small">Today&#39;s Cases</div>
              </div>
            </div>
          </div>
        </div>
        <!-- TODO(ui_text): layout_attributes_unsupported:class -->
        <!-- TODO(ui_text): conditional_rendering:endpoint_not_available -->
        <div class="row g-3">
      <!-- TODO(widget): ui:repeat bound to theatreDashboardController.roomCards not emitted: endpoint_not_available -->
        </div>
        <!-- TODO(ui_text): layout_attributes_unsupported:class -->
      <!-- TODO(widget): p:dataTable bound to theatreDashboardController.pendingAcceptance not emitted: table_attributes_unsupported (column:rendered) -->
        <!-- TODO(ui_text): layout_attributes_unsupported:class -->
      <!-- TODO(widget): p:dataTable bound to theatreDashboardController.inTheatre not emitted: endpoint_not_available -->
        <!-- TODO(ui_text): layout_attributes_unsupported:class -->
      <!-- TODO(widget): p:dataTable bound to theatreDashboardController.pendingReturns not emitted: table_attributes_unsupported (column:rendered) -->
        <!-- TODO(ui_text): layout_attributes_unsupported:class -->
      <!-- TODO(widget): p:dataTable bound to theatreDashboardController.todaysList not emitted: endpoint_not_available -->
      }
    </form>
  `,
})
export class TheatreDashboardComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly inwardReservationControllerApi: InwardReservationControllerApi,
    private readonly nursingWorkBenchControllerApi: NursingWorkBenchControllerApi,
    private readonly patientTransferControllerApi: PatientTransferControllerApi,
    private readonly theatreDashboardControllerApi: TheatreDashboardControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-theater-theatre-dashboard-xhtml');
  }

  protected navigateToTheatreDashboard(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/theater/theatre_dashboard.xhtml)
    this.theatreDashboardControllerApi.navigateToTheatreDashboard().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToTheatreDashboard', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToTheatreAccept(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.patientTransferControllerApi.navigateToTheatreAccept().subscribe({
      next: () => {
        void this.router.navigateByUrl('/theatre-patient-accept');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToTheatreAccept', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToTheatreScheduleCalendar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/theater/theatre_dashboard.xhtml)
    this.inwardReservationControllerApi.navigateToTheatreScheduleCalendar().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToTheatreScheduleCalendar', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigatetoNursingWorkBench(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.nursingWorkBenchControllerApi.navigatetoNursingWorkBench().subscribe({
      next: () => {
        void this.router.navigateByUrl('/webapp-nurse-index');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigatetoNursingWorkBench', error);
        this.submitting.set(false);
      },
    });
  }
}
