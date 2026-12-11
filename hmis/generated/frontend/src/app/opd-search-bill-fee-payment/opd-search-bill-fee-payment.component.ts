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
import { OpdPreBillControllerApi } from '../api/opd-pre-bill-controller.api';
import { OpdPreBillControllerSearchKeywordView } from '../api/models';

@Component({
  selector: 'app-opd-search-bill-fee-payment',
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
        <!-- TODO(ui_text): layout_attributes_unsupported:header -->
        <div class="row">
          <div class="col-md-2">
            <label>From Date</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="fromDate" type="text" formControlName="fromDate" />
            <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, inputStyleClass, navigator, pattern -->
            <label>To Date</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="toDate" type="text" formControlName="toDate" />
            <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, inputStyleClass, navigator, pattern -->
            <div class="d-grid gap-2 my-2">
              <button type="button" (click)="createBillFeePayments()" [disabled]="submitting()">Search</button>
              <button type="button" (click)="clearPreBillSearchData()" [disabled]="submitting()">Clear </button>
            </div>
            <!-- TODO(ui_text): panel_group_attribute:id -->
            <label>Bill No</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="billNo" type="text" formControlName="billNo" class="w-100" />
            <!-- TODO(widget-attributes): attributes bound to billNo not reproduced: autocomplete -->
            <label>Billed By</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="patientName" type="text" formControlName="patientName" class="form-control my-1" />
            <!-- TODO(widget-attributes): attributes bound to patientName not reproduced: autocomplete -->
            <label>Balance</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="total" type="text" formControlName="total" class="form-control my-1" />
            <!-- TODO(widget-attributes): attributes bound to total not reproduced: autocomplete -->
            <label>Net Total</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="netTotal" type="text" formControlName="netTotal" class="form-control" />
            <!-- TODO(widget-attributes): attributes bound to netTotal not reproduced: autocomplete -->
          </div>
          <div class="col-md-10">
      <!-- TODO(widget): p:dataTable bound to opdPreBillController.billFeePayments not emitted: endpoint_not_available -->
          </div>
        </div>
      }
      <!-- TODO(p:commandButton class=w-100 mt-1 mb-2 ui-button-warning event=action process=btnClear update=searchKeyword) bound to opdPreBillController.clearPreBillSearchData: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class OpdSearchBillFeePaymentComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    billNo: [''],
    patientName: [''],
    total: [''],
    netTotal: [''],
  });


  protected opdPreBillController: { fromDate: string | null; toDate: string | null; searchKeyword: OpdPreBillControllerSearchKeywordView | null } = { fromDate: null, toDate: null, searchKeyword: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly opdPreBillControllerApi: OpdPreBillControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-opd-search-bill-fee-payment-xhtml');
    this.opdPreBillControllerApi.getFromDate().subscribe({
      next: (value) => { this.opdPreBillController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('opdPreBillController.fromDate', error); },
    });
    this.opdPreBillControllerApi.getToDate().subscribe({
      next: (value) => { this.opdPreBillController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('opdPreBillController.toDate', error); },
    });
    this.opdPreBillControllerApi.getSearchKeyword().subscribe({
      next: (value) => { this.opdPreBillController.searchKeyword = value;  },
      error: (error: unknown) => { console.error('opdPreBillController.searchKeyword', error); },
    });
  }

  protected createBillFeePayments(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): control_condition_not_proven: bean_not_admitted: opdPreBillController.createBillFeePayments
    // business logic not yet extracted for createBillFeePayments — see eir::uir's module docs
    console.warn("createBillFeePayments: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected clearPreBillSearchData(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): control_condition_not_proven: bean_not_admitted: opdPreBillController.clearPreBillSearchData
    // business logic not yet extracted for clearPreBillSearchData — see eir::uir's module docs
    console.warn("clearPreBillSearchData: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
