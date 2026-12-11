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
import { PatientInvestigationControllerApi } from '../api/patient-investigation-controller.api';

@Component({
  selector: 'app-sample-separate',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="sampleSeparateAndCreateNewSample()" data-legacy-body>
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
      <!-- TODO(widget): output bound to patientInvestigationController.currentPatientSample.id not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientInvestigationController.currentPatientSample.tube.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientInvestigationController.currentPatientSample.bill.patient.person.nameWithTitle not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientInvestigationController.currentPatientSample.bill.patient.person.ageAsString not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientInvestigationController.currentPatientSample.bill.patient.person.sex.label not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientInvestigationController.currentPatientSample.bill.patient.person.mobile not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientInvestigationController.currentPatientSample.bill.patient.person.phone not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientInvestigationController.currentPatientSample.bill.deptId not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientInvestigationController.currentPatientSample.bill.createdAt not emitted: endpoint_not_available -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="comments" type="text" formControlName="comments" placeholder="Sample Separation Reason" />
        <button type="submit" [disabled]="submitting()">Separate and Create New Sample</button>
      }
      <button type="button" routerLink="/generate-barcode-p">generate-barcode-p</button>
    </form>
  `,
})
export class SampleSeparateComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    comments: [''],
  });


  protected patientInvestigationController: { comments: string | null } = { comments: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly patientInvestigationControllerApi: PatientInvestigationControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-lab-sample-separate-xhtml');
    this.patientInvestigationControllerApi.getComments().subscribe({
      next: (value) => { this.patientInvestigationController.comments = value; if (value != null) { this.form.patchValue({ comments: value }); } },
      error: (error: unknown) => { console.error('patientInvestigationController.comments', error); },
    });
  }

  protected sampleSeparateAndCreateNewSample(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/lab/sample_separate.xhtml)
    const body: string = this.form.getRawValue().comments;
    this.patientInvestigationControllerApi.sampleSeparateAndCreateNewSample(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('sampleSeparateAndCreateNewSample', error);
        this.submitting.set(false);
      },
    });
  }
}
