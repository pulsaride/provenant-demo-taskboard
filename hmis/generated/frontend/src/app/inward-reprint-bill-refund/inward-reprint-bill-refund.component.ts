import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { BhtSummeryControllerApi } from '../api/bht-summery-controller.api';
import { InwardPaymentControllerApi } from '../api/inward-payment-controller.api';
import { InwardSearchApi } from '../api/inward-search.api';

@Component({
  selector: 'app-inward-reprint-bill-refund',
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
        <!-- TODO(ui_text): layout_attributes_unsupported:header -->
        <button type="button" (click)="navigateToPatientRefund()" [disabled]="submitting()">Cancel</button>
        <button type="button" (click)="markAsChecked()" [disabled]="submitting()">Mark As Checked</button>
        <button type="button" (click)="markAsUnChecked()" [disabled]="submitting()">Mark As Unchecked</button>
        <button type="button" (click)="createTables()" [disabled]="submitting()">Back To Interim</button>
        <button type="button" (click)="navigateToInpatientProfile()" [disabled]="submitting()">Inpatient Dashboard</button>
        <!-- TODO(widget): f:setPropertyActionListener bound to patientEncounter not emitted: widget_not_proven -->
        <!-- TODO(widget): f:setPropertyActionListener bound to patientEncounter not emitted: widget_not_proven -->
        <div class="ui-panel">
          <div class="ui-panel-content">
            <div class="row">
              <div class="col-md-6">
                <!-- TODO(ui_text): layout_attributes_unsupported:header -->
                <!-- TODO(ui_text): layout_attributes_unsupported:class -->
                <label>Patient ​Name</label>
                <label>:</label>
                <!-- TODO(ui_text): output_label_text_not_carried -->
                <label>BHT No</label>
                <label>:</label>
                <!-- TODO(ui_text): output_label_text_not_carried -->
                <label>Age</label>
                <label>:</label>
                <span>{{ displayValues.age }}</span>
                <label>Sex </label>
                <label>:</label>
                <span>{{ displayValues.sex }}</span>
                <label>Phone </label>
                <label>:</label>
                <span>{{ displayValues.phone }}</span>
              </div>
              <div class="col-md-6">
                <div class="ui-panel">
                  <div class="ui-panel-titlebar"><span class="ui-panel-title"><label class="mx-4">Bill Details</label></span></div>
                  <div class="ui-panel-content">
                    <!-- TODO(ui_text): layout_attributes_unsupported:class -->
                    <label>Bill No </label>
                    <label>:</label>
                    <span>{{ displayValues.deptId }}</span>
                    <label>Payment Type </label>
                    <label>:</label>
                    <span>{{ displayValues.paymentMethod }}</span>
                    <label>Net Total </label>
                    <label>:</label>
                    <span>{{ displayValues.netTotal }}</span>
                  </div>
                </div>
              </div>
            </div>
            <!-- TODO(ui_text): layout_attributes_unsupported:class -->
      <!-- TODO(widget): p:dataTable bound to inwardSearch.billFees not emitted: endpoint_not_available -->
          </div>
        </div>
        <!-- TODO(ui_text): panel_group_attribute:id -->
        <!-- TODO(ui_text): component_library_not_modelled -->
      }
      <button type="button" routerLink="/inward-bill-intrim">inward-bill-intrim</button>
    </form>
  `,
})
export class InwardReprintBillRefundComponent {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { age: string; sex: unknown; phone: string; deptId: string; paymentMethod: unknown; netTotal: number } = { age: '', sex: null, phone: '', deptId: '', paymentMethod: null, netTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    private readonly bhtSummeryControllerApi: BhtSummeryControllerApi,
    private readonly inwardPaymentControllerApi: InwardPaymentControllerApi,
    private readonly inwardSearchApi: InwardSearchApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-inward-reprint-bill-refund-xhtml');
  }

  protected navigateToPatientRefund(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.inwardPaymentControllerApi.navigateToPatientRefund().subscribe({
      next: () => {
        void this.router.navigateByUrl('/inward-cancel-bill-refund');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPatientRefund', error);
        this.submitting.set(false);
      },
    });
  }

  protected markAsChecked(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.inwardSearchApi.markAsChecked().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('markAsChecked', error);
        this.submitting.set(false);
      },
    });
  }

  protected markAsUnChecked(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.inwardSearchApi.markAsUnChecked().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('markAsUnChecked', error);
        this.submitting.set(false);
      },
    });
  }

  protected createTables(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bhtSummeryController.createTables
    // business logic not yet extracted for createTables — see eir::uir's module docs
    console.warn("createTables: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToInpatientProfile(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_reprint_bill_refund.xhtml)
    this.bhtSummeryControllerApi.navigateToInpatientProfile().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToInpatientProfile', error);
        this.submitting.set(false);
      },
    });
  }
}
