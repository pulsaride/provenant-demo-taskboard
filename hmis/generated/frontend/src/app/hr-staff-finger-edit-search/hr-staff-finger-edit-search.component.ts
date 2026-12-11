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
import { CommonFunctionsProxyApi } from '../api/common-functions-proxy.api';
import { FingerPrintRecordControllerApi } from '../api/finger-print-record-controller.api';
import { FingerPrintRecordControllerCreateFingerPrintRecordTableCreatedAtRequest, FingerPrintRecordControllerCreateFingerPrintRecordTableSiftDateRequest } from '../api/models';

@Component({
  selector: 'app-hr-staff-finger-edit-search',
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
        <!-- TODO(ui_text): stylesheet_not_carried -->
        <div class="page-header">
          <p class="page-title">Leave Application Form</p>
          <p class="page-subtitle">Filter by date range, staff, institution or department and process to generate</p>
        </div>
        <div class="ui-panel controls-panel">
          <div class="ui-panel-content">
            <div class="controls-grid">
              <div class="fields-grid">
                <div class="field-group">
                  <label for="fromDate" class="field-label">From date</label>
                  <input id="fromDate" type="text" formControlName="fromDate" />
                  <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: pattern -->
                </div>
                <div class="field-group">
                  <label for="toDate" class="field-label">To date</label>
                  <input id="toDate" type="text" formControlName="toDate" />
                  <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: pattern -->
                </div>
                <div class="field-group">
                  <label class="field-label">Staff</label>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <!-- TODO(widget): au:completeStaff bound to staff not emitted: widget_not_proven -->
                </div>
                <div class="field-group">
                  <label class="field-label">Institution</label>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <!-- TODO(widget): au:institution bound to institution not emitted: widget_not_proven -->
                </div>
                <div class="field-group">
                  <label class="field-label">Department</label>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <!-- TODO(widget): au:department bound to department not emitted: widget_not_proven -->
                </div>
              </div>
              <div class="controls-actions">
                <button type="button" class="btn-action" (click)="createFingerPrintRecordTableCreatedAt()" [disabled]="submitting()">Search Created Date</button>
                <button type="button" class="btn-action" (click)="createFingerPrintRecordTableSiftDate()" [disabled]="submitting()">Search Sift Date</button>
              </div>
              <div class="controls-actions-secondary"><!-- TODO(ui_text): command_text_not_carried --><!-- TODO(ui_text): command_text_not_carried --></div>
            </div>
          </div>
        </div>
        <div class="ui-panel report-panel noBorder summeryBorder">
          <!-- TODO(ui_text): layout_id_not_carried -->
          <div class="ui-panel-titlebar">
            <span class="ui-panel-title">
              <div class="report-header-wrap">
                <span class="report-title-label">Staff Shift</span>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <span>{{ displayValues.fromDate }}</span>
                <span>{{ displayValues.toDate }}</span>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): output bound to fingerPrintRecordController.institution.name not emitted: endpoint_not_available -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): output bound to fingerPrintRecordController.department.name not emitted: endpoint_not_available -->
              </div>
            </span>
          </div>
          <div class="ui-panel-content">
      <!-- TODO(widget): p:dataTable bound to fingerPrintRecordController.fingerPrintRecords not emitted: endpoint_not_available -->
          </div>
        </div>
      }
      <button type="button" routerLink="/hr-staff-finger-edit">hr-staff-finger-edit</button>
    </form>
  `,
})
export class HrStaffFingerEditSearchComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string } = { fromDate: '', toDate: '' };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected commonFunctionsProxy: { currentDateTime: string | null } = { currentDateTime: null };

  protected fingerPrintRecordController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly commonFunctionsProxyApi: CommonFunctionsProxyApi,
    private readonly fingerPrintRecordControllerApi: FingerPrintRecordControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-hr-hr-staff-finger-edit-search-xhtml');
    this.fingerPrintRecordControllerApi.getFromDate().subscribe({
      next: (value) => { this.fingerPrintRecordController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('fingerPrintRecordController.fromDate', error); },
    });
    this.fingerPrintRecordControllerApi.getToDate().subscribe({
      next: (value) => { this.fingerPrintRecordController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('fingerPrintRecordController.toDate', error); },
    });
    this.commonFunctionsProxyApi.getCurrentDateTime().subscribe({
      next: (value) => { this.commonFunctionsProxy.currentDateTime = value;  },
      error: (error: unknown) => { console.error('commonFunctionsProxy.currentDateTime', error); },
    });
  }

  protected createFingerPrintRecordTableCreatedAt(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as FingerPrintRecordControllerCreateFingerPrintRecordTableCreatedAtRequest;
    this.fingerPrintRecordControllerApi.createFingerPrintRecordTableCreatedAt(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('createFingerPrintRecordTableCreatedAt', error);
        this.submitting.set(false);
      },
    });
  }

  protected createFingerPrintRecordTableSiftDate(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as FingerPrintRecordControllerCreateFingerPrintRecordTableSiftDateRequest;
    this.fingerPrintRecordControllerApi.createFingerPrintRecordTableSiftDate(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('createFingerPrintRecordTableSiftDate', error);
        this.submitting.set(false);
      },
    });
  }
}
