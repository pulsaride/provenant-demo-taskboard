import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { FacesMessages } from '../messages/faces-messages.service';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { InwardReportControllerBhtApi } from '../api/inward-report-controller-bht.api';
import { InwardReportControllerBhtNavigateToInwardPaymentBillListForDepartmentRequest, InwardReportControllerBhtPaymentBillDtosForDepartmentView } from '../api/models';

@Component({
  selector: 'app-inward-payment-bill-list-department-dto',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="navigateToInwardPaymentBillListForDepartment()" data-legacy-body>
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
        <div class="ui-growl ui-widget" id="departmentPaymentBillReportGrowl">
          @for (message of facesMessages.list(); track $index) {
            <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
              <div class="ui-growl-item">
                <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
              </div>
            </div>
          }
        </div>
        <div class="ui-panel">
          <div class="ui-panel-titlebar"><span class="ui-panel-title"><label class="m-2">&#160;&#160;&#160;Department Payments &amp; Cancellations</label></span></div>
          <div class="ui-panel-content">
            <!-- TODO(ui_text): html_element_not_carried:style -->
            <table class="w-100 form-grid">
              <tbody>
                <tr>
                  <td class="label-icon-column">
                    <div class="form-group"><span class="fa mr-2"></span></div>
                  </td>
                  <td class="input-column">
                    <label for="fromDate" class="mx-3">From Date</label>
                    <input id="fromDate" type="text" formControlName="fromDate" />
                    <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: inputStyleClass, navigator, pattern -->
                  </td>
                  <td class="label-icon-column">
                    <div class="form-group"><span class="fa mr-2"></span></div>
                  </td>
                  <td class="input-column">
                    <label for="toDate" class="mx-3">To Date</label>
                    <input id="toDate" type="text" formControlName="toDate" />
                    <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: inputStyleClass, navigator, pattern -->
                  </td>
                  <td class="label-icon-column">
                    <div class="form-group"><span class="fa mr-2"></span></div>
                  </td>
                  <td class="input-column">
                    <label for="bhtNoFilter" class="mx-3">BHT No</label>
                    <input id="bhtNoFilter" type="text" formControlName="bhtNoFilter" class="w-100 form-control" />
                    <!-- TODO(widget-attributes): attributes bound to bhtNoFilter not reproduced: autocomplete -->
                  </td>
                  <td class="label-icon-column">
                    <div class="form-group"><span class="fa mr-2"></span></div>
                  </td>
                  <td class="input-column">
                    <label for="patientNameFilter" class="mx-3">Patient Name</label>
                    <input id="patientNameFilter" type="text" formControlName="patientNameFilter" class="w-100 form-control" />
                    <!-- TODO(widget-attributes): attributes bound to patientNameFilter not reproduced: autocomplete -->
                  </td>
                </tr>
              </tbody>
            </table>
            <div class="d-flex flex-wrap align-items-center">
              <button type="submit" class="ui-button-warning m-1" [disabled]="submitting()">Search </button>
              <!-- TODO(ui_text): command_attribute_not_carried:immediate -->
              <!-- TODO(ui_text): command_text_not_carried -->
              <!-- TODO(ui_text): command_attribute_not_carried:immediate -->
              <!-- TODO(ui_text): command_text_not_carried -->
            </div>
      <!-- TODO(widget): p:dataTable bound to inwardReportControllerBht.paymentBillDtosForDepartment not emitted: table_attributes_unsupported (column:headerText) -->
          </div>
        </div>
      }
      <button type="button" routerLink="/inward-payment-bill-list-department-dto-print">inward-payment-bill-list-department-dto-print</button>
    </form>
  `,
})
export class InwardPaymentBillListDepartmentDtoComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    bhtNoFilter: [''],
    patientNameFilter: [''],
  });


  protected inwardReportControllerBht: { fromDate: string | null; toDate: string | null; bhtNoFilter: string | null; patientNameFilter: string | null; paymentBillDtosForDepartmentNetTotal: number | null; paymentBillDtosForDepartment: InwardReportControllerBhtPaymentBillDtosForDepartmentView[] } = { fromDate: null, toDate: null, bhtNoFilter: null, patientNameFilter: null, paymentBillDtosForDepartmentNetTotal: null, paymentBillDtosForDepartment: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    private readonly inwardReportControllerBhtApi: InwardReportControllerBhtApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_non_literal_return; action method navigateToViewBillByAtomicBillTypeByBillId(path): argument binding unproven, no call emitted (source: src/main/webapp/inward/reports/inward_payment_bill_list_department_dto.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-reports-inward-payment-bill-list-department-dto-xhtml');
    this.inwardReportControllerBhtApi.getFromDate().subscribe({
      next: (value) => { this.inwardReportControllerBht.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('inwardReportControllerBht.fromDate', error); },
    });
    this.inwardReportControllerBhtApi.getToDate().subscribe({
      next: (value) => { this.inwardReportControllerBht.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('inwardReportControllerBht.toDate', error); },
    });
    this.inwardReportControllerBhtApi.getBhtNoFilter().subscribe({
      next: (value) => { this.inwardReportControllerBht.bhtNoFilter = value; if (value != null) { this.form.patchValue({ bhtNoFilter: value }); } },
      error: (error: unknown) => { console.error('inwardReportControllerBht.bhtNoFilter', error); },
    });
    this.inwardReportControllerBhtApi.getPatientNameFilter().subscribe({
      next: (value) => { this.inwardReportControllerBht.patientNameFilter = value; if (value != null) { this.form.patchValue({ patientNameFilter: value }); } },
      error: (error: unknown) => { console.error('inwardReportControllerBht.patientNameFilter', error); },
    });
    this.inwardReportControllerBhtApi.getPaymentBillDtosForDepartmentNetTotal().subscribe({
      next: (value) => { this.inwardReportControllerBht.paymentBillDtosForDepartmentNetTotal = value;  },
      error: (error: unknown) => { console.error('inwardReportControllerBht.paymentBillDtosForDepartmentNetTotal', error); },
    });
    this.inwardReportControllerBhtApi.getPaymentBillDtosForDepartment().subscribe({
      next: (value) => { this.inwardReportControllerBht.paymentBillDtosForDepartment = value;  },
      error: (error: unknown) => { console.error('inwardReportControllerBht.paymentBillDtosForDepartment', error); },
    });
  }

  protected navigateToInwardPaymentBillListForDepartment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/inward/reports/inward_payment_bill_list_department_dto.xhtml)
    // TODO(nav): outcome "/inward/reports/inward_payment_bill_list_department_dto?faces-redirect=true" -> /inward-payment-bill-list-department-dto; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/inward/reports/inward_payment_bill_list_department_dto.xhtml)
    const body = { bhtNoFilter: this.form.getRawValue().bhtNoFilter, fromDate: this.form.getRawValue().fromDate, patientNameFilter: this.form.getRawValue().patientNameFilter, toDate: this.form.getRawValue().toDate } as unknown as InwardReportControllerBhtNavigateToInwardPaymentBillListForDepartmentRequest;
    this.inwardReportControllerBhtApi.navigateToInwardPaymentBillListForDepartment(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToInwardPaymentBillListForDepartment', error);
        this.submitting.set(false);
      },
    });
  }
}
