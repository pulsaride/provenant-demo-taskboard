import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { EnumControllerApi } from '../api/enum-controller.api';
import { InwardReportController1Api } from '../api/inward-report-controller1.api';
import { PaymentMethod } from '../api/models';

@Component({
  selector: 'app-inward-charge',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="processInwardCharges()" data-legacy-body>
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
          <div class="ui-panel-titlebar"><span class="ui-panel-title"><label>Inward Charge</label></span></div>
          <div class="ui-panel-content">
            <table>
              <tbody>
                <tr>
                  <td><label>From : </label></td>
                  <td>
                    <!-- TODO(ui_text): label_not_extracted -->
                    <input id="fromDate" type="text" formControlName="fromDate" />
                    <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: pattern -->
                  </td>
                </tr>
                <tr>
                  <td><label>To : </label></td>
                  <td>
                    <!-- TODO(ui_text): label_not_extracted -->
                    <input id="toDate" type="text" formControlName="toDate" />
                    <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: pattern -->
                  </td>
                </tr>
                <tr>
                  <td><label>Admission Type : </label></td>
                  <td>
                    <!-- TODO(ui_text): label_not_extracted -->
                    <select id="admissionType" formControlName="admissionType">
                      <option [ngValue]="null">All Admission Types</option>
                      <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
                    </select>
                  </td>
                </tr>
                <tr>
                  <td><label>BHT Type : </label></td>
                  <td>
                    <!-- TODO(ui_text): label_not_extracted -->
                    <select id="paymentMethod" formControlName="paymentMethod">
                      <option [ngValue]="null">All BHT Types</option>
                      @for (item of paymentMethodForAdmissionOptions(); track $index) {
                        <option [ngValue]="item.value">{{ item.label }}</option>
                      }
                    </select>
                  </td>
                </tr>
                <tr>
                  <td><label>Credit Company : </label></td>
                  <td>
                    <!-- TODO(ui_text): label_not_extracted -->
                    <select id="institution" formControlName="institution">
                      <option [ngValue]="null">All Credit Companies</option>
                      @for (item of creditCompaniesOptions(); track $index) {
                        <option [ngValue]="item.value">{{ item.label }}</option>
                      }
                    </select>
                  </td>
                </tr>
              </tbody>
            </table>
            <table class="ui-panelgrid">
              <tbody>
                <tr>
                  <td class="ui-panelgrid-cell">
                    <button type="submit" [disabled]="submitting()">Process</button>
                  </td>
                  <td class="ui-panelgrid-cell"><!-- TODO(ui_text): command_text_not_carried --></td>
                  <td class="ui-panelgrid-cell"><!-- TODO(ui_text): command_text_not_carried --></td>
                </tr>
              </tbody>
            </table>
      <!-- TODO(widget): p:dataTable bound to inwardReportController1.billItemAdimissionFee not emitted: table_attributes_unsupported (column:headerText, facet) -->
      <!-- TODO(widget): p:dataTable bound to inwardReportController1.billItemMediciene not emitted: table_attributes_unsupported (column:headerText) -->
      <!-- TODO(widget): p:dataTable bound to inwardReportController1.billItemGeneralIssuing not emitted: table_attributes_unsupported (column:headerText) -->
      <!-- TODO(widget): p:dataTable bound to inwardReportController1.billItemOutSide not emitted: table_attributes_unsupported (column:headerText) -->
          </div>
        </div>
      }
      <button type="button" routerLink="/inward-report-bht-income-by-caregories">inward-report-bht-income-by-caregories</button>
    </form>
  `,
})
export class InwardChargeComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodForAdmissionOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly creditCompaniesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    admissionType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected enumController: { paymentMethodForAdmission: Record<string, string>[] } = { paymentMethodForAdmission: [] };

  protected inwardReportController1: { fromDate: string | null; toDate: string | null; paymentMethod: PaymentMethod | null; inwardAdmissionFeeNetValue: number | null; inwardMedicieneNetValue: number | null; inwardGeneralIssuingNetValue: number | null; inwardOutSideNetValue: number | null } = { fromDate: null, toDate: null, paymentMethod: null, inwardAdmissionFeeNetValue: null, inwardMedicieneNetValue: null, inwardGeneralIssuingNetValue: null, inwardOutSideNetValue: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly inwardReportController1Api: InwardReportController1Api,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-inward-charge-xhtml');
    this.inwardReportController1Api.getFromDate().subscribe({
      next: (value) => { this.inwardReportController1.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('inwardReportController1.fromDate', error); },
    });
    this.inwardReportController1Api.getToDate().subscribe({
      next: (value) => { this.inwardReportController1.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('inwardReportController1.toDate', error); },
    });
    this.inwardReportController1Api.getPaymentMethod().subscribe({
      next: (value) => { this.inwardReportController1.paymentMethod = value;  },
      error: (error: unknown) => { console.error('inwardReportController1.paymentMethod', error); },
    });
    this.enumControllerApi.getPaymentMethodForAdmission().subscribe({
      next: (value) => { this.enumController.paymentMethodForAdmission = value;  },
      error: (error: unknown) => { console.error('enumController.paymentMethodForAdmission', error); },
    });
    this.inwardReportController1Api.getInwardAdmissionFeeNetValue().subscribe({
      next: (value) => { this.inwardReportController1.inwardAdmissionFeeNetValue = value;  },
      error: (error: unknown) => { console.error('inwardReportController1.inwardAdmissionFeeNetValue', error); },
    });
    this.inwardReportController1Api.getInwardMedicieneNetValue().subscribe({
      next: (value) => { this.inwardReportController1.inwardMedicieneNetValue = value;  },
      error: (error: unknown) => { console.error('inwardReportController1.inwardMedicieneNetValue', error); },
    });
    this.inwardReportController1Api.getInwardGeneralIssuingNetValue().subscribe({
      next: (value) => { this.inwardReportController1.inwardGeneralIssuingNetValue = value;  },
      error: (error: unknown) => { console.error('inwardReportController1.inwardGeneralIssuingNetValue', error); },
    });
    this.inwardReportController1Api.getInwardOutSideNetValue().subscribe({
      next: (value) => { this.inwardReportController1.inwardOutSideNetValue = value;  },
      error: (error: unknown) => { console.error('inwardReportController1.inwardOutSideNetValue', error); },
    });
    this.enumControllerApi.getPaymentMethodForAdmission().subscribe({
      next: (value) => { this.paymentMethodForAdmissionOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paymentMethodForAdmission items', error); },
    });
  }

  protected processInwardCharges(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: inwardReportController1.processInwardCharges
    // business logic not yet extracted for processInwardCharges — see eir::uir's module docs
    console.warn("processInwardCharges: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
