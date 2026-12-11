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
import { AdmissionControllerApi } from '../api/admission-controller.api';
import { InpatientClinicalDataControllerApi } from '../api/inpatient-clinical-data-controller.api';
import { InpatientClinicalDataControllerClinicalAssessmentsView } from '../api/models';

@Component({
  selector: 'app-inward-clinical-assessment-list',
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
        <div class="row">
          <div class="col-12 px-4">
            <button type="button" (click)="navigateToAdmissionProfilePage()" [disabled]="submitting()">Back to Inpatient Dashboard <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener --></button>
            <!-- TODO(widget): f:setPropertyActionListener bound to parentAdmission not emitted: widget_not_proven -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="newClinicalAssessment()" [disabled]="submitting()">New Clinical Assessment</button>
          </div>
        </div>
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <label>Patient: </label>
        <label>BHT: </label>
      <!-- TODO(widget): output bound to inpatientClinicalDataController.parentAdmission.bhtNo not emitted: endpoint_not_available -->
        <label>Admission Date: </label>
        <table>
          <thead>
            <tr>
              <th>Date / Time</th>
              <th>Department</th>
              <th>BP</th>
              <th>Temp (°C)</th>
              <th>PR</th>
              <th>SpO2 (%)</th>
              <th>Summary</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            @for (assessment of pageOf(inpatientClinicalDataController.clinicalAssessments, tablePage1(), tableSize1()); track $index) {
              <tr>
                <td>
                    <!-- TODO(ui_text): cell_value_type_not_proven:Date -->
                </td>
                <td>
                    {{ assessment.department?.name }}
                </td>
                <td>
                    {{ assessment.bp }}
                </td>
                <td>
                    <!-- TODO(ui_text): cell_value_type_not_proven:Double -->
                </td>
                <td>
                    {{ assessment.pr }}
                </td>
                <td>
                    <!-- TODO(ui_text): cell_value_type_not_proven:Double -->
                </td>
                <td>
                </td>
                <td>
      <!-- TODO(widget): p:command bound to viewClinicalAssessment not emitted: row_command_not_carried:row_argument -->
      <!-- TODO(widget): p:command bound to editClinicalAssessment not emitted: row_command_not_carried:row_argument -->
                </td>
              </tr>
            }
            @if ((inpatientClinicalDataController.clinicalAssessments ?? []).length === 0) {
              <tr>
                <td colspan="8">No Clinical Assessments recorded yet.</td>
              </tr>
            }
          </tbody>
        </table>
        <nav class="paginator">
          <span class="report">({{ tablePage1() + 1 }} of {{ pageCount(inpatientClinicalDataController.clinicalAssessments, tableSize1()) }})</span>
          <button type="button" aria-label="first" (click)="goToPage(tablePage1, 0, pageCount(inpatientClinicalDataController.clinicalAssessments, tableSize1()))"></button>
          <button type="button" aria-label="previous" (click)="goToPage(tablePage1, tablePage1() - 1, pageCount(inpatientClinicalDataController.clinicalAssessments, tableSize1()))"></button>
          @for (n of pageNumbers(inpatientClinicalDataController.clinicalAssessments, tableSize1()); track n) {
            <span class="ui-paginator-page" role="button" tabindex="0" (click)="tablePage1.set(n - 1)" (keydown.enter)="tablePage1.set(n - 1)">{{ n }}</span>
          }
          <button type="button" aria-label="next" (click)="goToPage(tablePage1, tablePage1() + 1, pageCount(inpatientClinicalDataController.clinicalAssessments, tableSize1()))"></button>
          <button type="button" aria-label="last" (click)="goToPage(tablePage1, pageCount(inpatientClinicalDataController.clinicalAssessments, tableSize1()) - 1, pageCount(inpatientClinicalDataController.clinicalAssessments, tableSize1()))"></button>
        </nav>
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      }
    </form>
  `,
})
export class InwardClinicalAssessmentListComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected inpatientClinicalDataController: { clinicalAssessments: InpatientClinicalDataControllerClinicalAssessmentsView[] } = { clinicalAssessments: [] };

  protected readonly tablePage1 = signal(0);
  protected readonly tableSize1 = signal(10);

  protected pageOf<T>(rows: readonly T[] | null | undefined, page: number, size: number): T[] {
    const all = rows ?? [];
    return size > 0 ? all.slice(page * size, page * size + size) : [...all];
  }

  protected pageCount(rows: readonly unknown[] | null | undefined, size: number): number {
    return size > 0 ? Math.max(1, Math.ceil((rows ?? []).length / size)) : 1;
  }

  protected pageNumbers(rows: readonly unknown[] | null | undefined, size: number): number[] {
    return Array.from({ length: this.pageCount(rows, size) }, (_, i) => i + 1);
  }

  protected goToPage(target: { set(value: number): void }, page: number, count: number): void {
    target.set(Math.min(Math.max(page, 0), count - 1));
  }

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    private readonly admissionControllerApi: AdmissionControllerApi,
    private readonly inpatientClinicalDataControllerApi: InpatientClinicalDataControllerApi,
  ) {}
  // TODO(nav): outcome "/inward/inward_clinical_assessment?faces-redirect=true" -> /inward-clinical-assessment; action method editClinicalAssessment(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/inward/inward_clinical_assessment_list.xhtml)
  // TODO(nav): outcome "/inward/inward_clinical_assessment?faces-redirect=true" -> /inward-clinical-assessment; action method viewClinicalAssessment(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/inward/inward_clinical_assessment_list.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-inward-clinical-assessment-list-xhtml');
    this.inpatientClinicalDataControllerApi.getClinicalAssessments().subscribe({
      next: (value) => { this.inpatientClinicalDataController.clinicalAssessments = value;  },
      error: (error: unknown) => { console.error('inpatientClinicalDataController.clinicalAssessments', error); },
    });
  }

  protected navigateToAdmissionProfilePage(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_clinical_assessment_list.xhtml)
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

  protected newClinicalAssessment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.inpatientClinicalDataControllerApi.newClinicalAssessment().subscribe({
      next: () => {
        void this.router.navigateByUrl('/inward-clinical-assessment');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('newClinicalAssessment', error);
        this.submitting.set(false);
      },
    });
  }
}
