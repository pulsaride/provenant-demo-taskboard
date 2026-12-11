import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { DrawerAdjustmentControllerApi } from '../api/drawer-adjustment-controller.api';
import { PaymentMethod } from '../api/models';

@Component({
  selector: 'app-drawer-adjustment-admin',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="applyDirectAdjustment()" data-legacy-body>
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
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <label>Target User *</label>
        <!-- TODO(widget): p:autoComplete bound to targetDrawerUser not emitted: entity_converter_not_proven:source_shape -->
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="paymentMethod" formControlName="paymentMethod">
          <!-- TODO(options): not emitted: item_attributes_unsupported -->
          <option value="Cash">Cash</option>
          <option value="Card">Card</option>
          <option value="Cheque">Cheque</option>
          <option value="Slip">Slip</option>
          <option value="ewallet">E-Wallet</option>
          <option value="Credit">Credit</option>
          <option value="Staff">Staff</option>
          <option value="Staff_Welfare">Staff Welfare</option>
          <option value="Voucher">Voucher</option>
          <option value="IOU">IOU</option>
          <option value="Agent">Agent</option>
          <option value="PatientDeposit">Patient Deposit</option>
          <option value="PatientPoints">Patient Points</option>
          <option value="OnlineSettlement">Online Settlement</option>
          <option value="None">None</option>
        </select>
        <!-- TODO(widget-attributes): attributes bound to paymentMethod not reproduced: class, validation_message:requiredMessage -->
        <!-- TODO(widget): p:inputText bound to adjustmentDelta not emitted: converter_number_unsupported (child:f:convertNumber) -->
        <!-- TODO(ui_text): label_not_extracted -->
        <textarea id="reason" formControlName="reason" class="w-100" placeholder="Reason for adjustment" rows="3"></textarea>
        <!-- TODO(widget-attributes): attributes bound to reason not reproduced: validation_message:requiredMessage -->
        <button type="submit" [disabled]="submitting()">Apply Adjustment</button>
      }
      <button type="button" routerLink="/webapp-cashier-index">webapp-cashier-index</button>
    </form>
  `,
})
export class DrawerAdjustmentAdminComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    paymentMethod: [null, [Validators.required]], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    reason: ['', [Validators.required]],
  });


  protected drawerAdjustmentController: { paymentMethod: PaymentMethod | null; adjustmentDelta: number | null; reason: string | null } = { paymentMethod: null, adjustmentDelta: null, reason: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly drawerAdjustmentControllerApi: DrawerAdjustmentControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-cashier-drawer-adjustment-admin-xhtml');
    this.drawerAdjustmentControllerApi.getPaymentMethod().subscribe({
      next: (value) => { this.drawerAdjustmentController.paymentMethod = value;  },
      error: (error: unknown) => { console.error('drawerAdjustmentController.paymentMethod', error); },
    });
    this.drawerAdjustmentControllerApi.getAdjustmentDelta().subscribe({
      next: (value) => { this.drawerAdjustmentController.adjustmentDelta = value; /* TODO(read): scalar_control_not_proven: drawerAdjustmentController.adjustmentDelta */ },
      error: (error: unknown) => { console.error('drawerAdjustmentController.adjustmentDelta', error); },
    });
    this.drawerAdjustmentControllerApi.getReason().subscribe({
      next: (value) => { this.drawerAdjustmentController.reason = value; if (value != null) { this.form.patchValue({ reason: value }); } },
      error: (error: unknown) => { console.error('drawerAdjustmentController.reason', error); },
    });
  }

  protected applyDirectAdjustment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: drawerAdjustmentController.applyDirectAdjustment
    // business logic not yet extracted for applyDirectAdjustment — see eir::uir's module docs
    console.warn("applyDirectAdjustment: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/cashier/drawer_adjustment_admin.xhtml)
    this.submitting.set(false);
  }
}
