import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { LaboratoryManagementControllerApi } from '../api/laboratory-management-controller.api';

@Component({
  selector: 'app-lab-test-history',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, EzcompLoginComponent, FirstLoginComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="navigateToBackFormPatientReportEditingView()" data-legacy-body>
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
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <button type="submit" [disabled]="submitting()">navigateToBackFormPatientReportEditingView</button>
        <!-- TODO(ui_text): command_text_not_extracted -->
      <!-- TODO(widget): output bound to patientInvestigationController.current.billItem.bill.patient.person.nameWithTitle not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientInvestigationController.current.billItem.bill.patient.person.sex.shortLabel not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientInvestigationController.current.billItem.bill.patient.person.ageYearsComponent not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientInvestigationController.current.billItem.bill.patient.person.ageMonthsComponent not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientInvestigationController.current.billItem.bill.patient.phn not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientInvestigationController.current.billItem.bill.patientEncounter.currentPatientRoom.roomFacilityCharge.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientInvestigationController.current.billItem.bill.patientEncounter.bhtNo not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientInvestigationController.current.billItem.bill.deptId not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientInvestigationController.current.billItem.item.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientInvestigationController.current.billItem.item.name not emitted: endpoint_not_available -->
      }
      <!-- TODO(p:commandButton class=ui-button-danger event=action) bound to laboratoryManagementController.navigateToBackFormPatientReportEditingView: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class LabTestHistoryComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    private readonly laboratoryManagementControllerApi: LaboratoryManagementControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-lab-lab-test-history-xhtml');
  }

  protected navigateToBackFormPatientReportEditingView(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome "/lab/generate_barcode_p?faces-redirect=true" -> /generate-barcode-p; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/lab/lab_test_history.xhtml)
    // TODO(nav): outcome "/lab/laboratory_doctor_dashboard?faces-redirect=true" -> /laboratory-doctor-dashboard; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/lab/lab_test_history.xhtml)
    // TODO(nav): outcome "/lab/laboratory_management_dashboard?faces-redirect=true" -> /laboratory-management-dashboard; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/lab/lab_test_history.xhtml)
    // TODO(nav): outcome "/lab/search_for_reporting_ondemand?faces-redirect=true" -> /search-for-reporting-ondemand; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/lab/lab_test_history.xhtml)
    this.laboratoryManagementControllerApi.navigateToBackFormPatientReportEditingView().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToBackFormPatientReportEditingView', error);
        this.submitting.set(false);
      },
    });
  }
}
