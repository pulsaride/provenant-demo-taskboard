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
import { SurgeryBillControllerApi } from '../api/surgery-bill-controller.api';

@Component({
  selector: 'app-surgery-bill-summary',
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
        <!-- TODO(ui_text): layout_attributes_unsupported:class -->
        <div class="row">
          <div class="col-6">
            <label>Patient: </label>
            <span>{{ displayValues.nameWithTitle }}</span>
          </div>
          <div class="col-6">
            <label>Surgery: </label>
            <span>{{ displayValues.name }}</span>
          </div>
        </div>
        <div class="row mt-2">
          <div class="col-6"><!-- TODO(ui_text): conditional_rendering:content_not_static --><!-- TODO(ui_text): conditional_rendering:content_not_static --><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --></div>
          <div class="col-6 text-end">
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="validateSurgery()" [disabled]="submitting()">Validate Surgery</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="revertSurgeryValidation()" [disabled]="submitting()">Revert Validation</button>
          </div>
        </div>
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <label>Revert Reason: </label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="revertReason" type="text" formControlName="revertReason" />
      <!-- TODO(widget): p:dataTable bound to surgeryBillController.surgeryServiceDepartmentItems not emitted: table_attributes_unsupported (columnGroup, subTable) -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <span>{{ displayValues.deptId }}</span>
        <span>{{ displayValues.netTotal }}</span>
        <span>{{ displayValues.name }}</span>
        <span>{{ displayValues.checkeAt }}</span>
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(widget): f:setPropertyActionListener bound to surgeryTimedServiceBill not emitted: widget_not_proven -->
      <!-- TODO(widget): p:dataTable bound to surgeryBillController.surgeryMedicineIssues not emitted: table_attributes_unsupported (column:class) -->
      <!-- TODO(widget): p:dataTable bound to surgeryBillController.surgeryStoreIssues not emitted: table_attributes_unsupported (column:class) -->
      <!-- TODO(widget): p:dataTable bound to surgeryBillController.surgeryProfessionalFees not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to surgeryBillController.surgeryAssistingFees not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to surgeryBillController.surgeryTechnicianFees not emitted: endpoint_not_available -->
        <!-- TODO(ui_text): command_text_not_carried -->
      }
      <button type="button" routerLink="/inward-edit-bill-item-view">inward-edit-bill-item-view</button>
      <button type="button" routerLink="/inward-pharmacy-reprint-bill-return-bht">inward-pharmacy-reprint-bill-return-bht</button>
      <button type="button" routerLink="/inward-reprint-bill">inward-reprint-bill</button>
      <button type="button" routerLink="/inward-reprint-bill-professional">inward-reprint-bill-professional</button>
      <button type="button" routerLink="/inward-store-reprint-bill-return-bht">inward-store-reprint-bill-return-bht</button>
      <button type="button" routerLink="/inward-store-reprint-bill-sale-bht">inward-store-reprint-bill-sale-bht</button>
      <button type="button" routerLink="/patient-surgery">patient-surgery</button>
      <button type="button" routerLink="/pharmacy-reprint-bill-sale-bht">pharmacy-reprint-bill-sale-bht</button>
    </form>
  `,
})
export class SurgeryBillSummaryComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { nameWithTitle: string; name: string; deptId: string; netTotal: number; checkeAt: string } = { nameWithTitle: '', name: '', deptId: '', netTotal: 0, checkeAt: '' };
  protected readonly form = this.fb.nonNullable.group({
    revertReason: [''],
  });


  protected surgeryBillController: { revertReason: string | null } = { revertReason: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly surgeryBillControllerApi: SurgeryBillControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-theater-surgery-bill-summary-xhtml');
    this.surgeryBillControllerApi.getRevertReason().subscribe({
      next: (value) => { this.surgeryBillController.revertReason = value; if (value != null) { this.form.patchValue({ revertReason: value }); } },
      error: (error: unknown) => { console.error('surgeryBillController.revertReason', error); },
    });
  }

  protected validateSurgery(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body: string = this.form.getRawValue().revertReason;
    this.surgeryBillControllerApi.validateSurgery(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('validateSurgery', error);
        this.submitting.set(false);
      },
    });
  }

  protected revertSurgeryValidation(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body: string = this.form.getRawValue().revertReason;
    this.surgeryBillControllerApi.revertSurgeryValidation(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('revertSurgeryValidation', error);
        this.submitting.set(false);
      },
    });
  }
}
