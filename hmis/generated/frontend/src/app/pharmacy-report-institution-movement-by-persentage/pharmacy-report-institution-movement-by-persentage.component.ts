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
import { PharmacyControllerApi } from '../api/pharmacy-controller.api';

@Component({
  selector: 'app-pharmacy-report-institution-movement-by-persentage',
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
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Institution Item Movement and Stock</span></div>
          <div class="ui-panel-content">
            <!-- TODO(ui_text): layout_incomplete_row -->
            <label>Item Distributor</label>
            <label>Persentage</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="persentage" type="text" formControlName="persentage" />
            <label>From</label>
            <!-- TODO(widget): p:calendar bound to fromDate not emitted: widget_type_unproven -->
            <label>To</label>
            <!-- TODO(widget): p:calendar bound to toDate not emitted: widget_type_unproven -->
            <button type="button" (click)="averageByDatePercentage()" [disabled]="submitting()">Average By Date</button>
            <button type="button" (click)="averageByMonthByPercentage()" [disabled]="submitting()">Average By Month</button>
            <!-- TODO(ui_text): data_component_not_modelled -->
      <!-- TODO(widget): p:dataGrid bound to pharmacyController.stockAverages not emitted: data_component_not_modelled -->
          </div>
        </div>
      }
    </form>
  `,
})
export class PharmacyReportInstitutionMovementByPersentageComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    persentage: [0],
  });


  protected pharmacyController: { persentage: number | null; fromDate: string | null; toDate: string | null } = { persentage: null, fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly pharmacyControllerApi: PharmacyControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-pharmacy-report-institution-movement-by-persentage-xhtml');
    this.pharmacyControllerApi.getPersentage().subscribe({
      next: (value) => { this.pharmacyController.persentage = value; /* TODO(read): scalar_control_not_proven: pharmacyController.persentage */ },
      error: (error: unknown) => { console.error('pharmacyController.persentage', error); },
    });
    this.pharmacyControllerApi.getFromDate().subscribe({
      next: (value) => { this.pharmacyController.fromDate = value; /* TODO(read): scalar_control_not_proven: pharmacyController.fromDate */ },
      error: (error: unknown) => { console.error('pharmacyController.fromDate', error); },
    });
    this.pharmacyControllerApi.getToDate().subscribe({
      next: (value) => { this.pharmacyController.toDate = value; /* TODO(read): scalar_control_not_proven: pharmacyController.toDate */ },
      error: (error: unknown) => { console.error('pharmacyController.toDate', error); },
    });
  }

  protected averageByDatePercentage(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: pharmacyController.averageByDatePercentage
    // business logic not yet extracted for averageByDatePercentage — see eir::uir's module docs
    console.warn("averageByDatePercentage: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected averageByMonthByPercentage(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: pharmacyController.averageByMonthByPercentage
    // business logic not yet extracted for averageByMonthByPercentage — see eir::uir's module docs
    console.warn("averageByMonthByPercentage: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
