import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { ConversationContext } from '../api/conversation';
import { BillPackageControllerApi } from '../api/bill-package-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { NavigationControllerApi } from '../api/navigation-controller.api';
import { BillPackageControllerCancelPackageBillRequest, BillPackageControllerNavigateToSearchOpdPackageBillsRequest, PaymentMethod } from '../api/models';

@Component({
  selector: 'app-opd-package-bill-cancel',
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
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="comment" formControlName="comment">
          <option value="">Select or enter a comment</option>
          <!-- TODO(options): not emitted: item_attributes_unsupported -->
        </select>
        <!-- TODO(widget-attributes): attributes bound to comment not reproduced: class, editable, filter, filterMatchMode, placeholder -->
        <button type="button" (click)="cancelPackageBill()" [disabled]="submitting()">Cancel Bill</button>
        <button type="button" (click)="navigateToSearchOpdPackageBills()" [disabled]="submitting()">Back To Search</button>
      <!-- TODO(widget): p:dataTable bound to billPackageController.originalBillPayments not emitted: table_attributes_unsupported (column:rendered) -->
        <label>Payment Method</label>
        <!-- TODO(widget): p:selectOneMenu bound to paymentMethod not emitted: widget_attributes_unsupported (disabled) -->
      <!-- TODO(widget): output bound to billPackageController.bill.netTotal not emitted: endpoint_not_available -->
        <label>Bill No</label>
        <label>:</label>
        <span>{{ displayValues.deptId }}</span>
        <label>Total</label>
        <label>:</label>
        <span>{{ displayValues.total }}</span>
        <label>Discount</label>
        <label>:</label>
        <span>{{ displayValues.discount }}</span>
        <label>Net Total</label>
        <label>:</label>
        <span>{{ displayValues.netTotal }}</span>
      <!-- TODO(widget): p:dataTable bound to billPackageController.bill.billItems not emitted: endpoint_not_available -->
        <label class="m-2">Paper Type</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="opdBillPaperType" formControlName="opdBillPaperType">
          <option [ngValue]="null">Please Select Paper Type</option>
          @for (item of paperTypesOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget-attributes): attributes bound to opdBillPaperType not reproduced: class -->
        <button type="button" (click)="navigateToSearchOpdPackageBills()" [disabled]="submitting()">Back To Search</button>
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <button type="button" (click)="navigateToHome()" [disabled]="submitting()">Back to Home</button>
      }
      <!-- TODO(p:ajax event=change process=cmbPs update=paymentDetails) bound to billPackageController.paymentMethod: ajax_owner_not_emitted -->
    </form>
  `,
})
export class OpdPackageBillCancelComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paperTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { deptId: string; total: number; discount: number; netTotal: number } = { deptId: '', total: 0, discount: 0, netTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    comment: [''],
    opdBillPaperType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected billPackageController: { comment: string | null; paymentMethod: PaymentMethod | null; paymentMethods: PaymentMethod[] } = { comment: null, paymentMethod: null, paymentMethods: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly billPackageControllerApi: BillPackageControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly navigationControllerApi: NavigationControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-opd-opd-package-bill-cancel-xhtml');
    this.billPackageControllerApi.getComment().subscribe({
      next: (value) => { this.billPackageController.comment = value; if (value != null) { this.form.patchValue({ comment: value }); } },
      error: (error: unknown) => { console.error('billPackageController.comment', error); },
    });
    this.billPackageControllerApi.getPaymentMethod().subscribe({
      next: (value) => { this.billPackageController.paymentMethod = value;  },
      error: (error: unknown) => { console.error('billPackageController.paymentMethod', error); },
    });
    this.billPackageControllerApi.getPaymentMethods().subscribe({
      next: (value) => { this.billPackageController.paymentMethods = value;  },
      error: (error: unknown) => { console.error('billPackageController.paymentMethods', error); },
    });
    this.enumControllerApi.getPaperTypes$2().subscribe({
      next: (value) => { this.paperTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paperTypes~2 items', error); },
    });
  }

  protected cancelPackageBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): record_control_not_proven: billPackageController.cancelPackageBill
    // business logic not yet extracted for cancelPackageBill — see eir::uir's module docs
    console.warn("cancelPackageBill: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/opd/opd_package_bill_cancel.xhtml)
    this.submitting.set(false);
  }

  protected navigateToSearchOpdPackageBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): record_control_not_proven: billPackageController.navigateToSearchOpdPackageBills
    // business logic not yet extracted for navigateToSearchOpdPackageBills — see eir::uir's module docs
    console.warn("navigateToSearchOpdPackageBills: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /opd-package-bill-search; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/opd/opd_package_bill_cancel.xhtml)
    this.submitting.set(false);
  }

  protected navigateToHome(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.navigationControllerApi.navigateToHome().subscribe({
      next: () => {
        void this.router.navigateByUrl('/webapp-home');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToHome', error);
        this.submitting.set(false);
      },
    });
  }
}
