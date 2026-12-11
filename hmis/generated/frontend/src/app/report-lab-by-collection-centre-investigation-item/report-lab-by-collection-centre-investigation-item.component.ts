import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { InvestigationMonthSummeryOwnControllerApi } from '../api/investigation-month-summery-own-controller.api';

@Component({
  selector: 'app-report-lab-by-collection-centre-investigation-item',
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
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="fromDate" type="text" formControlName="fromDate" />
        <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: navigator, pattern -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="toDate" type="text" formControlName="toDate" />
        <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: navigator, pattern -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="creditCompany" type="text" formControlName="creditCompany" />
        <!-- TODO(widget-attributes): attributes bound to creditCompany not reproduced: autocomplete_columns_not_carried -->
        <br>
        <br>
      <!-- TODO(widget): p:dataTable bound to investigationMonthSummeryOwnController.items3 not emitted: table_attributes_unsupported (columnGroup) -->
      }
    </form>
  `,
})
export class ReportLabByCollectionCentreInvestigationItemComponent implements OnInit {
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    creditCompany: [''],
  });


  protected investigationMonthSummeryOwnController: { fromDate: string | null; toDate: string | null; countTotal2: number | null } = { fromDate: null, toDate: null, countTotal2: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly investigationMonthSummeryOwnControllerApi: InvestigationMonthSummeryOwnControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-report-lab-report-lab-by-collection-centre-investigation-item-xhtml');
    this.investigationMonthSummeryOwnControllerApi.getFromDate().subscribe({
      next: (value) => { this.investigationMonthSummeryOwnController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('investigationMonthSummeryOwnController.fromDate', error); },
    });
    this.investigationMonthSummeryOwnControllerApi.getToDate().subscribe({
      next: (value) => { this.investigationMonthSummeryOwnController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('investigationMonthSummeryOwnController.toDate', error); },
    });
    this.investigationMonthSummeryOwnControllerApi.getCountTotal2().subscribe({
      next: (value) => { this.investigationMonthSummeryOwnController.countTotal2 = value;  },
      error: (error: unknown) => { console.error('investigationMonthSummeryOwnController.countTotal2', error); },
    });
  }
}
