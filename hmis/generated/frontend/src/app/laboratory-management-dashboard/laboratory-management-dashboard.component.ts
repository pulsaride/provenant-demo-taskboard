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
import { LaboratoryManagementControllerApi } from '../api/laboratory-management-controller.api';

@Component({
  selector: 'app-laboratory-management-dashboard',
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
        <!-- TODO(ui_text): html_element_not_carried:style -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <button type="button" (click)="navigateToLaboratoryBills()" [disabled]="submitting()">navigateToLaboratoryBills</button>
        <!-- TODO(ui_text): command_text_not_extracted -->
        <button type="button" (click)="makeNull()" [disabled]="submitting()">makeNull</button>
        <!-- TODO(ui_text): command_text_not_extracted -->
        <button type="button" (click)="navigateToSamples()" [disabled]="submitting()">navigateToSamples</button>
        <!-- TODO(ui_text): command_text_not_extracted -->
        <button type="button" (click)="makeNull()" [disabled]="submitting()">makeNull</button>
        <!-- TODO(ui_text): command_text_not_extracted -->
        <button type="button" (click)="navigateToWorkSheet()" [disabled]="submitting()">navigateToWorkSheet</button>
        <!-- TODO(ui_text): command_text_not_extracted -->
        <button type="button" (click)="makeNull()" [disabled]="submitting()">makeNull</button>
        <!-- TODO(ui_text): command_text_not_extracted -->
        <button type="button" (click)="navigateToInvestigation()" [disabled]="submitting()">navigateToInvestigation</button>
        <!-- TODO(ui_text): command_text_not_extracted -->
        <button type="button" (click)="makeNull()" [disabled]="submitting()">makeNull</button>
        <!-- TODO(ui_text): command_text_not_extracted -->
        <button type="button" (click)="navigateToReport()" [disabled]="submitting()">navigateToReport</button>
        <!-- TODO(ui_text): command_text_not_extracted -->
        <button type="button" (click)="makeNull()" [disabled]="submitting()">makeNull</button>
        <!-- TODO(ui_text): command_text_not_extracted -->
        <button type="button" (click)="navigateToReportPrint()" [disabled]="submitting()">navigateToReportPrint</button>
        <!-- TODO(ui_text): command_text_not_extracted -->
        <button type="button" (click)="makeNull()" [disabled]="submitting()">makeNull</button>
        <!-- TODO(ui_text): command_text_not_extracted -->
        <button type="button" (click)="navigateToLaboratoryAdministration()" [disabled]="submitting()">navigateToLaboratoryAdministration</button>
        <!-- TODO(ui_text): command_text_not_extracted -->
      }
    </form>
  `,
})
export class LaboratoryManagementDashboardComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    private readonly laboratoryManagementControllerApi: LaboratoryManagementControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-lab-laboratory-management-dashboard-xhtml');
  }

  protected navigateToLaboratoryBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.laboratoryManagementControllerApi.navigateToLaboratoryBills().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToLaboratoryBills', error);
        this.submitting.set(false);
      },
    });
  }

  protected makeNull(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.laboratoryManagementControllerApi.makeNull().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('makeNull', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToSamples(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.laboratoryManagementControllerApi.navigateToSamples().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToSamples', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToWorkSheet(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.laboratoryManagementControllerApi.navigateToWorkSheet().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToWorkSheet', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToInvestigation(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.laboratoryManagementControllerApi.navigateToInvestigation().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToInvestigation', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.laboratoryManagementControllerApi.navigateToReport().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToReportPrint(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.laboratoryManagementControllerApi.navigateToReportPrint().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToReportPrint', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToLaboratoryAdministration(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.laboratoryManagementControllerApi.navigateToLaboratoryAdministration().subscribe({
      next: () => {
        void this.router.navigateByUrl('/admin-lims-index');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToLaboratoryAdministration', error);
        this.submitting.set(false);
      },
    });
  }
}
