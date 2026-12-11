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
import { AdmissionControllerApi } from '../api/admission-controller.api';
import { InwardSearchApi } from '../api/inward-search.api';
import { InwardSearchCancelDepositBillPaymentRequest, InwardSearchRefillPaymentDetailRequest, PaymentMethod } from '../api/models';

@Component({
  selector: 'app-inward-deposit-cancel-bill-payment',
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
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:content -->
      <button type="button" (click)="navigateToAdmissionProfilePage()" [disabled]="submitting()">Inpatient Dashboard</button>
      <!-- TODO(widget): f:setPropertyActionListener bound to patientEncounter not emitted: widget_not_proven -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentMethod" formControlName="paymentMethod">
        <option [ngValue]="null">Select Payment Method</option>
        @for (item of inwardDepositCancelationPaymentMethodsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <button type="button" (click)="refillPaymentDetail()" [disabled]="submitting()">refillPaymentDetail</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="comment" type="text" formControlName="comment" placeholder="Enter a cancellation reason" />
      <!-- TODO(widget-attributes): attributes bound to comment not reproduced: title -->
      <button type="button" (click)="cancelDepositBillPayment()" [disabled]="submitting()">Cancel Payment Bill</button>
      <label class="fw-bold">Patient Name:</label>
      <span>{{ displayValues.nameWithTitle }}</span>
      <label class="fw-bold">Bht No:</label>
      <span>{{ displayValues.bhtNo }}</span>
      <label class="fw-bold">Age:</label>
      <span>{{ displayValues.age }}</span>
      <label class="fw-bold">Sex:</label>
      <span>{{ displayValues.sex }}</span>
      <label class="fw-bold">Phone:</label>
      <span>{{ displayValues.phone }}</span>
      <label class="fw-bold">Bill No:</label>
      <span>{{ displayValues.deptId }}</span>
      <label class="fw-bold">Total:</label>
      <span>{{ displayValues.total }}</span>
      <label class="fw-bold">Discount:</label>
      <span>{{ displayValues.discount }}</span>
      <label class="fw-bold">Net Total:</label>
      <span>{{ displayValues.netTotal }}</span>
      <!-- TODO(widget): output bound to inwardSearch.bill.paymentMethod not emitted: endpoint_not_available -->
      <button type="button" (click)="navigateToAdmissionProfilePage()" [disabled]="submitting()">Inpatient Dashboard</button>
      <!-- TODO(widget): f:setPropertyActionListener bound to patientEncounter not emitted: widget_not_proven -->
      <dialog id="dlg_inwardPaymentConfigDialog">
        <header>Inward Payment Bill Printer Configuration</header>
        <div class="card config-section">
          <div class="card-header"><i class="fas fa-file-alt me-2"></i> Paper Format Settings </div>
          <div class="card-body">
            <div class="mb-3">
              <label for="inwardPaymentPosPaper" class="ms-2">POS Paper</label>
              <input id="inwardPaymentPosPaper" type="checkbox" formControlName="inwardPaymentPosPaper" />
            </div>
            <div class="mb-3">
              <label for="inwardPaymentFiveFivePaper" class="ms-2">5×5 Paper</label>
              <input id="inwardPaymentFiveFivePaper" type="checkbox" formControlName="inwardPaymentFiveFivePaper" />
            </div>
            <div class="mb-3">
              <label for="inwardPaymentFiveFiveCustom3Paper" class="ms-2">5×5 Custom 3 Paper</label>
              <input id="inwardPaymentFiveFiveCustom3Paper" type="checkbox" formControlName="inwardPaymentFiveFiveCustom3Paper" />
            </div>
            <div class="mb-3">
              <label for="inwardPaymentA4Paper" class="ms-2">A4 Paper</label>
              <input id="inwardPaymentA4Paper" type="checkbox" formControlName="inwardPaymentA4Paper" />
            </div>
          </div>
        </div>
        <div class="d-flex gap-2 mt-3">
          <button type="button" (click)="saveInwardPaymentConfig()" [disabled]="submitting()">Apply &amp; Close</button>
          <!-- TODO(ui_text): command_text_not_carried -->
        </div>
        <button type="button" (click)="hide_inwardPaymentConfigDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:closeOnEscape -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <button type="button" routerLink="/inward-reprint-bill-payment">inward-reprint-bill-payment</button>
      <button type="button" routerLink="/inward-search-payment">inward-search-payment</button>
      <!-- TODO(p:ajax event=change listener=#&#123;inwardSearch.listnerForPaymentMethodChange(inwardSearch.bill)&#125; process=cmbPs update=paymentDetails :#&#123;p:resolveFirstComponentWithId(&#39;updateData&#39;,view).clientId&#125;) bound to paymentMethod: ajax_listener_unresolved -->
      <!-- TODO(p:commandButton class=ui-button-warning  event=action process=&#64;this update=paymentDetails) bound to inwardSearch.refillPaymentDetail: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;inwardPaymentConfigDialog&#39;).show();) bound to offset:17983: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=open listener=#&#123;pharmacyConfigController.loadCurrentConfig&#125; update=inwardPaymentConfigForm) bound to offset:23359: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;inwardPaymentConfigDialog&#39;).hide(); return false;) bound to offset:26184: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;inwardPaymentConfigDialog&#39;).hide(); return false;) bound to offset:26184: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class InwardDepositCancelBillPaymentComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly inwardDepositCancelationPaymentMethodsOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { nameWithTitle: string; bhtNo: string; age: string; sex: unknown; phone: string; deptId: string; total: number; discount: number; netTotal: number } = { nameWithTitle: '', bhtNo: '', age: '', sex: null, phone: '', deptId: '', total: 0, discount: 0, netTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    paymentMethod: [null, [Validators.required]], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    comment: [''],
    inwardPaymentPosPaper: [false],
    inwardPaymentFiveFivePaper: [false],
    inwardPaymentFiveFiveCustom3Paper: [false],
    inwardPaymentA4Paper: [false],
  });


  protected inwardSearch: { paymentMethod: PaymentMethod | null; inwardDepositCancelationPaymentMethods: Record<string, string>[]; comment: string | null } = { paymentMethod: null, inwardDepositCancelationPaymentMethods: [], comment: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly admissionControllerApi: AdmissionControllerApi,
    private readonly inwardSearchApi: InwardSearchApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-inward-deposit-cancel-bill-payment-xhtml');
    this.inwardSearchApi.getPaymentMethod().subscribe({
      next: (value) => { this.inwardSearch.paymentMethod = value;  },
      error: (error: unknown) => { console.error('inwardSearch.paymentMethod', error); },
    });
    this.inwardSearchApi.getInwardDepositCancelationPaymentMethods().subscribe({
      next: (value) => { this.inwardSearch.inwardDepositCancelationPaymentMethods = value;  },
      error: (error: unknown) => { console.error('inwardSearch.inwardDepositCancelationPaymentMethods', error); },
    });
    this.inwardSearchApi.getComment().subscribe({
      next: (value) => { this.inwardSearch.comment = value; if (value != null) { this.form.patchValue({ comment: value }); } },
      error: (error: unknown) => { console.error('inwardSearch.comment', error); },
    });
    this.inwardSearchApi.getInwardDepositCancelationPaymentMethods().subscribe({
      next: (value) => { this.inwardDepositCancelationPaymentMethodsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('inwardSearch.inwardDepositCancelationPaymentMethods items', error); },
    });
  }

  protected navigateToAdmissionProfilePage(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_deposit_cancel_bill_payment.xhtml)
    this.admissionControllerApi.navigateToAdmissionProfilePage().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAdmissionProfilePage', error);
        this.submitting.set(false);
      },
    });
  }

  protected refillPaymentDetail(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { comment: this.form.getRawValue().comment, paymentMethod: this.form.getRawValue().paymentMethod } as unknown as InwardSearchRefillPaymentDetailRequest;
    this.inwardSearchApi.refillPaymentDetail(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('refillPaymentDetail', error);
        this.submitting.set(false);
      },
    });
  }

  protected cancelDepositBillPayment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { comment: this.form.getRawValue().comment, paymentMethod: this.form.getRawValue().paymentMethod } as unknown as InwardSearchCancelDepositBillPaymentRequest;
    this.inwardSearchApi.cancelDepositBillPayment(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('cancelDepositBillPayment', error);
        this.submitting.set(false);
      },
    });
  }

  protected saveInwardPaymentConfig(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: pharmacyConfigController.saveInwardPaymentConfig
    // business logic not yet extracted for saveInwardPaymentConfig — see eir::uir's module docs
    console.warn("saveInwardPaymentConfig: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected show_inwardPaymentConfigDialog(): void {
    (document.getElementById('dlg_inwardPaymentConfigDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_inwardPaymentConfigDialog(): void {
    (document.getElementById('dlg_inwardPaymentConfigDialog') as HTMLDialogElement | null)?.close();
  }
}
