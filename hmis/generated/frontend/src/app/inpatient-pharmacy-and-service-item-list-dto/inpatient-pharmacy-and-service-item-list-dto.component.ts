import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { InwardReportControllerBhtApi } from '../api/inward-report-controller-bht.api';
import { InwardReportControllerBhtPharmacyIssueDtosToPatientEncounterView, InwardReportControllerBhtServiceIssueDtosToPatientEncounterView } from '../api/models';

@Component({
  selector: 'app-inpatient-pharmacy-and-service-item-list-dto',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="navigateToAdmissionProfile()" data-legacy-body>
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
        <div class="ui-growl ui-widget" id="inpatientPharmacyAndServiceReportGrowl">
          @for (message of facesMessages.list(); track $index) {
            <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
              <div class="ui-growl-item">
                <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
              </div>
            </div>
          }
        </div>
        <div class="ui-panel">
          <div class="ui-panel-titlebar">
            <span class="ui-panel-title">
              <label class="m-2">&#160;&#160;&#160;Inpatient Pharmacy &amp; Services Summary</label>
              <button type="submit" [disabled]="submitting()">Inpatient Dashboard </button>
            </span>
          </div>
          <div class="ui-panel-content">
            <!-- TODO(ui_text): html_element_not_carried:style -->
            <div class="row">
              <div class="col-3">
                <div class="m-1">
                  <!-- TODO(ui_text): layout_attributes_unsupported:class -->
                  <div class="row">
                    <div class="col-md-5"><label>Name</label></div>
                    <div class="col-md-1 justify-content-end d-flex"><label class="mx-2">:</label></div>
                    <div class="col-md-6"><!-- TODO(widget): output bound to admissionController.current.patient.person.nameWithTitle not emitted: endpoint_not_available --></div>
                    <div class="col-md-5"><label>Gender</label></div>
                    <div class="col-md-1 justify-content-end d-flex"><label class="mx-2">:</label></div>
                    <div class="col-md-6"><!-- TODO(widget): output bound to admissionController.current.patient.person.sex not emitted: endpoint_not_available --></div>
                    <div class="col-md-5"><label>Age</label></div>
                    <div class="col-md-1 justify-content-end d-flex"><label class="mx-2">:</label></div>
                    <div class="col-md-6"><!-- TODO(widget): output bound to admissionController.current.patient.person.ageAsString not emitted: endpoint_not_available --></div>
                    <div class="col-md-5"><label>Mobile No.</label></div>
                    <div class="col-md-1 justify-content-end d-flex"><label class="mx-2">:</label></div>
                    <div class="col-md-6"><!-- TODO(widget): output bound to admissionController.current.patient.person.mobile not emitted: endpoint_not_available --></div>
                    <div class="col-md-5"><label>Phone No.</label></div>
                    <div class="col-md-1 justify-content-end d-flex"><label class="mx-2">:</label></div>
                    <div class="col-md-6"><!-- TODO(widget): output bound to admissionController.current.patient.person.phone not emitted: endpoint_not_available --></div>
                    <div class="col-md-5"><label>NIC</label></div>
                    <div class="col-md-1 justify-content-end d-flex"><label class="mx-2">:</label></div>
                    <div class="col-md-6"><!-- TODO(ui_text): text_expression_not_carried --></div>
                  </div>
                </div>
                <div class="m-1"><!-- TODO(ui_text): component_library_not_modelled --></div>
              </div>
              <div class="col-9">
                <!-- TODO(ui_text): layout_attributes_unsupported:class -->
      <!-- TODO(widget): p:dataTable bound to inwardReportControllerBht.pharmacyIssueDtosToPatientEncounter not emitted: table_attributes_unsupported (column:headerText) -->
                <div class="ui-panel">
                  <div class="ui-panel-titlebar"><span class="ui-panel-title"><label>&#160;&#160;&#160;Services</label><!-- TODO(ui_text): command_text_not_carried --><!-- TODO(ui_text): command_text_not_carried --></span></div>
                  <div class="ui-panel-content">
      <!-- TODO(widget): p:dataTable bound to inwardReportControllerBht.serviceIssueDtosToPatientEncounter not emitted: table_attributes_unsupported (column:headerText) -->
                  </div>
                </div>
                <div class="ui-panel">
                  <div class="ui-panel-titlebar"><span class="ui-panel-title"><label>&#160;&#160;&#160;Combined Total</label></span></div>
                  <div class="ui-panel-content">
                    <div class="row">
                      <div class="col-md-6 text-right font-weight-bold">
                        <label>Pharmacy Total:</label>
                        <span>{{ displayValues.pharmacyIssueDtosToPatientEncounterNetTotal }}</span>
                      </div>
                      <div class="col-md-6 text-right font-weight-bold">
                        <label>Services Total:</label>
                        <span>{{ displayValues.serviceIssueDtosToPatientEncounterNetTotal }}</span>
                      </div>
                      <div class="col-md-12 text-right" style="border-top: 2px solid #333; margin-top: 6px; padding-top: 6px;"><label>Grand Total:</label><!-- TODO(ui_text): output_label_text_not_carried --></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      }
    </form>
  `,
})
export class InpatientPharmacyAndServiceItemListDtoComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { pharmacyIssueDtosToPatientEncounterNetTotal: number; serviceIssueDtosToPatientEncounterNetTotal: number } = { pharmacyIssueDtosToPatientEncounterNetTotal: 0, serviceIssueDtosToPatientEncounterNetTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected inwardReportControllerBht: { pharmacyIssueDtosToPatientEncounterNetTotal: number | null; serviceIssueDtosToPatientEncounterNetTotal: number | null; pharmacyIssueDtosToPatientEncounter: InwardReportControllerBhtPharmacyIssueDtosToPatientEncounterView[]; serviceIssueDtosToPatientEncounter: InwardReportControllerBhtServiceIssueDtosToPatientEncounterView[] } = { pharmacyIssueDtosToPatientEncounterNetTotal: null, serviceIssueDtosToPatientEncounterNetTotal: null, pharmacyIssueDtosToPatientEncounter: [], serviceIssueDtosToPatientEncounter: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    private readonly inwardReportControllerBhtApi: InwardReportControllerBhtApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-reports-inpatient-pharmacy-and-service-item-list-dto-xhtml');
    this.inwardReportControllerBhtApi.getPharmacyIssueDtosToPatientEncounterNetTotal().subscribe({
      next: (value) => { this.inwardReportControllerBht.pharmacyIssueDtosToPatientEncounterNetTotal = value;  },
      error: (error: unknown) => { console.error('inwardReportControllerBht.pharmacyIssueDtosToPatientEncounterNetTotal', error); },
    });
    this.inwardReportControllerBhtApi.getServiceIssueDtosToPatientEncounterNetTotal().subscribe({
      next: (value) => { this.inwardReportControllerBht.serviceIssueDtosToPatientEncounterNetTotal = value;  },
      error: (error: unknown) => { console.error('inwardReportControllerBht.serviceIssueDtosToPatientEncounterNetTotal', error); },
    });
    this.inwardReportControllerBhtApi.getPharmacyIssueDtosToPatientEncounter().subscribe({
      next: (value) => { this.inwardReportControllerBht.pharmacyIssueDtosToPatientEncounter = value;  },
      error: (error: unknown) => { console.error('inwardReportControllerBht.pharmacyIssueDtosToPatientEncounter', error); },
    });
    this.inwardReportControllerBhtApi.getServiceIssueDtosToPatientEncounter().subscribe({
      next: (value) => { this.inwardReportControllerBht.serviceIssueDtosToPatientEncounter = value;  },
      error: (error: unknown) => { console.error('inwardReportControllerBht.serviceIssueDtosToPatientEncounter', error); },
    });
  }

  protected navigateToAdmissionProfile(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/inward/reports/inpatient_pharmacy_and_service_item_list_dto.xhtml)
    this.inwardReportControllerBhtApi.navigateToAdmissionProfile().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToAdmissionProfile', error);
        this.submitting.set(false);
      },
    });
  }
}
