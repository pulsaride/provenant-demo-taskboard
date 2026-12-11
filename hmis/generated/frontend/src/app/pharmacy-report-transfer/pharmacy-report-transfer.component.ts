import { ChangeDetectionStrategy, Component } from '@angular/core';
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
import { ReportsTransferApi } from '../api/reports-transfer.api';

@Component({
  selector: 'app-pharmacy-report-transfer',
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
        <div class="ui-panel">
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Pharmacy Reports</span></div>
          <div class="ui-panel-content">
            <div class="row">
              <div class="col-md-3">
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="navigateToTransferIssueByBillItem()" [disabled]="submitting()">Transfer Issue By Bill Item</button>
                <button type="button" (click)="navigateToTransferReceiveByBillItem()" [disabled]="submitting()">Transfer Receive By Bill Item</button>
                <button type="button" (click)="navigateToTransferIssueByBill()" [disabled]="submitting()">Transfer Issue by Bill</button>
                <button type="button" (click)="navigateToTransferReceiveByBill()" [disabled]="submitting()">Transfer Receive by Bill</button>
              </div>
              <div class="col-md-9"></div>
            </div>
          </div>
        </div>
      }
    </form>
  `,
})
export class PharmacyReportTransferComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    private readonly reportsTransferApi: ReportsTransferApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-reports-disbursement-reports-pharmacy-report-transfer-xhtml');
  }

  protected navigateToTransferIssueByBillItem(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportsTransferApi.navigateToTransferIssueByBillItem().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-report-transfer-issue-bill-item');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToTransferIssueByBillItem', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToTransferReceiveByBillItem(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportsTransferApi.navigateToTransferReceiveByBillItem().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-report-transfer-receive-bill-item');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToTransferReceiveByBillItem', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToTransferIssueByBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportsTransferApi.navigateToTransferIssueByBill().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-report-transfer-issue-bill');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToTransferIssueByBill', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToTransferReceiveByBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportsTransferApi.navigateToTransferReceiveByBill().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-report-transfer-receive-bill');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToTransferReceiveByBill', error);
        this.submitting.set(false);
      },
    });
  }
}
