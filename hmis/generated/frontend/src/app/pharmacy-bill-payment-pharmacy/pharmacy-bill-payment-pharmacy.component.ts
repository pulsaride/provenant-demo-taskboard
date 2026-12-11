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
import { BillControllerApi } from '../api/bill-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { BillControllerClearPharmacyRequest, BillControllerSaveBillPharmacyCreditRequest, PaymentMethod } from '../api/models';

@Component({
  selector: 'app-pharmacy-bill-payment-pharmacy',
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
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <button type="button" (click)="clearPharmacy()" [disabled]="submitting()">Back To Search</button>
        <label>Patient ​Name:</label>
        <span>{{ displayValues.name }}</span>
        <label>Address</label>
        <span>{{ displayValues.address }}</span>
        <label>Phone</label>
        <span>{{ displayValues.phone }}</span>
        <label>Bill No :</label>
        <span>{{ displayValues.deptId }}</span>
        <label>Payment Type : </label>
        <span>{{ displayValues.paymentMethod }}</span>
        <label>Total :</label>
        <span>{{ displayValues.netTotal }}</span>
        <label> Total Previous Settlements :</label>
        <span>{{ displayValues.paidAmount }}</span>
        <label>Due Amount :</label>
        <label>Payment Methord</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="paymentMethod" formControlName="paymentMethod" (change)="ajax_paymentMethod_change()">
          @for (item of paymentMethodsOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="comment" type="text" formControlName="comment" />
        <label>Paying Ammount</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="opdPaymentCredit" type="text" formControlName="opdPaymentCredit" />
        <button type="button" (click)="saveBillPharmacyCredit()" [disabled]="submitting()">Pay</button>
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <button type="button" (click)="clearPharmacy()" [disabled]="submitting()">New Bill</button>
      }
      <button type="button" routerLink="/pharmacy-search-bill-to-pay">pharmacy-search-bill-to-pay</button>
      <!-- TODO(p:ajax event=change listener=#&#123;billController.changeListener()&#125; process=&#64;this update=creditCard cheque slip) bound to paymentMethod: ajax_update_target_static:creditCard -->
      <!-- TODO(p:ajax event=change listener=#&#123;billController.changeListener()&#125; process=&#64;this update=creditCard cheque slip) bound to paymentMethod: ajax_update_target_static:cheque -->
      <!-- TODO(p:ajax event=change listener=#&#123;billController.changeListener()&#125; process=&#64;this update=creditCard cheque slip) bound to paymentMethod: ajax_update_target_static:slip -->
    </form>
  `,
})
export class PharmacyBillPaymentPharmacyComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string; address: string; phone: string; deptId: string; paymentMethod: unknown; netTotal: number; paidAmount: number } = { name: '', address: '', phone: '', deptId: '', paymentMethod: null, netTotal: 0, paidAmount: 0 };
  protected readonly form = this.fb.nonNullable.group({
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    comment: [''],
    opdPaymentCredit: [0],
  });


  protected billController: { paymentMethod: PaymentMethod | null; comment: string | null; opdPaymentCredit: number | null } = { paymentMethod: null, comment: null, opdPaymentCredit: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly billControllerApi: BillControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/credit/pharmacy_bill_payment_pharmacy.xhtml@6329)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-credit-pharmacy-bill-payment-pharmacy-xhtml');
    this.billControllerApi.getPaymentMethod().subscribe({
      next: (value) => { this.billController.paymentMethod = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('billController.paymentMethod', error); },
    });
    this.billControllerApi.getComment().subscribe({
      next: (value) => { this.billController.comment = value; if (value != null) { this.form.patchValue({ comment: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('billController.comment', error); },
    });
    this.billControllerApi.getOpdPaymentCredit().subscribe({
      next: (value) => { this.billController.opdPaymentCredit = value; /* TODO(read): scalar_control_not_proven: billController.opdPaymentCredit */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('billController.opdPaymentCredit', error); },
    });
    this.enumControllerApi.getPaymentMethods$2().subscribe({
      next: (value) => { this.paymentMethodsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethods~2 items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('paymentMethod', this.paymentMethodsOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected clearPharmacy(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { comment: this.form.getRawValue().comment, opdPaymentCredit: this.form.getRawValue().opdPaymentCredit, paymentMethod: this.form.getRawValue().paymentMethod } as unknown as BillControllerClearPharmacyRequest;
    this.billControllerApi.clearPharmacy(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('clearPharmacy', error);
        this.submitting.set(false);
      },
    });
  }

  protected saveBillPharmacyCredit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { comment: this.form.getRawValue().comment, opdPaymentCredit: this.form.getRawValue().opdPaymentCredit, paymentMethod: this.form.getRawValue().paymentMethod } as unknown as BillControllerSaveBillPharmacyCreditRequest;
    this.billControllerApi.saveBillPharmacyCredit(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('saveBillPharmacyCredit', error);
        this.submitting.set(false);
      },
    });
  }

  protected ajax_paymentMethod_change(): void {
    if (this.form.controls['paymentMethod'].invalid) {
      this.form.controls['paymentMethod'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_needs_form_body for billController.changeListener
  }
}
