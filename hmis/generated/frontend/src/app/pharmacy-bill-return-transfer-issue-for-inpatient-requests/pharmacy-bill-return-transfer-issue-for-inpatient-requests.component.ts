import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { BhtIssueReturnControllerApi } from '../api/bht-issue-return-controller.api';
import { BhtIssueReturnControllerReturnBillView } from '../api/models';

@Component({
  selector: 'app-pharmacy-bill-return-transfer-issue-for-inpatient-requests',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" data-legacy-body>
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
        <label>Bill No</label>
        <label>:</label>
        <span>{{ displayValues.deptId }}</span>
        <label>From Department</label>
        <label>:</label>
        <span>{{ displayValues.name }}</span>
        <label>To Department</label>
        <label>:</label>
        <span>{{ displayValues.name }}</span>
        <span>{{ displayValues.bhtNo }}</span>
        <span>{{ displayValues.nameWithTitle }}</span>
        <label>Date</label>
        <label>:</label>
        <span>{{ displayValues.createdAt }}</span>
        <label>Net Total</label>
        <label>:</label>
        <span>{{ displayValues.netTotal }}</span>
        <label>:</label>
        <span>{{ displayValues.total }}</span>
        <label>:</label>
        <span>{{ displayValues.margin }}</span>
        <label>:</label>
        <span>{{ displayValues.netTotal }}</span>
      <!-- TODO(widget): p:dataTable bound to bhtIssueReturnController.billItems not emitted: table_attributes_unsupported (column:rendered, editable) -->
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      }
      <button type="button" routerLink="/pharmacy-reprint-transfer-issue-for-inpatient-requests">pharmacy-reprint-transfer-issue-for-inpatient-requests</button>
      <!-- TODO(p:ajax event=blur listener=#&#123;bhtIssueReturnController.calTot()&#125; update=total,netTotal,marginTotal) bound to qty: ajax_listener_unresolved -->
    </form>
  `,
})
export class PharmacyBillReturnTransferIssueForInpatientRequestsComponent implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { deptId: string; name: string; bhtNo: string; nameWithTitle: string; createdAt: string; netTotal: number; total: number; margin: number } = { deptId: '', name: '', bhtNo: '', nameWithTitle: '', createdAt: '', netTotal: 0, total: 0, margin: 0 };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected bhtIssueReturnController: { returnBill: BhtIssueReturnControllerReturnBillView | null } = { returnBill: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly bhtIssueReturnControllerApi: BhtIssueReturnControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/pharmacy/pharmacy_bill_return_transfer_issue_for_inpatient_requests.xhtml@11407)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-pharmacy-bill-return-transfer-issue-for-inpatient-requests-xhtml');
    this.bhtIssueReturnControllerApi.getReturnBill().subscribe({
      next: (value) => { this.bhtIssueReturnController.returnBill = value;  },
      error: (error: unknown) => { console.error('bhtIssueReturnController.returnBill', error); },
    });
  }
}
