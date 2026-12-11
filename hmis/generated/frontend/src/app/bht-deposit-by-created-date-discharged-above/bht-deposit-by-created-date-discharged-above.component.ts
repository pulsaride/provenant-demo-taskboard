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
import { EnumControllerApi } from '../api/enum-controller.api';
import { MdInwardReportControllerApi } from '../api/md-inward-report-controller.api';
import { PaymentMethod } from '../api/models';

@Component({
  selector: 'app-bht-deposit-by-created-date-discharged-above',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="notDisBhtPySummerries()" data-legacy-body>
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
          <div class="ui-panel-titlebar"><span class="ui-panel-title">B.H.T. DEPOSIT PAYMENT SUMMERIES (Discharge B.H.T. only)</span></div>
          <div class="ui-panel-content">
            <table>
              <tbody>
                <tr>
                  <td><label>To :</label></td>
                  <td>
                    <!-- TODO(ui_text): label_not_extracted -->
                    <input id="toDate" type="text" formControlName="toDate" />
                    <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: pattern -->
                  </td>
                </tr>
                <tr>
                  <td><label>Admission Type :</label></td>
                  <td>
                    <!-- TODO(ui_text): label_not_extracted -->
                    <select id="admissionType" formControlName="admissionType">
                      <option [ngValue]="null">Select Admission Type</option>
                      <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
                    </select>
                  </td>
                </tr>
                <tr>
                  <td><label>B.H.T. Type :</label></td>
                  <td>
                    <!-- TODO(ui_text): label_not_extracted -->
                    <select id="paymentMethod" formControlName="paymentMethod">
                      <option [ngValue]="null">Select</option>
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
                <tr>
                  <td><label>B H T No :</label></td>
                  <td>
                    <!-- TODO(ui_text): layout_attributes_unsupported:child -->
                    <!-- TODO(ui_text): component_library_not_modelled -->
                    <!-- TODO(widget): admcc:admission_search bound to patientEncounter not emitted: widget_not_proven -->
                  </td>
                </tr>
              </tbody>
            </table>
            <table>
              <tbody>
                <tr>
                  <td><!-- TODO(ui_text): command_text_not_carried --></td>
                  <td><!-- TODO(ui_text): command_text_not_carried --></td>
                  <td>
                    <button type="submit" class="noPrintButton" [disabled]="submitting()">Excel </button>
                  </td>
                </tr>
              </tbody>
            </table>
            <!-- TODO(ui_text): panel_group_attribute:id -->
      <!-- TODO(widget): p:dataTable bound to mdInwardReportController.bil not emitted: table_attributes_unsupported (column:headerText, columnGroup) -->
      <!-- TODO(widget): p:dataTable bound to mdInwardReportController.cancel not emitted: table_attributes_unsupported (column:headerText, columnGroup) -->
      <!-- TODO(widget): p:dataTable bound to mdInwardReportController.refund not emitted: table_attributes_unsupported (column:headerText, columnGroup) -->
            <table class="ui-panelgrid noBorder normalFont">
              <tbody>
                <tr>
                  <td class="ui-panelgrid-cell"><label>Net Bill Total</label></td>
                  <td class="ui-panelgrid-cell">
                    <span>{{ displayValues.totalValue }}</span>
                  </td>
                </tr>
                <tr>
                  <td class="ui-panelgrid-cell"><label>Net Cancel Bill Total</label></td>
                  <td class="ui-panelgrid-cell">
                    <span>{{ displayValues.cancelledTotal }}</span>
                  </td>
                </tr>
                <tr>
                  <td class="ui-panelgrid-cell"><label>Net Refund Bill Total</label></td>
                  <td class="ui-panelgrid-cell">
                    <span>{{ displayValues.refundTotal }}</span>
                  </td>
                </tr>
                <tr>
                  <td class="ui-panelgrid-cell"><label>Net Total</label></td>
                  <td class="ui-panelgrid-cell"><!-- TODO(ui_text): output_label_text_not_carried --></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      }
    </form>
  `,
})
export class BhtDepositByCreatedDateDischargedAboveComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodForAdmissionOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly creditCompaniesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { totalValue: number; cancelledTotal: number; refundTotal: number } = { totalValue: 0, cancelledTotal: 0, refundTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    toDate: [null as string | null],
    admissionType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected enumController: { paymentMethodForAdmission: Record<string, string>[] } = { paymentMethodForAdmission: [] };

  protected mdInwardReportController: { toDate: string | null; paymentMethod: PaymentMethod | null; fromDate: string | null; totalValue: number | null; cancelledTotal: number | null; refundTotal: number | null } = { toDate: null, paymentMethod: null, fromDate: null, totalValue: null, cancelledTotal: null, refundTotal: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly mdInwardReportControllerApi: MdInwardReportControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/inward/bht_deposit_by_created_date_discharged_above.xhtml@4102)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-bht-deposit-by-created-date-discharged-above-xhtml');
    this.mdInwardReportControllerApi.getToDate().subscribe({
      next: (value) => { this.mdInwardReportController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('mdInwardReportController.toDate', error); },
    });
    this.mdInwardReportControllerApi.getPaymentMethod().subscribe({
      next: (value) => { this.mdInwardReportController.paymentMethod = value;  },
      error: (error: unknown) => { console.error('mdInwardReportController.paymentMethod', error); },
    });
    this.enumControllerApi.getPaymentMethodForAdmission().subscribe({
      next: (value) => { this.enumController.paymentMethodForAdmission = value;  },
      error: (error: unknown) => { console.error('enumController.paymentMethodForAdmission', error); },
    });
    this.mdInwardReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.mdInwardReportController.fromDate = value;  },
      error: (error: unknown) => { console.error('mdInwardReportController.fromDate', error); },
    });
    this.mdInwardReportControllerApi.getTotalValue().subscribe({
      next: (value) => { this.mdInwardReportController.totalValue = value;  },
      error: (error: unknown) => { console.error('mdInwardReportController.totalValue', error); },
    });
    this.mdInwardReportControllerApi.getCancelledTotal().subscribe({
      next: (value) => { this.mdInwardReportController.cancelledTotal = value;  },
      error: (error: unknown) => { console.error('mdInwardReportController.cancelledTotal', error); },
    });
    this.mdInwardReportControllerApi.getRefundTotal().subscribe({
      next: (value) => { this.mdInwardReportController.refundTotal = value;  },
      error: (error: unknown) => { console.error('mdInwardReportController.refundTotal', error); },
    });
    this.enumControllerApi.getPaymentMethodForAdmission().subscribe({
      next: (value) => { this.paymentMethodForAdmissionOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paymentMethodForAdmission items', error); },
    });
  }

  protected notDisBhtPySummerries(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: mdInwardReportController.notDisBhtPySummerries
    // business logic not yet extracted for notDisBhtPySummerries — see eir::uir's module docs
    console.warn("notDisBhtPySummerries: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
