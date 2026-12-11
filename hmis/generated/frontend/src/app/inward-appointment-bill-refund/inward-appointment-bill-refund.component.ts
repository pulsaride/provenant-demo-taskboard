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
import { AppointmentRefundControllerApi } from '../api/appointment-refund-controller.api';
import { AppointmentRefundControllerOriginalBillToRefundView } from '../api/models';

@Component({
  selector: 'app-inward-appointment-bill-refund',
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
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <button type="button" (click)="pay()" [disabled]="submitting()">Refund</button>
        <button type="button" (click)="makeNull()" [disabled]="submitting()">Clear</button>
        <label>Bill No</label>
        <label>:</label>
        <span>{{ displayValues.deptId }}</span>
        <label>Bill Net Total</label>
        <label>:</label>
        <span>{{ displayValues.netTotal }}</span>
        <label>Payment Method</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="paymentMethod" formControlName="paymentMethod">
          <option [ngValue]="null">Select Payment Method</option>
          @for (item of paymentMethodsOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget-attributes): attributes bound to paymentMethod not reproduced: autoWidth, class -->
        <label>Amount</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="total" type="text" formControlName="total" class="w-100" />
        <!-- TODO(widget-attributes): attributes bound to total not reproduced: autocomplete, onfocus -->
        <label>Comments</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <textarea id="comments" formControlName="comments" class="w-100" rows="2"></textarea>
      <!-- TODO(widget): call bound to billSearch.navigateToViewBillByAtomicBillTypeByBillId not emitted: endpoint_not_available -->
        <label>Refund Bill No</label>
        <label>:</label>
        <span>{{ displayValues.deptId }}</span>
        <label>Date</label>
        <label>:</label>
        <span>{{ displayValues.billDate }}</span>
        <label>Patient</label>
        <label>:</label>
        <span>{{ displayValues.name }}</span>
        <label>Amount Refunded</label>
        <label>:</label>
        <label>Payment Method</label>
        <label>:</label>
        <span>{{ displayValues.paymentMethod }}</span>
        <label>Comments</label>
        <label>:</label>
        <span>{{ displayValues.comments }}</span>
      }
      <button type="button" routerLink="/inward-search-payment">inward-search-payment</button>
      <!-- TODO(p:ajax event=change process=cmbPs update=pnlPaymentMethodDetails) bound to paymentMethod: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton class=ui-button-info event=action) bound to offset:8702: ajax_owner_not_emitted -->
    </form>
  `,
})
export class InwardAppointmentBillRefundComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { deptId: string; netTotal: number; billDate: string; name: string; paymentMethod: unknown; comments: string } = { deptId: '', netTotal: 0, billDate: '', name: '', paymentMethod: null, comments: '' };
  protected readonly form = this.fb.nonNullable.group({
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    total: [0],
    comments: [''],
  });


  protected appointmentRefundController: { originalBillToRefund: AppointmentRefundControllerOriginalBillToRefundView | null; paymentMethods: Record<string, string>[] } = { originalBillToRefund: null, paymentMethods: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly appointmentRefundControllerApi: AppointmentRefundControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_non_literal_return; action method navigateToViewBillByAtomicBillTypeByBillId(path): argument binding unproven, no call emitted (source: src/main/webapp/inward/inward_appointment_bill_refund.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-inward-appointment-bill-refund-xhtml');
    this.appointmentRefundControllerApi.getOriginalBillToRefund().subscribe({
      next: (value) => { this.appointmentRefundController.originalBillToRefund = value;  },
      error: (error: unknown) => { console.error('appointmentRefundController.originalBillToRefund', error); },
    });
    this.appointmentRefundControllerApi.getPaymentMethods().subscribe({
      next: (value) => { this.appointmentRefundController.paymentMethods = value;  },
      error: (error: unknown) => { console.error('appointmentRefundController.paymentMethods', error); },
    });
    this.appointmentRefundControllerApi.getPaymentMethods().subscribe({
      next: (value) => { this.paymentMethodsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('appointmentRefundController.paymentMethods items', error); },
    });
  }

  protected pay(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: appointmentRefundController.pay
    // business logic not yet extracted for pay — see eir::uir's module docs
    console.warn("pay: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected makeNull(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: appointmentRefundController.makeNull
    // business logic not yet extracted for makeNull — see eir::uir's module docs
    console.warn("makeNull: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
