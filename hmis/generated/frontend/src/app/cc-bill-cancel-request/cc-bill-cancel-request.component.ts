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
import { RequestControllerApi } from '../api/request-controller.api';

@Component({
  selector: 'app-cc-bill-cancel-request',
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
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="comment" type="text" formControlName="comment" placeholder="Enter the reason for cancelling this bill..." />
        <button type="button" (click)="createRequestforCCBill()" [disabled]="submitting()">Request Cancel Bill</button>
        <label>CC Code :</label>
        <span>{{ displayValues.code }}</span>
        <label>Collecting Centre :</label>
        <span>{{ displayValues.name }}</span>
        <label>Bill No :</label>
        <span>{{ displayValues.deptId }}</span>
        <label>Bill Type Atomic :</label>
        <span>{{ displayValues.billTypeAtomic }}</span>
        <label>Total :</label>
        <span>{{ displayValues.total }}</span>
        <label>Discount :</label>
        <span>{{ displayValues.discount }}</span>
        <label class="fw-bold">Net Total :</label>
        <span>{{ displayValues.netTotal }}</span>
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <button type="button" (click)="navigateToSearchOpdBills()" [disabled]="submitting()">Back to List</button>
      }
      <button type="button" routerLink="/collecting-centre-search-bill-own">collecting-centre-search-bill-own</button>
    </form>
  `,
})
export class CcBillCancelRequestComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { code: string; name: string; deptId: string; billTypeAtomic: unknown; total: number; discount: number; netTotal: number } = { code: '', name: '', deptId: '', billTypeAtomic: null, total: 0, discount: 0, netTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    comment: [''],
  });


  protected requestController: { comment: string | null } = { comment: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly requestControllerApi: RequestControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-common-request-cc-bill-cancel-request-xhtml');
    this.requestControllerApi.getComment().subscribe({
      next: (value) => { this.requestController.comment = value; if (value != null) { this.form.patchValue({ comment: value }); } },
      error: (error: unknown) => { console.error('requestController.comment', error); },
    });
  }

  protected createRequestforCCBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body: string = this.form.getRawValue().comment;
    this.requestControllerApi.createRequestforCCBill(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('createRequestforCCBill', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToSearchOpdBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: opdBillController.navigateToSearchOpdBills
    // business logic not yet extracted for navigateToSearchOpdBills — see eir::uir's module docs
    console.warn("navigateToSearchOpdBills: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /opd-bill-search; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/common/request/cc_bill_cancel_request.xhtml)
    this.submitting.set(false);
  }
}
