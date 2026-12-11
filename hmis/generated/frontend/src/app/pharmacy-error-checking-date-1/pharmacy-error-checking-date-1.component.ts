import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { PharmacyErrorCheckingApi } from '../api/pharmacy-error-checking.api';

@Component({
  selector: 'app-pharmacy-error-checking-date-1',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" data-legacy-body>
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
        <!-- TODO(ui_text): layout_attributes_unsupported:header -->
        <!-- TODO(widget): p:calendar bound to fromDate not emitted: widget_type_unproven (placeholder) -->
        <!-- TODO(widget): p:calendar bound to toDate not emitted: widget_type_unproven (placeholder) -->
        <!-- TODO(widget): p:autoComplete bound to department not emitted: widget_attributes_unsupported (rendered) -->
        <!-- TODO(widget): p:autoComplete bound to item not emitted: widget_attributes_unsupported (queryDelay) -->
        <div class="ui-panel">
          <div class="ui-panel-content">
            <!-- TODO(ui_text): layout_id_not_carried -->
      <!-- TODO(widget): p:dataTable bound to pharmacyErrorChecking.billItems not emitted: endpoint_not_available -->
          </div>
        </div>
      }
    </form>
  `,
})
export class PharmacyErrorCheckingDate1Component implements OnInit {
  protected readonly form = this.fb.nonNullable.group({
  });


  protected pharmacyErrorChecking: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly pharmacyErrorCheckingApi: PharmacyErrorCheckingApi,
  ) {}
  // TODO(nav): outcome "#{pharmacyErrorChecking.listPharmacyMovementByDateRangeOnlyStockChange() }" unresolved: action_expression_unsupported (source: src/main/webapp/pharmacy/pharmacy_error_checking_date_1.xhtml@3018)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-pharmacy-error-checking-date-1-xhtml');
    this.pharmacyErrorCheckingApi.getFromDate().subscribe({
      next: (value) => { this.pharmacyErrorChecking.fromDate = value; /* TODO(read): scalar_control_not_proven: pharmacyErrorChecking.fromDate */ },
      error: (error: unknown) => { console.error('pharmacyErrorChecking.fromDate', error); },
    });
    this.pharmacyErrorCheckingApi.getToDate().subscribe({
      next: (value) => { this.pharmacyErrorChecking.toDate = value; /* TODO(read): scalar_control_not_proven: pharmacyErrorChecking.toDate */ },
      error: (error: unknown) => { console.error('pharmacyErrorChecking.toDate', error); },
    });
  }
}
