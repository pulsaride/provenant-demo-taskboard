import { ChangeDetectionStrategy, Component } from '@angular/core';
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
import { InvestigationMonthSummeryOwnControllerApi } from '../api/investigation-month-summery-own-controller.api';

@Component({
  selector: 'app-report-lab',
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
        <div class="ui-panel">
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Lab Report</span></div>
          <div class="ui-panel-content">
            <div class="row">
              <div class="col-md-2">
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="displayOutsideBillFees()" [disabled]="submitting()">Fees For Outside Institutions </button>
                <button type="button" (click)="ixCountByInstitutionAndCollectingCentre()" [disabled]="submitting()">Investigation Counts by Institution And Collecting Centre </button>
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): command_text_not_carried -->
              </div>
              <div class="col-md-10"></div>
            </div>
          </div>
        </div>
      }
      <button type="button" routerLink="/count-by-machine">count-by-machine</button>
      <button type="button" routerLink="/count-by-machine-and-bill-type">count-by-machine-and-bill-type</button>
      <button type="button" routerLink="/count-by-machine-and-item">count-by-machine-and-item</button>
      <button type="button" routerLink="/report-lab-investigation-bill-list">report-lab-investigation-bill-list</button>
      <button type="button" routerLink="/report-lab-investigation-month-end-detail">report-lab-investigation-month-end-detail</button>
      <button type="button" routerLink="/report-lab-investigation-month-end-detail-without-credit">report-lab-investigation-month-end-detail-without-credit</button>
      <button type="button" routerLink="/report-lab-investigation-month-end-summery-without-credit">report-lab-investigation-month-end-summery-without-credit</button>
      <!-- TODO(p:ajax event= process=&#64;this) bound to offset:803: ajax_owner_not_emitted -->
    </form>
  `,
})
export class ReportLabComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    private readonly investigationMonthSummeryOwnControllerApi: InvestigationMonthSummeryOwnControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-report-lab-report-lab-xhtml');
  }

  protected displayOutsideBillFees(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: commonReport.displayOutsideBillFees
    // business logic not yet extracted for displayOutsideBillFees — see eir::uir's module docs
    console.warn("displayOutsideBillFees: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /report-by-outside-institution; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/reportLab/report_lab.xhtml)
    this.submitting.set(false);
  }

  protected ixCountByInstitutionAndCollectingCentre(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationMonthSummeryOwnControllerApi.ixCountByInstitutionAndCollectingCentre().subscribe({
      next: () => {
        void this.router.navigateByUrl('/ix-count-by-institution-and-collecting-centre');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('ixCountByInstitutionAndCollectingCentre', error);
        this.submitting.set(false);
      },
    });
  }
}
