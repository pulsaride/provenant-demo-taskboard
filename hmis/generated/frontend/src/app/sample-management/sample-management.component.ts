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
import { PatientInvestigationControllerApi } from '../api/patient-investigation-controller.api';

@Component({
  selector: 'app-sample-management',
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
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <button type="button" (click)="navigateToPrintBarcodeFromMenu()" [disabled]="submitting()">To Barcode Printing</button>
        <label class="mx-2">From Date</label>
        <!-- TODO(widget): p:calendar bound to fromDate not emitted: widget_type_unproven (inputStyleClass) -->
        <label class="mx-2">To Date</label>
        <!-- TODO(widget): p:calendar bound to toDate not emitted: widget_type_unproven (inputStyleClass) -->
        <button type="button" (click)="listPatientInvestigationAwaitingSamplling()" [disabled]="submitting()">List to Collect</button>
        <button type="button" (click)="listPatientInvestigationsWhereSamplingCompleting()" [disabled]="submitting()">List Collected</button>
        <button type="button" (click)="navigateToListPatientSamples()" [disabled]="submitting()">To List Samples</button>
      <!-- TODO(widget): p:dataTable bound to patientInvestigationController.lstForSampleManagement not emitted: table_attributes_unsupported (column:sortBy, lazy) -->
      }
      <!-- TODO(f:ajax event=change process=chkSampledOutside update=calSampledDate institution) bound to smpIx.sampleOutside: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action process=chkSampledOutside calSampledDate btnSample update=&#64;all) bound to patientInvestigationController.markAsSampled: ajax_process_target_unresolved:chkSampledOutside -->
      <!-- TODO(p:commandButton event=action process=chkSampledOutside calSampledDate btnSampleRevert update=&#64;all) bound to patientInvestigationController.revertMarkedSample: ajax_process_target_unresolved:chkSampledOutside -->
    </form>
  `,
})
export class SampleManagementComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected patientInvestigationController: { fromDate: string | null; toDate: string | null; sampledOutsideDate: string | null } = { fromDate: null, toDate: null, sampledOutsideDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly patientInvestigationControllerApi: PatientInvestigationControllerApi,
  ) {}
  // TODO(nav): outcome null -> no navigation, the page is shown again; action method navigateToPrintBarcodesFromSampellingPage(path): argument binding unproven, no call emitted (source: src/main/webapp/lab/sample_management.xhtml)
  // TODO(nav): outcome "/lab/sample_barcode_printing" -> /sample-barcode-printing; action method navigateToPrintBarcodesFromSampellingPage(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/lab/sample_management.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-lab-sample-management-xhtml');
    this.patientInvestigationControllerApi.getFromDate().subscribe({
      next: (value) => { this.patientInvestigationController.fromDate = value; /* TODO(read): scalar_control_not_proven: patientInvestigationController.fromDate */ },
      error: (error: unknown) => { console.error('patientInvestigationController.fromDate', error); },
    });
    this.patientInvestigationControllerApi.getToDate().subscribe({
      next: (value) => { this.patientInvestigationController.toDate = value; /* TODO(read): scalar_control_not_proven: patientInvestigationController.toDate */ },
      error: (error: unknown) => { console.error('patientInvestigationController.toDate', error); },
    });
    this.patientInvestigationControllerApi.getSampledOutsideDate().subscribe({
      next: (value) => { this.patientInvestigationController.sampledOutsideDate = value; /* TODO(read): scalar_control_not_proven: patientInvestigationController.sampledOutsideDate */ },
      error: (error: unknown) => { console.error('patientInvestigationController.sampledOutsideDate', error); },
    });
  }

  protected navigateToPrintBarcodeFromMenu(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: patientInvestigationController.navigateToPrintBarcodeFromMenu
    // business logic not yet extracted for navigateToPrintBarcodeFromMenu — see eir::uir's module docs
    console.warn("navigateToPrintBarcodeFromMenu: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /sample-barcode-printing; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/lab/sample_management.xhtml)
    this.submitting.set(false);
  }

  protected listPatientInvestigationAwaitingSamplling(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: patientInvestigationController.listPatientInvestigationAwaitingSamplling
    // business logic not yet extracted for listPatientInvestigationAwaitingSamplling — see eir::uir's module docs
    console.warn("listPatientInvestigationAwaitingSamplling: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected listPatientInvestigationsWhereSamplingCompleting(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: patientInvestigationController.listPatientInvestigationsWhereSamplingCompleting
    // business logic not yet extracted for listPatientInvestigationsWhereSamplingCompleting — see eir::uir's module docs
    console.warn("listPatientInvestigationsWhereSamplingCompleting: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToListPatientSamples(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: patientSampleController.navigateToListPatientSamples
    // business logic not yet extracted for navigateToListPatientSamples — see eir::uir's module docs
    console.warn("navigateToListPatientSamples: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /patient-samples; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/lab/sample_management.xhtml)
    this.submitting.set(false);
  }
}
