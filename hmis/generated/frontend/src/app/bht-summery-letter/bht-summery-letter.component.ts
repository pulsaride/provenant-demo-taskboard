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
import { InwardReportControllerApi } from '../api/inward-report-controller.api';
import { PaymentMethod } from '../api/models';

@Component({
  selector: 'app-bht-summery-letter',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="fillDischargeBookPaymentFinalizedNoChanges()" data-legacy-body>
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
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Dischrge Book</span></div>
          <div class="ui-panel-content">
            <table>
              <tbody>
                <tr>
                  <td><label>From</label></td>
                  <td>
                    <!-- TODO(ui_text): label_not_extracted -->
                    <input id="fromDate" type="text" formControlName="fromDate" />
                    <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: pattern -->
                  </td>
                </tr>
                <tr>
                  <td><label>To</label></td>
                  <td>
                    <!-- TODO(ui_text): label_not_extracted -->
                    <input id="toDate" type="text" formControlName="toDate" />
                    <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: pattern -->
                  </td>
                </tr>
                <tr>
                  <td><label>Admission Type</label></td>
                  <td>
                    <!-- TODO(ui_text): label_not_extracted -->
                    <select id="admissionType" formControlName="admissionType">
                      <option [ngValue]="null">All Admission Type</option>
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
                  <td><label>Company Name : </label></td>
                  <td>
                    <!-- TODO(ui_text): label_not_extracted -->
                    <input id="institution" type="text" formControlName="institution" />
                  </td>
                </tr>
                <tr>
                  <td><label>Count</label></td>
                  <td>
                    <!-- TODO(ui_text): label_not_extracted -->
                    <input id="invoceNo" type="text" formControlName="invoceNo" />
                    <!-- TODO(widget-attributes): attributes bound to invoceNo not reproduced: autocomplete -->
                  </td>
                </tr>
              </tbody>
            </table>
            <table>
              <tbody>
                <tr>
                  <td>
                    <button type="submit" [disabled]="submitting()">Process All</button>
                  </td>
                  <td><!-- TODO(ui_text): command_text_not_carried --></td>
                  <td><!-- TODO(ui_text): command_text_not_carried --></td>
                </tr>
              </tbody>
            </table>
            <!-- TODO(ui_text): panel_group_attribute:id -->
      <!-- TODO(widget): p:dataTable bound to inwardReportController.patientEncounters not emitted: table_attributes_unsupported (column:headerText, column:rendered) -->
          </div>
        </div>
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      }
      <!-- TODO(f:ajax event=itemSelect process=&#64;this) bound to institution: ajax_event_unsupported:itemSelect -->
    </form>
  `,
})
export class BhtSummeryLetterComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodForAdmissionOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    admissionType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    institution: [''],
    invoceNo: [''],
  });


  protected enumController: { paymentMethodForAdmission: Record<string, string>[] } = { paymentMethodForAdmission: [] };

  protected inwardReportController: { fromDate: string | null; toDate: string | null; paymentMethod: PaymentMethod | null; invoceNo: string | null; totalVat: number | null; totalVatCalculatedValue: number | null; total: number | null; paid: number | null; creditPaid: number | null } = { fromDate: null, toDate: null, paymentMethod: null, invoceNo: null, totalVat: null, totalVatCalculatedValue: null, total: null, paid: null, creditPaid: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly inwardReportControllerApi: InwardReportControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/inward/bht_summery_letter.xhtml@3441)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/inward/bht_summery_letter.xhtml@15081)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/inward/bht_summery_letter.xhtml@15288)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-bht-summery-letter-xhtml');
    this.inwardReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.inwardReportController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('inwardReportController.fromDate', error); },
    });
    this.inwardReportControllerApi.getToDate().subscribe({
      next: (value) => { this.inwardReportController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('inwardReportController.toDate', error); },
    });
    this.inwardReportControllerApi.getPaymentMethod().subscribe({
      next: (value) => { this.inwardReportController.paymentMethod = value;  },
      error: (error: unknown) => { console.error('inwardReportController.paymentMethod', error); },
    });
    this.enumControllerApi.getPaymentMethodForAdmission().subscribe({
      next: (value) => { this.enumController.paymentMethodForAdmission = value;  },
      error: (error: unknown) => { console.error('enumController.paymentMethodForAdmission', error); },
    });
    this.inwardReportControllerApi.getInvoceNo().subscribe({
      next: (value) => { this.inwardReportController.invoceNo = value; if (value != null) { this.form.patchValue({ invoceNo: value }); } },
      error: (error: unknown) => { console.error('inwardReportController.invoceNo', error); },
    });
    this.inwardReportControllerApi.getTotalVat().subscribe({
      next: (value) => { this.inwardReportController.totalVat = value;  },
      error: (error: unknown) => { console.error('inwardReportController.totalVat', error); },
    });
    this.inwardReportControllerApi.getTotalVatCalculatedValue().subscribe({
      next: (value) => { this.inwardReportController.totalVatCalculatedValue = value;  },
      error: (error: unknown) => { console.error('inwardReportController.totalVatCalculatedValue', error); },
    });
    this.inwardReportControllerApi.getTotal().subscribe({
      next: (value) => { this.inwardReportController.total = value;  },
      error: (error: unknown) => { console.error('inwardReportController.total', error); },
    });
    this.inwardReportControllerApi.getPaid().subscribe({
      next: (value) => { this.inwardReportController.paid = value;  },
      error: (error: unknown) => { console.error('inwardReportController.paid', error); },
    });
    this.inwardReportControllerApi.getCreditPaid().subscribe({
      next: (value) => { this.inwardReportController.creditPaid = value;  },
      error: (error: unknown) => { console.error('inwardReportController.creditPaid', error); },
    });
    this.enumControllerApi.getPaymentMethodForAdmission().subscribe({
      next: (value) => { this.paymentMethodForAdmissionOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paymentMethodForAdmission items', error); },
    });
  }

  protected fillDischargeBookPaymentFinalizedNoChanges(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: inwardReportController.fillDischargeBookPaymentFinalizedNoChanges
    // business logic not yet extracted for fillDischargeBookPaymentFinalizedNoChanges — see eir::uir's module docs
    console.warn("fillDischargeBookPaymentFinalizedNoChanges: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
