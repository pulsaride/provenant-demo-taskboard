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
import { PharmacySaleReportControllerApi } from '../api/pharmacy-sale-report-controller.api';

@Component({
  selector: 'app-pharmacy-report-sale-by-date-detail-payment-method-by-bill-items',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="createSalePaymentMethodDetailBillItems()" data-legacy-body>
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
        <div class="ui-panel noBorder summeryBorder">
          <div class="ui-panel-content">
            <!-- TODO(ui_text): layout_id_not_carried -->
            <table class="ui-panelgrid noPrintButton">
              <tbody>
                <tr>
                  <td class="ui-panelgrid-cell"><label>From Date</label></td>
                  <td class="ui-panelgrid-cell">
                    <!-- TODO(ui_text): label_not_extracted -->
                    <input id="fromDate" type="text" formControlName="fromDate" />
                    <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: navigator, pattern -->
                  </td>
                  <td class="ui-panelgrid-cell"><label>To Date</label></td>
                  <td class="ui-panelgrid-cell">
                    <!-- TODO(ui_text): label_not_extracted -->
                    <input id="toDate" type="text" formControlName="toDate" />
                    <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: navigator, pattern -->
                  </td>
                  <td class="ui-panelgrid-cell"><label>Department</label></td>
                  <td class="ui-panelgrid-cell">
                    <!-- TODO(widget): p:autoComplete bound to department not emitted: widget_attributes_unsupported (rendered) -->
                  </td>
                </tr>
              </tbody>
            </table>
            <table>
              <tbody>
                <tr>
                  <td>
                    <button type="submit" [disabled]="submitting()">Process</button>
                  </td>
                  <td><!-- TODO(ui_text): command_text_not_carried --></td>
                  <td><!-- TODO(ui_text): command_text_not_carried --></td>
                </tr>
              </tbody>
            </table>
            <!-- TODO(ui_text): layout_incomplete_row -->
            <span>{{ displayValues.name }}</span>
            <label>DEPARTMENT SALE REPORT DETAIL</label>
            <label>From Date : </label>
            <span>{{ displayValues.fromDate }}</span>
            <label>To Date</label>
            <span>{{ displayValues.toDate }}</span>
      <!-- TODO(widget): p:dataTable bound to pharmacySaleReportController.billedDetail.datedBills not emitted: table_attributes_unsupported (columnGroup, subTable) -->
      <!-- TODO(widget): p:dataTable bound to pharmacySaleReportController.cancelledDetail.datedBills not emitted: table_attributes_unsupported (columnGroup, subTable) -->
      <!-- TODO(widget): p:dataTable bound to pharmacySaleReportController.refundedDetail.datedBills not emitted: table_attributes_unsupported (columnGroup, subTable) -->
            <table class="ui-panelgrid">
              <!-- TODO(ui_text): layout_id_not_carried -->
              <tbody>
                <tr>
                  <td class="ui-panelgrid-cell"><label>Final Cash Total</label></td>
                  <td class="ui-panelgrid-cell">
                    <span>{{ displayValues.grantCashTotal }}</span>
                  </td>
                </tr>
                <tr>
                  <td class="ui-panelgrid-cell"><label>Final Card Total</label></td>
                  <td class="ui-panelgrid-cell">
                    <span>{{ displayValues.grantCardTotal }}</span>
                  </td>
                </tr>
                <tr>
                  <td class="ui-panelgrid-cell"><label>Final Credit Total</label></td>
                  <td class="ui-panelgrid-cell">
                    <span>{{ displayValues.grantCreditTotal }}</span>
                  </td>
                </tr>
                <tr>
                  <td class="ui-panelgrid-cell"><label>Final Discount Total</label></td>
                  <td class="ui-panelgrid-cell">
                    <span>{{ displayValues.grantDiscount }}</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      }
    </form>
  `,
})
export class PharmacyReportSaleByDateDetailPaymentMethodByBillItemsComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string; fromDate: string; toDate: string; grantCashTotal: number; grantCardTotal: number; grantCreditTotal: number; grantDiscount: number } = { name: '', fromDate: '', toDate: '', grantCashTotal: 0, grantCardTotal: 0, grantCreditTotal: 0, grantDiscount: 0 };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected pharmacySaleReportController: { fromDate: string | null; toDate: string | null; grantCashTotal: number | null; grantCardTotal: number | null; grantCreditTotal: number | null; grantDiscount: number | null } = { fromDate: null, toDate: null, grantCashTotal: null, grantCardTotal: null, grantCreditTotal: null, grantDiscount: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly pharmacySaleReportControllerApi: PharmacySaleReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-pharmacy-report-sale-by-date-detail-payment-method-by-bill-items-xhtml');
    this.pharmacySaleReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.pharmacySaleReportController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('pharmacySaleReportController.fromDate', error); },
    });
    this.pharmacySaleReportControllerApi.getToDate().subscribe({
      next: (value) => { this.pharmacySaleReportController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('pharmacySaleReportController.toDate', error); },
    });
    this.pharmacySaleReportControllerApi.getGrantCashTotal().subscribe({
      next: (value) => { this.pharmacySaleReportController.grantCashTotal = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.grantCashTotal', error); },
    });
    this.pharmacySaleReportControllerApi.getGrantCardTotal().subscribe({
      next: (value) => { this.pharmacySaleReportController.grantCardTotal = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.grantCardTotal', error); },
    });
    this.pharmacySaleReportControllerApi.getGrantCreditTotal().subscribe({
      next: (value) => { this.pharmacySaleReportController.grantCreditTotal = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.grantCreditTotal', error); },
    });
    this.pharmacySaleReportControllerApi.getGrantDiscount().subscribe({
      next: (value) => { this.pharmacySaleReportController.grantDiscount = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.grantDiscount', error); },
    });
  }

  protected createSalePaymentMethodDetailBillItems(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: pharmacySaleReportController.createSalePaymentMethodDetailBillItems
    // business logic not yet extracted for createSalePaymentMethodDetailBillItems — see eir::uir's module docs
    console.warn("createSalePaymentMethodDetailBillItems: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
