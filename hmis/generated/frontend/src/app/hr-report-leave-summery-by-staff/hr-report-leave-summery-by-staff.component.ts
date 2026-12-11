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
import { CommonFunctionsProxyApi } from '../api/common-functions-proxy.api';
import { HrReportControllerApi } from '../api/hr-report-controller.api';
import { HrReportControllerBackRequest, HrReportControllerCreateStaffLeaveDetailRequest } from '../api/models';

@Component({
  selector: 'app-hr-report-leave-summery-by-staff',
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
        <!-- TODO(ui_text): stylesheet_not_carried -->
        <div class="page-header">
          <p class="page-title">Leave Report Detail By Staff</p>
          <p class="page-subtitle">Select a date range and staff member then process to view all leave types</p>
        </div>
        <div class="ui-panel controls-panel">
          <div class="ui-panel-content">
            <div class="controls-grid">
              <div class="fields-grid">
                <div class="field-group">
                  <label for="fromDate" class="field-label">From</label>
                  <input id="fromDate" type="text" formControlName="fromDate" />
                  <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: pattern -->
                </div>
                <div class="field-group">
                  <label for="toDate" class="field-label">To</label>
                  <input id="toDate" type="text" formControlName="toDate" />
                  <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: pattern -->
                </div>
                <div class="field-group">
                  <label class="field-label">Staff</label>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <!-- TODO(widget): hr:completeStaff bound to staff not emitted: widget_not_proven -->
                </div>
              </div>
              <div class="controls-actions">
                <button type="button" class="btn-action" (click)="createStaffLeaveDetail()" [disabled]="submitting()">Process</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="back()" [disabled]="submitting()">Back</button>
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
                <span class="report-title-label"> <!-- TODO(widget): output bound to sessionController.loggedUser.institution.name not emitted: endpoint_not_available --> </span>
                <span class="report-title-label">Leave Report Detail By Staff</span>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <span>{{ displayValues.fromDate }}</span>
                <span>{{ displayValues.toDate }}</span>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): output bound to hrReportController.reportKeyWord.staff.person.name not emitted: endpoint_not_available -->
              </div>
            </span>
          </div>
          <div class="ui-panel-content">
            <div class="leave-section">
              <div class="leave-section-header"><span class="leave-section-title">Annual Leave</span>&ngsp;<span class="leave-section-stat">Entitle: <span>{{ hrReportController.annualEntitle }}</span></span>&ngsp;<span class="leave-section-stat">Utilized: <span>{{ hrReportController.annualUtilized }}</span></span>&ngsp;<span class="leave-section-stat">Balance: <span><!-- TODO(ui_text): text_expression_not_carried --></span></span></div>
      <!-- TODO(widget): p:dataTable bound to hrReportController.staffLeavesAnnual not emitted: table_attributes_unsupported (column:rendered) -->
            </div>
            <div class="leave-section">
              <div class="leave-section-header"><span class="leave-section-title">Casual Leave</span>&ngsp;<span class="leave-section-stat">Entitle: <span>{{ hrReportController.casualEntitle }}</span></span>&ngsp;<span class="leave-section-stat">Utilized: <span>{{ hrReportController.casualUtilized }}</span></span>&ngsp;<span class="leave-section-stat">Balance: <span><!-- TODO(ui_text): text_expression_not_carried --></span></span></div>
      <!-- TODO(widget): p:dataTable bound to hrReportController.staffLeavesCashual not emitted: table_attributes_unsupported (column:rendered) -->
            </div>
            <div class="leave-section">
              <div class="leave-section-header"><span class="leave-section-title">No Pay Leave</span>&ngsp;<span class="leave-section-stat">Entitle: <span>{{ hrReportController.nopayEntitle }}</span></span>&ngsp;<span class="leave-section-stat">Utilized: <span>{{ hrReportController.nopayUtilized }}</span></span>&ngsp;<span class="leave-section-stat">Balance: <span><!-- TODO(ui_text): text_expression_not_carried --></span></span></div>
      <!-- TODO(widget): p:dataTable bound to hrReportController.staffLeavesNoPay not emitted: table_attributes_unsupported (column:rendered) -->
            </div>
            <div class="leave-section">
              <div class="leave-section-header"><span class="leave-section-title">Duty Leave</span>&ngsp;<span class="leave-section-stat">Entitle: <span>{{ hrReportController.dutyLeaveEntitle }}</span></span>&ngsp;<span class="leave-section-stat">Utilized: <span>{{ hrReportController.dutyLeaveUtilized }}</span></span>&ngsp;<span class="leave-section-stat">Balance: <span><!-- TODO(ui_text): text_expression_not_carried --></span></span></div>
      <!-- TODO(widget): p:dataTable bound to hrReportController.staffLeavesDutyLeave not emitted: table_attributes_unsupported (column:rendered) -->
            </div>
            <div class="leave-section">
              <div class="leave-section-header"><span class="leave-section-title">Lieu Leave</span>&ngsp;<span class="leave-section-stat">Entitle: <span>{{ hrReportController.lieuEntitle }}</span></span>&ngsp;<span class="leave-section-stat">Utilized: <span>{{ hrReportController.lieuUtilized }}</span></span>&ngsp;<span class="leave-section-stat">Balance: <span><!-- TODO(ui_text): text_expression_not_carried --></span></span></div>
      <!-- TODO(widget): p:dataTable bound to hrReportController.staffLeavesLieu not emitted: table_attributes_unsupported (column:rendered) -->
            </div>
            <div class="leave-section">
              <div class="leave-section-header"><span class="leave-section-title">Medical Leave</span>&ngsp;<span class="leave-section-stat">Entitle: <span>{{ hrReportController.medicalEntitle }}</span></span>&ngsp;<span class="leave-section-stat">Utilized: <span>{{ hrReportController.medicalUtilized }}</span></span>&ngsp;<span class="leave-section-stat">Balance: <span><!-- TODO(ui_text): text_expression_not_carried --></span></span></div>
      <!-- TODO(widget): p:dataTable bound to hrReportController.staffLeavesMedical not emitted: table_attributes_unsupported (column:rendered) -->
            </div>
            <div class="leave-section">
              <div class="leave-section-header"><span class="leave-section-title">1st Maternity Leave</span>&ngsp;<span class="leave-section-stat">Entitle: <span>{{ hrReportController.maternity1Entitle }}</span></span>&ngsp;<span class="leave-section-stat">Utilized: <span>{{ hrReportController.maternity1Utilized }}</span></span>&ngsp;<span class="leave-section-stat">Balance: <span><!-- TODO(ui_text): text_expression_not_carried --></span></span></div>
      <!-- TODO(widget): p:dataTable bound to hrReportController.staffLeavesMaternity1st not emitted: table_attributes_unsupported (column:rendered) -->
            </div>
            <div class="leave-section">
              <div class="leave-section-header"><span class="leave-section-title">2nd Maternity Leave</span>&ngsp;<span class="leave-section-stat">Entitle: <span>{{ hrReportController.maternity2Entitle }}</span></span>&ngsp;<span class="leave-section-stat">Utilized: <span>{{ hrReportController.maternity2Utilized }}</span></span>&ngsp;<span class="leave-section-stat">Balance: <span><!-- TODO(ui_text): text_expression_not_carried --></span></span></div>
      <!-- TODO(widget): p:dataTable bound to hrReportController.staffLeavesMaternity2nd not emitted: table_attributes_unsupported (column:rendered) -->
            </div>
            <div class="report-table-footer">
              <!-- TODO(ui_text): output_label_text_not_carried -->
              <span>·</span>
              <span>{{ displayValues.currentDateTime }}</span>
            </div>
          </div>
        </div>
      }
    </form>
  `,
})
export class HrReportLeaveSummeryByStaffComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string; currentDateTime: string } = { fromDate: '', toDate: '', currentDateTime: '' };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected commonFunctionsProxy: { currentDateTime: string | null } = { currentDateTime: null };

  protected hrReportController: { fromDate: string | null; toDate: string | null; annualEntitle: number | null; annualUtilized: number | null; casualEntitle: number | null; casualUtilized: number | null; nopayEntitle: number | null; nopayUtilized: number | null; dutyLeaveEntitle: number | null; dutyLeaveUtilized: number | null; lieuEntitle: number | null; lieuUtilized: number | null; medicalEntitle: number | null; medicalUtilized: number | null; maternity1Entitle: number | null; maternity1Utilized: number | null; maternity2Entitle: number | null; maternity2Utilized: number | null } = { fromDate: null, toDate: null, annualEntitle: null, annualUtilized: null, casualEntitle: null, casualUtilized: null, nopayEntitle: null, nopayUtilized: null, dutyLeaveEntitle: null, dutyLeaveUtilized: null, lieuEntitle: null, lieuUtilized: null, medicalEntitle: null, medicalUtilized: null, maternity1Entitle: null, maternity1Utilized: null, maternity2Entitle: null, maternity2Utilized: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly commonFunctionsProxyApi: CommonFunctionsProxyApi,
    private readonly hrReportControllerApi: HrReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-hr-hr-report-leave-summery-by-staff-xhtml');
    this.hrReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.hrReportController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('hrReportController.fromDate', error); },
    });
    this.hrReportControllerApi.getToDate().subscribe({
      next: (value) => { this.hrReportController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('hrReportController.toDate', error); },
    });
    this.hrReportControllerApi.getAnnualEntitle().subscribe({
      next: (value) => { this.hrReportController.annualEntitle = value;  },
      error: (error: unknown) => { console.error('hrReportController.annualEntitle', error); },
    });
    this.hrReportControllerApi.getAnnualUtilized().subscribe({
      next: (value) => { this.hrReportController.annualUtilized = value;  },
      error: (error: unknown) => { console.error('hrReportController.annualUtilized', error); },
    });
    this.hrReportControllerApi.getCasualEntitle().subscribe({
      next: (value) => { this.hrReportController.casualEntitle = value;  },
      error: (error: unknown) => { console.error('hrReportController.casualEntitle', error); },
    });
    this.hrReportControllerApi.getCasualUtilized().subscribe({
      next: (value) => { this.hrReportController.casualUtilized = value;  },
      error: (error: unknown) => { console.error('hrReportController.casualUtilized', error); },
    });
    this.hrReportControllerApi.getNopayEntitle().subscribe({
      next: (value) => { this.hrReportController.nopayEntitle = value;  },
      error: (error: unknown) => { console.error('hrReportController.nopayEntitle', error); },
    });
    this.hrReportControllerApi.getNopayUtilized().subscribe({
      next: (value) => { this.hrReportController.nopayUtilized = value;  },
      error: (error: unknown) => { console.error('hrReportController.nopayUtilized', error); },
    });
    this.hrReportControllerApi.getDutyLeaveEntitle().subscribe({
      next: (value) => { this.hrReportController.dutyLeaveEntitle = value;  },
      error: (error: unknown) => { console.error('hrReportController.dutyLeaveEntitle', error); },
    });
    this.hrReportControllerApi.getDutyLeaveUtilized().subscribe({
      next: (value) => { this.hrReportController.dutyLeaveUtilized = value;  },
      error: (error: unknown) => { console.error('hrReportController.dutyLeaveUtilized', error); },
    });
    this.hrReportControllerApi.getLieuEntitle().subscribe({
      next: (value) => { this.hrReportController.lieuEntitle = value;  },
      error: (error: unknown) => { console.error('hrReportController.lieuEntitle', error); },
    });
    this.hrReportControllerApi.getLieuUtilized().subscribe({
      next: (value) => { this.hrReportController.lieuUtilized = value;  },
      error: (error: unknown) => { console.error('hrReportController.lieuUtilized', error); },
    });
    this.hrReportControllerApi.getMedicalEntitle().subscribe({
      next: (value) => { this.hrReportController.medicalEntitle = value;  },
      error: (error: unknown) => { console.error('hrReportController.medicalEntitle', error); },
    });
    this.hrReportControllerApi.getMedicalUtilized().subscribe({
      next: (value) => { this.hrReportController.medicalUtilized = value;  },
      error: (error: unknown) => { console.error('hrReportController.medicalUtilized', error); },
    });
    this.hrReportControllerApi.getMaternity1Entitle().subscribe({
      next: (value) => { this.hrReportController.maternity1Entitle = value;  },
      error: (error: unknown) => { console.error('hrReportController.maternity1Entitle', error); },
    });
    this.hrReportControllerApi.getMaternity1Utilized().subscribe({
      next: (value) => { this.hrReportController.maternity1Utilized = value;  },
      error: (error: unknown) => { console.error('hrReportController.maternity1Utilized', error); },
    });
    this.hrReportControllerApi.getMaternity2Entitle().subscribe({
      next: (value) => { this.hrReportController.maternity2Entitle = value;  },
      error: (error: unknown) => { console.error('hrReportController.maternity2Entitle', error); },
    });
    this.hrReportControllerApi.getMaternity2Utilized().subscribe({
      next: (value) => { this.hrReportController.maternity2Utilized = value;  },
      error: (error: unknown) => { console.error('hrReportController.maternity2Utilized', error); },
    });
    this.commonFunctionsProxyApi.getCurrentDateTime().subscribe({
      next: (value) => { this.commonFunctionsProxy.currentDateTime = value;  },
      error: (error: unknown) => { console.error('commonFunctionsProxy.currentDateTime', error); },
    });
  }

  protected createStaffLeaveDetail(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as HrReportControllerCreateStaffLeaveDetailRequest;
    this.hrReportControllerApi.createStaffLeaveDetail(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('createStaffLeaveDetail', error);
        this.submitting.set(false);
      },
    });
  }

  protected back(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/hr/hr_report_leave_summery_by_staff.xhtml)
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as HrReportControllerBackRequest;
    this.hrReportControllerApi.back(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('back', error);
        this.submitting.set(false);
      },
    });
  }
}
