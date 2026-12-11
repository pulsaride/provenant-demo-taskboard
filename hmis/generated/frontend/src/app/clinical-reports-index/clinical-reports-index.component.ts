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
import { AmpControllerApi } from '../api/amp-controller.api';
import { AtmControllerApi } from '../api/atm-controller.api';
import { VmpControllerApi } from '../api/vmp-controller.api';
import { VtmControllerApi } from '../api/vtm-controller.api';

@Component({
  selector: 'app-clinical-reports-index',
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
        <div class="container">
          <div class="row">
            <div class="col-md-3">
              <h3>Reports</h3>
              <div class="btn-group-vertical d-flex">
                <h4>Medicines</h4>
                <button type="button" class="btn btn-primary mb-2" (click)="navigateToListAllVtms()" [disabled]="submitting()">Generic Names (VTMs)</button>
                <button type="button" class="btn btn-primary mb-2" (click)="navigateToListAllAtms()" [disabled]="submitting()">Trade Names (ATMs)</button>
                <button type="button" class="btn btn-primary mb-2" (click)="navigateToListAllVmps()" [disabled]="submitting()">Product Names (VMPs)</button>
                <button type="button" class="btn btn-primary mb-2" (click)="navigateToListAllAmps()" [disabled]="submitting()">Items (AMPs)</button>
              </div>
              <div class="btn-group-vertical d-flex">
                <h4>Group 2</h4>
                <button type="button" class="btn btn-primary mb-2" (click)="navigateToListAllVtms()" [disabled]="submitting()">Generic Names (VTMs)</button>
                <button type="button" class="btn btn-primary mb-2" (click)="navigateToListAllAtms()" [disabled]="submitting()">Trade Names (ATMs)</button>
                <button type="button" class="btn btn-primary mb-2" (click)="navigateToListAllVmps()" [disabled]="submitting()">Product Names (VMPs)</button>
                <button type="button" class="btn btn-primary mb-2" (click)="navigateToListAllAmps()" [disabled]="submitting()">Items (AMPs)</button>
              </div>
            </div>
            <div class="col-md-9"></div>
          </div>
        </div>
        <table class="ui-panelgrid">
          <tbody>
            <tr>
              <td class="ui-panelgrid-cell">
                <button type="button" (click)="listAllEncounters()" [disabled]="submitting()">All Visits </button>
              </td>
            </tr>
            <tr>
              <td class="ui-panelgrid-cell">
                <button type="button" (click)="listAllEncounters()" [disabled]="submitting()">Daily Visits </button>
              </td>
            </tr>
          </tbody>
        </table>
      }
      <button type="button" routerLink="/clinical-reports-all-opd-visits">clinical-reports-all-opd-visits</button>
      <button type="button" routerLink="/report-queue">report-queue</button>
    </form>
  `,
})
export class ClinicalReportsIndexComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    private readonly ampControllerApi: AmpControllerApi,
    private readonly atmControllerApi: AtmControllerApi,
    private readonly vmpControllerApi: VmpControllerApi,
    private readonly vtmControllerApi: VtmControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-clinical-clinical-reports-index-xhtml');
  }

  protected navigateToListAllVtms(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.vtmControllerApi.navigateToListAllVtms().subscribe({
      next: () => {
        void this.router.navigateByUrl('/vtms');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToListAllVtms', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToListAllAtms(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome "/emr/reports/atms?faces-redirect=trues" unresolved: unsupported_query_parameter (source: src/main/webapp/clinical/clinical_reports_index.xhtml)
    this.atmControllerApi.navigateToListAllAtms().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToListAllAtms', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToListAllVmps(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.vmpControllerApi.navigateToListAllVmps().subscribe({
      next: () => {
        void this.router.navigateByUrl('/vmps');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToListAllVmps', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToListAllAmps(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.ampControllerApi.navigateToListAllAmps().subscribe({
      next: () => {
        void this.router.navigateByUrl('/amps');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToListAllAmps', error);
        this.submitting.set(false);
      },
    });
  }

  protected listAllEncounters(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_in_place_not_proven:other_bean_written: patientEncounterController.listAllEncounters
    // business logic not yet extracted for listAllEncounters — see eir::uir's module docs
    console.warn("listAllEncounters: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
