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
import { SupplierPaymentControllerApi } from '../api/supplier-payment-controller.api';

@Component({
  selector: 'app-search-dealor-payment-pharmacy',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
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
        <div class="ui-panel">
          <div class="ui-panel-titlebar"><span class="ui-panel-title"><label class="mx-4">Supplier Payment Approve</label><!-- TODO(ui_text): command_text_not_carried --></span></div>
          <div class="ui-panel-content">
            <div class="row">
              <div class="col-2">
                <label>From Date</label>
                <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven (inputStyleClass, showTime) -->
                <label>To Date</label>
                <!-- TODO(widget): p:datePicker bound to toDate not emitted: widget_type_unproven (inputStyleClass, showTime) -->
                <button type="button" (click)="fillPharmacySupplierPayment()" [disabled]="submitting()">List Pharmacy Payment to Settle</button>
                <button type="button" (click)="fillStoreSupplierPayment()" [disabled]="submitting()">List Store Payments to Settle</button>
                <button type="button" (click)="fillAllSupplierPayment()" [disabled]="submitting()">List All Payments to Settle</button>
                <label>Cheque From Date</label>
                <!-- TODO(widget): p:datePicker bound to chequeFromDate not emitted: widget_type_unproven (inputStyleClass, showTime) -->
                <label>Cheque To Date</label>
                <!-- TODO(widget): p:datePicker bound to chequeToDate not emitted: widget_type_unproven (inputStyleClass, showTime) -->
                <label>Distributor Name</label>
                <!-- TODO(widget): p:autoComplete bound to toInstitution not emitted: entity_converter_not_proven:converter_attribute (converter) -->
                <label>Check No</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="chequeNo" type="text" formControlName="chequeNo" class="w-100" />
                <!-- TODO(widget-attributes): attributes bound to chequeNo not reproduced: autocomplete -->
                <label>Bank</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <select id="bank" formControlName="bank" (change)="ajax_bank_valueChange()">
                  <!-- TODO(options): not emitted: item_attributes_unsupported -->
                  @for (item of banksOptions(); track $index) {
                    <option [ngValue]="item.value">{{ item.label }}</option>
                  }
                </select>
                <!-- TODO(widget-attributes): attributes bound to bank not reproduced: child:p:tooltip, class -->
                <!-- TODO(ui_text): tooltip_target_unresolved -->
              </div>
              <div class="col-10">
      <!-- TODO(widget): p:dataTable bound to supplierPaymentController.bills not emitted: table_attributes_unsupported (column:sortBy) -->
              </div>
            </div>
          </div>
        </div>
      }
      <button type="button" routerLink="/dealor-due-pharmacy">dealor-due-pharmacy</button>
      <button type="button" routerLink="/reprint-bill-dealor">reprint-bill-dealor</button>
      <!-- TODO(p:commandButton class=ui-button- event=action) bound to offset:868: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=itemSelect process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;exDItem&#39;,view).clientId&#125;) bound to supplierPaymentController.toInstitution: ajax_owner_not_emitted -->
    </form>
  `,
})
export class SearchDealorPaymentPharmacyComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly banksOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    chequeNo: [''],
    bank: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected supplierPaymentController: { fromDate: string | null; toDate: string | null; chequeFromDate: string | null; chequeToDate: string | null; chequeNo: string | null; netTotal: number | null } = { fromDate: null, toDate: null, chequeFromDate: null, chequeToDate: null, chequeNo: null, netTotal: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly supplierPaymentControllerApi: SupplierPaymentControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-dealer-payment-search-dealor-payment-pharmacy-xhtml');
    this.supplierPaymentControllerApi.getFromDate().subscribe({
      next: (value) => { this.supplierPaymentController.fromDate = value; /* TODO(read): scalar_control_not_proven: supplierPaymentController.fromDate */ },
      error: (error: unknown) => { console.error('supplierPaymentController.fromDate', error); },
    });
    this.supplierPaymentControllerApi.getToDate().subscribe({
      next: (value) => { this.supplierPaymentController.toDate = value; /* TODO(read): scalar_control_not_proven: supplierPaymentController.toDate */ },
      error: (error: unknown) => { console.error('supplierPaymentController.toDate', error); },
    });
    this.supplierPaymentControllerApi.getChequeFromDate().subscribe({
      next: (value) => { this.supplierPaymentController.chequeFromDate = value; /* TODO(read): scalar_control_not_proven: supplierPaymentController.chequeFromDate */ },
      error: (error: unknown) => { console.error('supplierPaymentController.chequeFromDate', error); },
    });
    this.supplierPaymentControllerApi.getChequeToDate().subscribe({
      next: (value) => { this.supplierPaymentController.chequeToDate = value; /* TODO(read): scalar_control_not_proven: supplierPaymentController.chequeToDate */ },
      error: (error: unknown) => { console.error('supplierPaymentController.chequeToDate', error); },
    });
    this.supplierPaymentControllerApi.getChequeNo().subscribe({
      next: (value) => { this.supplierPaymentController.chequeNo = value; if (value != null) { this.form.patchValue({ chequeNo: value }); } },
      error: (error: unknown) => { console.error('supplierPaymentController.chequeNo', error); },
    });
    this.supplierPaymentControllerApi.getNetTotal().subscribe({
      next: (value) => { this.supplierPaymentController.netTotal = value;  },
      error: (error: unknown) => { console.error('supplierPaymentController.netTotal', error); },
    });
  }

  protected fillPharmacySupplierPayment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:chequeFromDate:widget_type_unproven: supplierPaymentController.fillPharmacySupplierPayment
    // business logic not yet extracted for fillPharmacySupplierPayment — see eir::uir's module docs
    console.warn("fillPharmacySupplierPayment: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected fillStoreSupplierPayment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:chequeFromDate:widget_type_unproven: supplierPaymentController.fillStoreSupplierPayment
    // business logic not yet extracted for fillStoreSupplierPayment — see eir::uir's module docs
    console.warn("fillStoreSupplierPayment: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected fillAllSupplierPayment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:chequeFromDate:widget_type_unproven: supplierPaymentController.fillAllSupplierPayment
    // business logic not yet extracted for fillAllSupplierPayment — see eir::uir's module docs
    console.warn("fillAllSupplierPayment: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_bank_valueChange(): void {
    if (this.form.controls['bank'].invalid) {
      this.form.controls['bank'].markAsTouched();
      return;
    }
  }
}
