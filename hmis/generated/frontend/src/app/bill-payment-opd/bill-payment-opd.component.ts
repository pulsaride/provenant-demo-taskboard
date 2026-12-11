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
import { ConversationContext } from '../api/conversation';
import { BillControllerApi } from '../api/bill-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { PaymentMethod } from '../api/models';

@Component({
  selector: 'app-bill-payment-opd',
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
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="comment" type="text" formControlName="comment" class="p-2 w-100" placeholder="Enter Comment" />
        <button type="button" (click)="saveBillOPDCredit()" [disabled]="submitting()">Pay</button>
        <label class="mx-2">Payment Mode</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="paymentMethod" formControlName="paymentMethod" (change)="ajax_paymentMethod_change()">
          @for (item of paymentMethodsOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <label class="mx-2">Paying Ammount</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="opdPaymentCredit" type="text" formControlName="opdPaymentCredit" class="mx-1 my-2" />
        <label>Bill No :</label>
        <span>{{ displayValues.deptId }}</span>
        <label>Payment Type : </label>
        <span>{{ displayValues.paymentMethod }}</span>
        <label>Total :</label>
        <span>{{ displayValues.total }}</span>
        <label> Total Previous Settlements :</label>
        <label>Due Amount :</label>
        <span>{{ displayValues.balance }}</span>
      <!-- TODO(widget): p:dataTable bound to billSearch.billFees2 not emitted: table_attributes_unsupported (ajax, editable) -->
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <button type="button" (click)="clear()" [disabled]="submitting()">Back</button>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="opdBillPaperType" formControlName="opdBillPaperType">
          <option [ngValue]="null">Please Select Paper Type</option>
          @for (item of paperTypesOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget-attributes): attributes bound to opdBillPaperType not reproduced: class -->
        <span>{{ displayValues.printingName }}</span>
        <span>{{ displayValues.address }}</span>
        <label> /</label>
        <span>{{ displayValues.telephone2 }}</span>
        <span>{{ displayValues.fax }}</span>
        <label>OPD Payment Bill</label>
        <label class="billDetailsFiveFive">Name</label>
        <span>{{ displayValues.nameWithTitle }}</span>
        <label class="billDetailsFiveFive">Bill Date</label>
        <label class="billDetailsFiveFive">:</label>
        <span>{{ displayValues.createdAt }}</span>
        <label class="billDetailsFiveFive">Age</label>
        <span>{{ displayValues.age }}</span>
        <label class="billDetailsFiveFive">Bill Time</label>
        <label class="billDetailsFiveFive">:</label>
        <span>{{ displayValues.createdAt }}</span>
        <label class="billDetailsFiveFive">Gender</label>
        <span>{{ displayValues.sex }}</span>
        <label class="billDetailsFiveFive">Bill No</label>
        <label class="billDetailsFiveFive">:</label>
        <span>{{ displayValues.deptId }}</span>
        <label class="billDetailsFiveFive">Phone</label>
        <span>{{ displayValues.phone }}</span>
        <label class="billDetailsFiveFive">Payment</label>
        <label class="billDetailsFiveFive">:</label>
        <span>{{ displayValues.paymentMethod }}</span>
        <label class="billDetailsFiveFive">Patient ID</label>
        <span>{{ displayValues.idStr }}</span>
        <label class="billDetailsFiveFive">Referred By</label>
        <label class="billDetailsFiveFive">:</label>
        <span>{{ displayValues.nameWithTitle }}</span>
      <!-- TODO(widget): h:dataTable bound to billController.opdBill.referenceBill.billItems not emitted: endpoint_not_available -->
        <label>Total</label>
        <span>{{ displayValues.total }}</span>
        <label>Paying</label>
        <span>{{ displayValues.total }}</span>
        <label>Balance</label>
        <span>{{ displayValues.balance }}</span>
      }
      <!-- TODO(p:ajax event=change listener=#&#123;billController.changeListener()&#125; process=&#64;this update=creditCard cheque slip) bound to paymentMethod: ajax_update_target_static:creditCard -->
      <!-- TODO(p:ajax event=change listener=#&#123;billController.changeListener()&#125; process=&#64;this update=creditCard cheque slip) bound to paymentMethod: ajax_update_target_static:cheque -->
      <!-- TODO(p:ajax event=change listener=#&#123;billController.changeListener()&#125; process=&#64;this update=creditCard cheque slip) bound to paymentMethod: ajax_update_target_static:slip -->
      <!-- TODO(p:ajax event=rowEdit listener=#&#123;billSearch.onEdit&#125;) bound to billSearch.billFees2: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowEditCancel listener=#&#123;billSearch.onEdit&#125;) bound to billSearch.billFees2: ajax_owner_not_emitted -->
    </form>
  `,
})
export class BillPaymentOpdComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly paperTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { deptId: string; paymentMethod: unknown; total: number; balance: number; printingName: string; address: string; telephone2: string; fax: string; nameWithTitle: string; createdAt: string; age: string; sex: unknown; phone: string; idStr: string } = { deptId: '', paymentMethod: null, total: 0, balance: 0, printingName: '', address: '', telephone2: '', fax: '', nameWithTitle: '', createdAt: '', age: '', sex: null, phone: '', idStr: '' };
  protected readonly form = this.fb.nonNullable.group({
    comment: [''],
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    opdPaymentCredit: [0],
    opdBillPaperType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected billController: { comment: string | null; paymentMethod: PaymentMethod | null; opdPaymentCredit: number | null } = { comment: null, paymentMethod: null, opdPaymentCredit: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly billControllerApi: BillControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
  ) {}
  // TODO(nav): outcome "/opd_search_bill_to_pay" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/bill_payment_opd.xhtml@9942)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/bill_payment_opd.xhtml@10224)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-bill-payment-opd-xhtml');
    this.billControllerApi.getComment().subscribe({
      next: (value) => { this.billController.comment = value; if (value != null) { this.form.patchValue({ comment: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('billController.comment', error); },
    });
    this.billControllerApi.getPaymentMethod().subscribe({
      next: (value) => { this.billController.paymentMethod = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('billController.paymentMethod', error); },
    });
    this.billControllerApi.getOpdPaymentCredit().subscribe({
      next: (value) => { this.billController.opdPaymentCredit = value; /* TODO(read): scalar_control_not_proven: billController.opdPaymentCredit */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('billController.opdPaymentCredit', error); },
    });
    this.enumControllerApi.getPaymentMethods$2().subscribe({
      next: (value) => { this.paymentMethodsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethods~2 items', error); },
    });
    this.enumControllerApi.getPaperTypes$2().subscribe({
      next: (value) => { this.paperTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paperTypes~2 items', error); },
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

  protected saveBillOPDCredit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: billController.saveBillOPDCredit
    // business logic not yet extracted for saveBillOPDCredit — see eir::uir's module docs
    console.warn("saveBillOPDCredit: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected clear(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: billController.clear
    // business logic not yet extracted for clear — see eir::uir's module docs
    console.warn("clear: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_paymentMethod_change(): void {
    if (this.form.controls['paymentMethod'].invalid) {
      this.form.controls['paymentMethod'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_needs_form_body for billController.changeListener
  }
}
