import { ChangeDetectionStrategy, Component } from '@angular/core';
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
import { PatientReportUploadControllerApi } from '../api/patient-report-upload-controller.api';

@Component({
  selector: 'app-upload-patient-report',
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
      <!-- TODO(ui_text): content_outside_define -->
      <!-- TODO(widget): p:autoComplete bound to referenceInstitution not emitted: widget_attributes_unsupported (maxResults, scrollHeight) -->
      <!-- TODO(widget): p:autoComplete bound to referredBy not emitted: entity_converter_not_proven:source_shape (maxResults, scrollHeight) -->
      <label>Billed Time</label>
      <!-- TODO(widget): p:calendar bound to createdAt not emitted: widget_type_unproven -->
      <label>Sampled Time</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="sampledAt" type="text" formControlName="sampledAt" />
      <!-- TODO(widget-attributes): attributes bound to sampledAt not reproduced: pattern -->
      <label>Sent to Lab Time</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="sampleSentAt" type="text" formControlName="sampleSentAt" />
      <!-- TODO(widget-attributes): attributes bound to sampleSentAt not reproduced: pattern -->
      <label>File Uploaded Time</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="dataEntryAt" type="text" formControlName="dataEntryAt" />
      <!-- TODO(widget-attributes): attributes bound to dataEntryAt not reproduced: pattern -->
      <label>File Uploaded By</label>
      <span>{{ displayValues.nameWithTitle }}</span>
      <label>Approved Time</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="approveAt" type="text" formControlName="approveAt" />
      <!-- TODO(widget-attributes): attributes bound to approveAt not reproduced: pattern -->
      <label>Approved By</label>
      <span>{{ displayValues.nameWithTitle }}</span>
      <button type="button" (click)="reportApproval()" [disabled]="submitting()">Approval</button>
      <button type="button" (click)="reportApprovalCancel()" [disabled]="submitting()">Cancel Approval</button>
      <!-- TODO(widget): p:fileUpload bound to file not emitted: widget_not_proven -->
      <button type="button" (click)="uploadReport()" [disabled]="submitting()">Upload and Save</button>
      <button type="button" (click)="removeUploadedFile()" [disabled]="submitting()">Remove Uploaded File</button>
      <!-- TODO(widget): p:media bound to pdfReportStream not emitted: widget_not_proven -->
      <!-- TODO(widget): p:graphicImage bound to imageReportStream not emitted: widget_not_proven -->
      <button type="button" routerLink="/generate-barcode-p">generate-barcode-p</button>
      <!-- TODO(p:commandButton class=ui-button-warning event=action update=uploadMessages preview uploadFile reportData) bound to patientReportUploadController.uploadReport: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class UploadPatientReportComponent {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { nameWithTitle: string } = { nameWithTitle: '' };
  protected readonly form = this.fb.nonNullable.group({
    sampledAt: [null as string | null],
    sampleSentAt: [null as string | null],
    dataEntryAt: [null as string | null],
    approveAt: [null as string | null],
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly patientReportUploadControllerApi: PatientReportUploadControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-lab-upload-patient-report-xhtml');
  }

  protected reportApproval(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.patientReportUploadControllerApi.reportApproval().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('reportApproval', error);
        this.submitting.set(false);
      },
    });
  }

  protected reportApprovalCancel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.patientReportUploadControllerApi.reportApprovalCancel().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('reportApprovalCancel', error);
        this.submitting.set(false);
      },
    });
  }

  protected uploadReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/lab/upload_patient_report.xhtml)
    this.patientReportUploadControllerApi.uploadReport().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('uploadReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected removeUploadedFile(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.patientReportUploadControllerApi.removeUploadedFile().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('removeUploadedFile', error);
        this.submitting.set(false);
      },
    });
  }
}
