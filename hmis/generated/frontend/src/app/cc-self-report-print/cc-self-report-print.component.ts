import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { LaboratoryManagementControllerApi } from '../api/laboratory-management-controller.api';
import { PatientReportControllerApi } from '../api/patient-report-controller.api';

@Component({
  selector: 'app-cc-self-report-print',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, EzcompLoginComponent, FirstLoginComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="addIssueHistory()" data-legacy-body>
      <!-- TODO(ui_text): head_not_carried:meta -->
      <!-- TODO(ui_text): head_not_carried:title -->
      <!-- TODO(ui_text): html_element_not_carried:style -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <div class="d-flex justify-content-center align-items-center">
        <div class="ui-growl ui-widget" id="growl">
          @for (message of facesMessages.list(); track $index) {
            <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
              <div class="ui-growl-item">
                <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
              </div>
            </div>
          }
        </div>
      </div>
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g59') && gates.gate('g1')) {
        <app-ezcomp-login></app-ezcomp-login>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1524')) {
        <app-my-authenticator></app-my-authenticator>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1518')) {
        <app-select-department></app-select-department>
      }
      @if (gates.gate('g66') && gates.gate('g1515')) {
        <app-first-login></app-first-login>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g61')) {
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(widget): output bound to patientReportController.currentPatientReport.patientInvestigation.investigation.name not emitted: endpoint_not_available -->
        <button type="submit" [disabled]="submitting()">Handover to Patient</button>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="showBackground" type="checkbox" formControlName="showBackground" />
      @if (form.get('showBackground')?.value) {<label for="showBackground">Yes</label>} @else {<label for="showBackground">No</label>}
        <!-- TODO(widget-attributes): attributes bound to showBackground not reproduced: class -->
      <!-- TODO(widget): output bound to patientReportController.currentPatientReport.patientInvestigation.billItem.bill.patient.person.nameWithTitle not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientReportController.currentPatientReport.patientInvestigation.investigation.name not emitted: endpoint_not_available -->
      }
      <!-- TODO(p:commandButton class=ui-button-channelling event=action onclick=downloadPdf()) bound to offset:4466: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-channelling event=action onclick=downloadPdf()) bound to offset:4466: ajax_script_not_carried:onclick -->
      <!-- TODO(p:ajax event=change process=&#64;this update=divPrint) bound to showBackground: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class CcSelfReportPrintComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    showBackground: [false],
  });


  protected patientReportController: { showBackground: boolean | null } = { showBackground: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    private readonly laboratoryManagementControllerApi: LaboratoryManagementControllerApi,
    private readonly patientReportControllerApi: PatientReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-collecting-centre-cc-self-report-print-xhtml');
    this.patientReportControllerApi.getShowBackground().subscribe({
      next: (value) => { this.patientReportController.showBackground = value; /* TODO(read): scalar_control_not_proven: patientReportController.showBackground */ },
      error: (error: unknown) => { console.error('patientReportController.showBackground', error); },
    });
  }

  protected addIssueHistory(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.laboratoryManagementControllerApi.addIssueHistory().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('addIssueHistory', error);
        this.submitting.set(false);
      },
    });
  }
}
