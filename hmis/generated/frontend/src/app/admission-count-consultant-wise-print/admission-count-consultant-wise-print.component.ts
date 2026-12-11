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
import { ConversationContext } from '../api/conversation';
import { InwardReportControllerApi } from '../api/inward-report-controller.api';

@Component({
  selector: 'app-admission-count-consultant-wise-print',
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
        <input id="specialtyLineChartImage" type="hidden" formControlName="specialtyLineChartImage" />
        <input id="specialtyBarChartImage" type="hidden" formControlName="specialtyBarChartImage" />
        <input id="doctorLineChartImage" type="hidden" formControlName="doctorLineChartImage" />
        <input id="doctorBarChartImage" type="hidden" formControlName="doctorBarChartImage" />
        <!-- TODO(ui_text): layout_attributes_unsupported:header -->
        <!-- TODO(widget): p:fileDownload bound to admissionCountPdf not emitted: widget_not_proven -->
        <!-- TODO(ui_text): html_element_not_carried:style -->
        <!-- TODO(ui_text): panel_group_attribute:id -->
        <div class="paper">
          <div class="header">
            <div class="d-flex justify-content-center text-5 gap-2" style="font-weight: 700; font-size: 22px;"> <!-- TODO(widget): output bound to sessionController.institution.name not emitted: endpoint_not_available --> </div>
            <div class="d-flex justify-content-center text-5 gap-2" style="font-weight: 700; font-size: 18px;"> Doctor Wise Admission Count Report </div>
            <div class="d-flex justify-content-center mt-1" style=" font-size: 12px;">
              <div class="d-flex gap-3">
                From Date :
                <span>{{ displayValues.fromYearStartDate }}</span>
              </div>
              <div class="d-flex gap-3">
                To Date :
                <span>{{ displayValues.toYearEndDate }}</span>
              </div>
              <div></div>
            </div>
            <div class="d-flex justify-content-between mt-2 w-100 gap-2" id="toinsdept">
              <table>
                <thead>
                  <tr>
                    <th style="font-weight: 700; text-align: center; height: 25px;"> Doctor Name </th>
                    <th style="font-weight: 700; text-align: center;"> Speciality </th>
                    <th style="width: 10mm; font-weight: 700; text-align: center;"> Jan </th>
                    <th style="width: 10mm; font-weight: 700; text-align: center;"> Feb </th>
                    <th style="width: 10mm; font-weight: 700; text-align: center;"> Mar </th>
                    <th style="width: 10mm; font-weight: 700; text-align: center;"> Apr </th>
                    <th style="width: 10mm; font-weight: 700; text-align: center;"> May </th>
                    <th style="width: 10mm; font-weight: 700; text-align: center;"> Jun </th>
                    <th style="width: 10mm; font-weight: 700; text-align: center;"> Jul </th>
                    <th style="width: 10mm; font-weight: 700; text-align: center;"> Aug </th>
                    <th style="width: 10mm; font-weight: 700; text-align: center;"> Sep </th>
                    <th style="width: 10mm; font-weight: 700; text-align: center;"> Oct </th>
                    <th style="width: 10mm; font-weight: 700; text-align: center;"> Nov </th>
                    <th style="width: 10mm; font-weight: 700; text-align: center;"> Dec </th>
                    <th style="width: 25mm; font-weight: 700; text-align: center;"> Total </th>
                  </tr>
                </thead>
                <tbody>
      <!-- TODO(widget): ui:repeat bound to inwardReportController.list not emitted: endpoint_not_available -->
                </tbody>
              </table>
            </div>
            <div class="d-flex justify-content-between">
              <div class="mt-1" style="font-size: 11px; padding-top: 3px;">
                <div class="d-flex gap-2">
                  Processed By :
                  <span>{{ displayValues.admissionReportProcessedBy }}</span>
                </div>
                <div class="d-flex gap-2">
                  Processed At :
                  <span>{{ displayValues.admissionReportProcessedAt }}</span>
                </div>
              </div>
              <div class="mt-1 text-end" style="font-size: 11px; padding-top: 3px;">
                <div class="d-flex gap-2 justify-content-end"> Printed By : <!-- TODO(ui_text): text_expression_not_carried --></div>
                <div class="d-flex gap-2 justify-content-end"> Printed At : <span id="printedAtSpan"></span></div>
              </div>
            </div>
          </div>
          <div style="margin-top: 15mm; page-break-before: always;">
            <div style="font-weight: bold; font-size: 16px; text-align: center; margin-bottom: 8mm;"> Admission Count Visual Reports </div>
            <div style="display: flex; flex-wrap: wrap; justify-content: space-between; gap: 5mm;">
              <div style="width: 48%;">
                <div style="font-weight: bold; text-align: center; margin-bottom: 3mm;">Specialty Wise Admission Trend</div>
                <!-- TODO(ui_text): image_not_carried:src_not_proven -->
              </div>
              <div style="width: 48%;">
                <div style="font-weight: bold; text-align: center; margin-bottom: 3mm;">Specialty Wise Admission Count</div>
                <!-- TODO(ui_text): image_not_carried:src_not_proven -->
              </div>
              <div style="width: 48%;">
                <div style="font-weight: bold; text-align: center; margin-bottom: 3mm;">Doctor Wise Admission Trend</div>
                <!-- TODO(ui_text): image_not_carried:src_not_proven -->
              </div>
              <div style="width: 48%;">
                <div style="font-weight: bold; text-align: center; margin-bottom: 3mm;">Doctor Wise Admission Count</div>
                <!-- TODO(ui_text): image_not_carried:src_not_proven -->
              </div>
            </div>
          </div>
        </div>
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <!-- TODO(widget): p:chart bound to specialtyLineChartModel not emitted: widget_not_proven -->
        <!-- TODO(widget): p:chart bound to specialtyBarChartModel not emitted: widget_not_proven -->
        <!-- TODO(widget): p:chart bound to lineChartModel not emitted: widget_not_proven -->
        <!-- TODO(widget): p:chart bound to barChartModel not emitted: widget_not_proven -->
        <!-- TODO(ui_text): script_not_carried -->
      }
      <button type="button" routerLink="/admission-count-consultant-wise" [queryParams]="conversation.carried()">admission-count-consultant-wise</button>
    </form>
  `,
})
export class AdmissionCountConsultantWisePrintComponent implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromYearStartDate: string; toYearEndDate: string; admissionReportProcessedBy: string; admissionReportProcessedAt: string } = { fromYearStartDate: '', toYearEndDate: '', admissionReportProcessedBy: '', admissionReportProcessedAt: '' };
  protected readonly form = this.fb.nonNullable.group({
    specialtyLineChartImage: [''],
    specialtyBarChartImage: [''],
    doctorLineChartImage: [''],
    doctorBarChartImage: [''],
  });


  protected inwardReportController: { specialtyLineChartImage: string | null; specialtyBarChartImage: string | null; doctorLineChartImage: string | null; doctorBarChartImage: string | null; fromYearStartDate: string | null; toYearEndDate: string | null; admissionReportProcessedBy: string | null; admissionReportProcessedAt: string | null; specialtyLineChartModel: string | null; specialtyBarChartModel: string | null; lineChartModel: string | null; barChartModel: string | null } = { specialtyLineChartImage: null, specialtyBarChartImage: null, doctorLineChartImage: null, doctorBarChartImage: null, fromYearStartDate: null, toYearEndDate: null, admissionReportProcessedBy: null, admissionReportProcessedAt: null, specialtyLineChartModel: null, specialtyBarChartModel: null, lineChartModel: null, barChartModel: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly inwardReportControllerApi: InwardReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-reports-management-reports-admission-count-consultant-wise-print-xhtml');
    this.inwardReportControllerApi.getSpecialtyLineChartImage().subscribe({
      next: (value) => { this.inwardReportController.specialtyLineChartImage = value; if (value != null) { this.form.patchValue({ specialtyLineChartImage: value }); } },
      error: (error: unknown) => { console.error('inwardReportController.specialtyLineChartImage', error); },
    });
    this.inwardReportControllerApi.getSpecialtyBarChartImage().subscribe({
      next: (value) => { this.inwardReportController.specialtyBarChartImage = value; if (value != null) { this.form.patchValue({ specialtyBarChartImage: value }); } },
      error: (error: unknown) => { console.error('inwardReportController.specialtyBarChartImage', error); },
    });
    this.inwardReportControllerApi.getDoctorLineChartImage().subscribe({
      next: (value) => { this.inwardReportController.doctorLineChartImage = value; if (value != null) { this.form.patchValue({ doctorLineChartImage: value }); } },
      error: (error: unknown) => { console.error('inwardReportController.doctorLineChartImage', error); },
    });
    this.inwardReportControllerApi.getDoctorBarChartImage().subscribe({
      next: (value) => { this.inwardReportController.doctorBarChartImage = value; if (value != null) { this.form.patchValue({ doctorBarChartImage: value }); } },
      error: (error: unknown) => { console.error('inwardReportController.doctorBarChartImage', error); },
    });
    this.inwardReportControllerApi.getFromYearStartDate().subscribe({
      next: (value) => { this.inwardReportController.fromYearStartDate = value;  },
      error: (error: unknown) => { console.error('inwardReportController.fromYearStartDate', error); },
    });
    this.inwardReportControllerApi.getToYearEndDate().subscribe({
      next: (value) => { this.inwardReportController.toYearEndDate = value;  },
      error: (error: unknown) => { console.error('inwardReportController.toYearEndDate', error); },
    });
    this.inwardReportControllerApi.getAdmissionReportProcessedBy().subscribe({
      next: (value) => { this.inwardReportController.admissionReportProcessedBy = value;  },
      error: (error: unknown) => { console.error('inwardReportController.admissionReportProcessedBy', error); },
    });
    this.inwardReportControllerApi.getAdmissionReportProcessedAt().subscribe({
      next: (value) => { this.inwardReportController.admissionReportProcessedAt = value;  },
      error: (error: unknown) => { console.error('inwardReportController.admissionReportProcessedAt', error); },
    });
    this.inwardReportControllerApi.getSpecialtyLineChartModel().subscribe({
      next: (value) => { this.inwardReportController.specialtyLineChartModel = value;  },
      error: (error: unknown) => { console.error('inwardReportController.specialtyLineChartModel', error); },
    });
    this.inwardReportControllerApi.getSpecialtyBarChartModel().subscribe({
      next: (value) => { this.inwardReportController.specialtyBarChartModel = value;  },
      error: (error: unknown) => { console.error('inwardReportController.specialtyBarChartModel', error); },
    });
    this.inwardReportControllerApi.getLineChartModel().subscribe({
      next: (value) => { this.inwardReportController.lineChartModel = value;  },
      error: (error: unknown) => { console.error('inwardReportController.lineChartModel', error); },
    });
    this.inwardReportControllerApi.getBarChartModel().subscribe({
      next: (value) => { this.inwardReportController.barChartModel = value;  },
      error: (error: unknown) => { console.error('inwardReportController.barChartModel', error); },
    });
  }
}
