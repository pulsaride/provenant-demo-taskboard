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

@Component({
  selector: 'app-staff-credit-settle',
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
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <button type="button" (click)="settleStaffCredit()" [disabled]="submitting()">Settle</button>
        <button type="button" (click)="createNewSettleBill()" [disabled]="submitting()">New Bill</button>
        <!-- TODO(widget): p:autoComplete bound to currentStaff not emitted: entity_converter_not_proven:source_shape -->
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="paymentMethod" formControlName="paymentMethod">
          <option [ngValue]="null">Select Payment Method</option>
          @for (item of paymentMethodsForStaffCreditSettleOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="netTotal" type="text" formControlName="netTotal" />
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="comments" type="text" formControlName="comments" />
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <button type="button" (click)="createNewSettleBill()" [disabled]="submitting()">New Bill</button>
      <!-- TODO(widget): output bound to staffPaymentBillController.current.department.printingName not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to staffPaymentBillController.current.department.address not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to staffPaymentBillController.current.department.telephone1 not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to staffPaymentBillController.current.department.email not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to staffPaymentBillController.current.staff.person.nameWithTitle not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to staffPaymentBillController.current.staff.person.sex not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to staffPaymentBillController.current.staff.person.phone not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to staffPaymentBillController.current.staff.person.address not emitted: endpoint_not_available -->
        <!-- TODO(widget): p:barcode bound to idStr not emitted: widget_not_proven -->
      <!-- TODO(widget): output bound to staffPaymentBillController.current.netTotal not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to staffPaymentBillController.current.paymentMethod not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to staffPaymentBillController.current.creater.webUserPerson.name not emitted: endpoint_not_available -->
      }
      <!-- TODO(p:ajax event=change process=cmbPs update=creditCard cheque slip) bound to paymentMethod: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class StaffCreditSettleComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsForStaffCreditSettleOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    netTotal: [0],
    comments: [''],
  });


  protected enumController: { paymentMethodsForStaffCreditSettle: Record<string, string>[] } = { paymentMethodsForStaffCreditSettle: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly enumControllerApi: EnumControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-payments-staff-credit-settle-xhtml');
    this.enumControllerApi.getPaymentMethodsForStaffCreditSettle().subscribe({
      next: (value) => { this.enumController.paymentMethodsForStaffCreditSettle = value;  },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForStaffCreditSettle', error); },
    });
    this.enumControllerApi.getPaymentMethodsForStaffCreditSettle().subscribe({
      next: (value) => { this.paymentMethodsForStaffCreditSettleOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForStaffCreditSettle items', error); },
    });
  }

  protected settleStaffCredit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: staffPaymentBillController.settleStaffCredit
    // business logic not yet extracted for settleStaffCredit — see eir::uir's module docs
    console.warn("settleStaffCredit: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createNewSettleBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: staffPaymentBillController.createNewSettleBill
    // business logic not yet extracted for createNewSettleBill — see eir::uir's module docs
    console.warn("createNewSettleBill: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
