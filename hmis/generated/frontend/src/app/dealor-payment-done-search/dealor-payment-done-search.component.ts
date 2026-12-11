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
import { BillSearchApi } from '../api/bill-search.api';
import { SupplierPaymentControllerApi } from '../api/supplier-payment-controller.api';
import { BillSearchSearchKeywordView } from '../api/models';

@Component({
  selector: 'app-dealor-payment-done-search',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="fillDealorPaymentDone()" data-legacy-body>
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
          <div class="ui-panel-titlebar"><span class="ui-panel-title"><label class="mx-4">Supplier Payment Done Search</label><!-- TODO(ui_text): command_text_not_carried --></span></div>
          <div class="ui-panel-content">
            <div class="row">
              <div class="col-2">
                <label>From Date</label>
                <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven (inputStyleClass, showTime) -->
                <label>To Date</label>
                <!-- TODO(widget): p:datePicker bound to toDate not emitted: widget_type_unproven (inputStyleClass, showTime) -->
                <button type="submit" [disabled]="submitting()">List Pharmacy Dealor Payment Done</button>
                <label>Bill No</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="billNo" type="text" formControlName="billNo" class="w-100" />
                <!-- TODO(widget-attributes): attributes bound to billNo not reproduced: autocomplete -->
                <label>Distributor Name</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="toInstitution" type="text" formControlName="toInstitution" class="w-100" />
                <!-- TODO(widget-attributes): attributes bound to toInstitution not reproduced: autocomplete -->
                <label>Net Total</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="netTotal" type="text" formControlName="netTotal" class="w-100" />
                <!-- TODO(widget-attributes): attributes bound to netTotal not reproduced: autocomplete -->
                <label>Bank</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="bank" type="text" formControlName="bank" class="w-100" />
                <!-- TODO(widget-attributes): attributes bound to bank not reproduced: autocomplete -->
                <label>Check No</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="number" type="text" formControlName="number" />
                <!-- TODO(widget-attributes): attributes bound to number not reproduced: autocomplete -->
              </div>
              <div class="col-10">
      <!-- TODO(widget): p:dataTable bound to supplierPaymentController.bills not emitted: table_attributes_unsupported (column:sortBy) -->
              </div>
            </div>
          </div>
        </div>
      }
      <!-- TODO(p:commandButton class=ui-button- event=action) bound to offset:872: ajax_owner_not_emitted -->
    </form>
  `,
})
export class DealorPaymentDoneSearchComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    billNo: [''],
    toInstitution: [''],
    netTotal: [''],
    bank: [''],
    number: [''],
  });


  protected billSearch: { searchKeyword: BillSearchSearchKeywordView | null } = { searchKeyword: null };

  protected supplierPaymentController: { fromDate: string | null; toDate: string | null; netTotal: number | null } = { fromDate: null, toDate: null, netTotal: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly billSearchApi: BillSearchApi,
    private readonly supplierPaymentControllerApi: SupplierPaymentControllerApi,
  ) {}
  // TODO(nav): outcome "/dealerPayment/dealor_due_pharmacy?faces-redirect=true" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/dealerPayment/dealor_payment_done_search.xhtml@872)
  // TODO(nav): outcome "reprint_bill_dealor" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/dealerPayment/dealor_payment_done_search.xhtml@6010)
  // TODO(nav): outcome "reprint_bill_dealor" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/dealerPayment/dealor_payment_done_search.xhtml@6394)
  // TODO(nav): outcome "reprint_bill_dealor" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/dealerPayment/dealor_payment_done_search.xhtml@6864)
  // TODO(nav): outcome "reprint_bill_dealor" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/dealerPayment/dealor_payment_done_search.xhtml@15876)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-dealer-payment-dealor-payment-done-search-xhtml');
    this.supplierPaymentControllerApi.getFromDate().subscribe({
      next: (value) => { this.supplierPaymentController.fromDate = value; /* TODO(read): scalar_control_not_proven: supplierPaymentController.fromDate */ },
      error: (error: unknown) => { console.error('supplierPaymentController.fromDate', error); },
    });
    this.supplierPaymentControllerApi.getToDate().subscribe({
      next: (value) => { this.supplierPaymentController.toDate = value; /* TODO(read): scalar_control_not_proven: supplierPaymentController.toDate */ },
      error: (error: unknown) => { console.error('supplierPaymentController.toDate', error); },
    });
    this.billSearchApi.getSearchKeyword().subscribe({
      next: (value) => { this.billSearch.searchKeyword = value; if (value) { this.form.patchValue(value as unknown as typeof this.form.value); } },
      error: (error: unknown) => { console.error('billSearch.searchKeyword', error); },
    });
    this.supplierPaymentControllerApi.getNetTotal().subscribe({
      next: (value) => { this.supplierPaymentController.netTotal = value;  },
      error: (error: unknown) => { console.error('supplierPaymentController.netTotal', error); },
    });
  }

  protected fillDealorPaymentDone(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: supplierPaymentController.fillDealorPaymentDone
    // business logic not yet extracted for fillDealorPaymentDone — see eir::uir's module docs
    console.warn("fillDealorPaymentDone: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
