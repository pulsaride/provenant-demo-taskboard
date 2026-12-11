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
import { InwardStaffPaymentBillControllerApi } from '../api/inward-staff-payment-bill-controller.api';

@Component({
  selector: 'app-inward-professional-payment-discharged-or-notdischarged-print',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="fillDocPayDischargeAndNotDischargeWithBHT()" data-legacy-body>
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
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Search Bills</span></div>
          <div class="ui-panel-content">
            <table>
              <tbody>
                <tr>
                  <td><label>From Date</label></td>
                  <td>
                    <!-- TODO(ui_text): label_not_extracted -->
                    <input id="fromDate" type="text" formControlName="fromDate" />
                    <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, inputStyleClass, navigator, pattern -->
                  </td>
                </tr>
                <tr>
                  <td><label>To Date</label></td>
                  <td>
                    <!-- TODO(ui_text): label_not_extracted -->
                    <input id="toDate" type="text" formControlName="toDate" />
                    <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, inputStyleClass, navigator, pattern -->
                  </td>
                </tr>
              </tbody>
            </table>
            <!-- TODO(ui_text): layout_attributes_unsupported:class -->
            <button type="submit" [disabled]="submitting()">Search</button>
            <!-- TODO(ui_text): command_text_not_carried -->
            <button type="submit" [disabled]="submitting()">Excel </button>
            <!-- TODO(ui_text): command_text_not_carried -->
            <br>
            <br>
      <!-- TODO(widget): p:dataTable bound to inwardStaffPaymentBillController.docPayDischarged not emitted: table_attributes_unsupported (column:headerText, columnGroup) -->
      <!-- TODO(widget): p:dataTable bound to inwardStaffPaymentBillController.docPayNotDischarged not emitted: table_attributes_unsupported (column:headerText, columnGroup) -->
      <!-- TODO(widget): p:dataTable bound to inwardStaffPaymentBillController.billFeeDueDischarged not emitted: table_attributes_unsupported (column:headerText, columnGroup) -->
      <!-- TODO(widget): p:dataTable bound to inwardStaffPaymentBillController.billFeeDueNotDischarged not emitted: table_attributes_unsupported (column:headerText, columnGroup) -->
          </div>
        </div>
        <div class="ui-panel">
          <div class="ui-panel-content">
            <!-- TODO(ui_text): layout_attributes_unsupported:class -->
            <label>Doctor Payment Paid for Discharged Patients</label>
            <span>{{ displayValues.totalDocFeePayDischarged }}</span>
            <label>Doctor Payment Paid for Not Discharged</label>
            <span>{{ displayValues.totalDocFeePayNotDischarged }}</span>
            <label>Doctor Payment Paid Net Total</label>
            <!-- TODO(ui_text): output_label_text_not_carried -->
            <label>Doctor Payment Due Total for Discharged Patients</label>
            <span>{{ displayValues.totalDocFeeDueDischarged }}</span>
            <label>Doctor Payment Due Total for Not Discharged</label>
            <span>{{ displayValues.totalDocFeeDueNotDischarged }}</span>
            <label>Doctor Payment Due Total</label>
            <!-- TODO(ui_text): output_label_text_not_carried -->
            <label>Net Total</label>
            <!-- TODO(ui_text): output_label_text_not_carried -->
          </div>
        </div>
      }
      <button type="button" routerLink="/inward-professional-payment-discharged-or-notdischarged">inward-professional-payment-discharged-or-notdischarged</button>
    </form>
  `,
})
export class InwardProfessionalPaymentDischargedOrNotdischargedPrintComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { totalDocFeePayDischarged: number; totalDocFeePayNotDischarged: number; totalDocFeeDueDischarged: number; totalDocFeeDueNotDischarged: number } = { totalDocFeePayDischarged: 0, totalDocFeePayNotDischarged: 0, totalDocFeeDueDischarged: 0, totalDocFeeDueNotDischarged: 0 };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected inwardStaffPaymentBillController: { fromDate: string | null; toDate: string | null; totalDocFeePayDischarged: number | null; totalDocFeePayNotDischarged: number | null; totalDocFeeDueDischarged: number | null; totalDocFeeDueNotDischarged: number | null } = { fromDate: null, toDate: null, totalDocFeePayDischarged: null, totalDocFeePayNotDischarged: null, totalDocFeeDueDischarged: null, totalDocFeeDueNotDischarged: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly inwardStaffPaymentBillControllerApi: InwardStaffPaymentBillControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/inward/inward_professional_payment_discharged_or_notdischarged_print.xhtml@1855)
  // TODO(nav): outcome "/inward/payment_staff_bill" unresolved: target_view_not_captured (source: src/main/webapp/inward/inward_professional_payment_discharged_or_notdischarged_print.xhtml@11722)
  // TODO(nav): outcome "/inward/payment_staff_bill" unresolved: target_view_not_captured (source: src/main/webapp/inward/inward_professional_payment_discharged_or_notdischarged_print.xhtml@12188)
  // TODO(nav): outcome "/inward/payment_staff_bill" unresolved: target_view_not_captured (source: src/main/webapp/inward/inward_professional_payment_discharged_or_notdischarged_print.xhtml@12700)
  // TODO(nav): outcome "/inward/payment_staff_bill" unresolved: target_view_not_captured (source: src/main/webapp/inward/inward_professional_payment_discharged_or_notdischarged_print.xhtml@13211)
  // TODO(nav): outcome "/inward/payment_staff_bill" unresolved: target_view_not_captured (source: src/main/webapp/inward/inward_professional_payment_discharged_or_notdischarged_print.xhtml@13715)
  // TODO(nav): outcome "/inward/payment_staff_bill" unresolved: target_view_not_captured (source: src/main/webapp/inward/inward_professional_payment_discharged_or_notdischarged_print.xhtml@14238)
  // TODO(nav): outcome "/inward/payment_staff_bill" unresolved: target_view_not_captured (source: src/main/webapp/inward/inward_professional_payment_discharged_or_notdischarged_print.xhtml@14745)
  // TODO(nav): outcome "/inward/payment_staff_bill" unresolved: target_view_not_captured (source: src/main/webapp/inward/inward_professional_payment_discharged_or_notdischarged_print.xhtml@15232)
  // TODO(nav): outcome "/inward/payment_staff_bill" unresolved: target_view_not_captured (source: src/main/webapp/inward/inward_professional_payment_discharged_or_notdischarged_print.xhtml@17822)
  // TODO(nav): outcome "/inward/payment_staff_bill" unresolved: target_view_not_captured (source: src/main/webapp/inward/inward_professional_payment_discharged_or_notdischarged_print.xhtml@18288)
  // TODO(nav): outcome "/inward/payment_staff_bill" unresolved: target_view_not_captured (source: src/main/webapp/inward/inward_professional_payment_discharged_or_notdischarged_print.xhtml@18800)
  // TODO(nav): outcome "/inward/payment_staff_bill" unresolved: target_view_not_captured (source: src/main/webapp/inward/inward_professional_payment_discharged_or_notdischarged_print.xhtml@19311)
  // TODO(nav): outcome "/inward/payment_staff_bill" unresolved: target_view_not_captured (source: src/main/webapp/inward/inward_professional_payment_discharged_or_notdischarged_print.xhtml@19815)
  // TODO(nav): outcome "/inward/payment_staff_bill" unresolved: target_view_not_captured (source: src/main/webapp/inward/inward_professional_payment_discharged_or_notdischarged_print.xhtml@20338)
  // TODO(nav): outcome "/inward/payment_staff_bill" unresolved: target_view_not_captured (source: src/main/webapp/inward/inward_professional_payment_discharged_or_notdischarged_print.xhtml@20845)
  // TODO(nav): outcome "/inward/payment_staff_bill" unresolved: target_view_not_captured (source: src/main/webapp/inward/inward_professional_payment_discharged_or_notdischarged_print.xhtml@21332)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-inward-professional-payment-discharged-or-notdischarged-print-xhtml');
    this.inwardStaffPaymentBillControllerApi.getFromDate().subscribe({
      next: (value) => { this.inwardStaffPaymentBillController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('inwardStaffPaymentBillController.fromDate', error); },
    });
    this.inwardStaffPaymentBillControllerApi.getToDate().subscribe({
      next: (value) => { this.inwardStaffPaymentBillController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('inwardStaffPaymentBillController.toDate', error); },
    });
    this.inwardStaffPaymentBillControllerApi.getTotalDocFeePayDischarged().subscribe({
      next: (value) => { this.inwardStaffPaymentBillController.totalDocFeePayDischarged = value;  },
      error: (error: unknown) => { console.error('inwardStaffPaymentBillController.totalDocFeePayDischarged', error); },
    });
    this.inwardStaffPaymentBillControllerApi.getTotalDocFeePayNotDischarged().subscribe({
      next: (value) => { this.inwardStaffPaymentBillController.totalDocFeePayNotDischarged = value;  },
      error: (error: unknown) => { console.error('inwardStaffPaymentBillController.totalDocFeePayNotDischarged', error); },
    });
    this.inwardStaffPaymentBillControllerApi.getTotalDocFeeDueDischarged().subscribe({
      next: (value) => { this.inwardStaffPaymentBillController.totalDocFeeDueDischarged = value;  },
      error: (error: unknown) => { console.error('inwardStaffPaymentBillController.totalDocFeeDueDischarged', error); },
    });
    this.inwardStaffPaymentBillControllerApi.getTotalDocFeeDueNotDischarged().subscribe({
      next: (value) => { this.inwardStaffPaymentBillController.totalDocFeeDueNotDischarged = value;  },
      error: (error: unknown) => { console.error('inwardStaffPaymentBillController.totalDocFeeDueNotDischarged', error); },
    });
  }

  protected fillDocPayDischargeAndNotDischargeWithBHT(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: inwardStaffPaymentBillController.fillDocPayDischargeAndNotDischargeWithBHT
    // business logic not yet extracted for fillDocPayDischargeAndNotDischargeWithBHT — see eir::uir's module docs
    console.warn("fillDocPayDischargeAndNotDischargeWithBHT: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
