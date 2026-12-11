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
import { InwardReportControllerBhtPharmacyIssueDtosToPatientEncounterView } from '../api/models';

@Component({
  selector: 'app-inpatient-pharmacy-item-list-dto',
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
        <div class="ui-growl ui-widget" id="inpatientDashboardGrowl">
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
              <label class="m-2">&#160;&#160;&#160;Inpatient Dashboard (DTO - Optimized)</label>
              <!-- TODO(ui_text): command_text_not_carried -->
              <!-- TODO(ui_text): command_text_not_carried -->
              <button type="button" (click)="navigateToAdmissionProfile()" [disabled]="submitting()">Inpatient Dashboard </button>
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
              <div class="col-9 ">
                <div class="ui-panel">
                  <div class="ui-panel-titlebar">
                    <span class="ui-panel-title">
                      <label>Medicine Issued Department</label>
                      <!-- TODO(ui_text): label_not_extracted -->
                      <select id="department" formControlName="department">
                        <option [ngValue]="null">All Departments</option>
                        <!-- TODO(options): not emitted: item_attributes_unsupported -->
                      </select>
                      <!-- TODO(widget-attributes): attributes bound to department not reproduced: class, filter -->
                      <button type="button" (click)="navigateToInpatientPharmacyItemListDto()" [disabled]="submitting()">Process <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener --></button>
                      <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
                    </span>
                  </div>
                  <div class="ui-panel-content">
      <!-- TODO(widget): p:dataTable bound to inwardReportControllerBht.pharmacyIssueDtosToPatientEncounter not emitted: table_attributes_unsupported (column:headerText, column:rendered) -->
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      }
      <!-- TODO(p:commandButton class=ui-button-success event=action) bound to inwardReportControllerBht.navigateToInpatientPharmacyItemListDto: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class InpatientPharmacyItemListDtoComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected inwardReportControllerBht: { pharmacyIssueDtosToPatientEncounterGrossTotal: number | null; pharmacyIssueDtosToPatientEncounterDiscountTotal: number | null; pharmacyIssueDtosToPatientEncounterServiceChargeTotal: number | null; pharmacyIssueDtosToPatientEncounterNetTotal: number | null; pharmacyIssueDtosToPatientEncounter: InwardReportControllerBhtPharmacyIssueDtosToPatientEncounterView[] } = { pharmacyIssueDtosToPatientEncounterGrossTotal: null, pharmacyIssueDtosToPatientEncounterDiscountTotal: null, pharmacyIssueDtosToPatientEncounterServiceChargeTotal: null, pharmacyIssueDtosToPatientEncounterNetTotal: null, pharmacyIssueDtosToPatientEncounter: [] };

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
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-reports-inpatient-pharmacy-item-list-dto-xhtml');
    this.inwardReportControllerBhtApi.getPharmacyIssueDtosToPatientEncounterGrossTotal().subscribe({
      next: (value) => { this.inwardReportControllerBht.pharmacyIssueDtosToPatientEncounterGrossTotal = value;  },
      error: (error: unknown) => { console.error('inwardReportControllerBht.pharmacyIssueDtosToPatientEncounterGrossTotal', error); },
    });
    this.inwardReportControllerBhtApi.getPharmacyIssueDtosToPatientEncounterDiscountTotal().subscribe({
      next: (value) => { this.inwardReportControllerBht.pharmacyIssueDtosToPatientEncounterDiscountTotal = value;  },
      error: (error: unknown) => { console.error('inwardReportControllerBht.pharmacyIssueDtosToPatientEncounterDiscountTotal', error); },
    });
    this.inwardReportControllerBhtApi.getPharmacyIssueDtosToPatientEncounterServiceChargeTotal().subscribe({
      next: (value) => { this.inwardReportControllerBht.pharmacyIssueDtosToPatientEncounterServiceChargeTotal = value;  },
      error: (error: unknown) => { console.error('inwardReportControllerBht.pharmacyIssueDtosToPatientEncounterServiceChargeTotal', error); },
    });
    this.inwardReportControllerBhtApi.getPharmacyIssueDtosToPatientEncounterNetTotal().subscribe({
      next: (value) => { this.inwardReportControllerBht.pharmacyIssueDtosToPatientEncounterNetTotal = value;  },
      error: (error: unknown) => { console.error('inwardReportControllerBht.pharmacyIssueDtosToPatientEncounterNetTotal', error); },
    });
    this.inwardReportControllerBhtApi.getPharmacyIssueDtosToPatientEncounter().subscribe({
      next: (value) => { this.inwardReportControllerBht.pharmacyIssueDtosToPatientEncounter = value;  },
      error: (error: unknown) => { console.error('inwardReportControllerBht.pharmacyIssueDtosToPatientEncounter', error); },
    });
  }

  protected navigateToAdmissionProfile(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/inward/reports/inpatient_pharmacy_item_list_dto.xhtml)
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

  protected navigateToInpatientPharmacyItemListDto(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/inward/reports/inpatient_pharmacy_item_list_dto.xhtml)
    // TODO(nav): outcome "/inward/reports/inpatient_pharmacy_item_list_dto?faces-redirect=true" -> /inpatient-pharmacy-item-list-dto; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/inward/reports/inpatient_pharmacy_item_list_dto.xhtml)
    this.inwardReportControllerBhtApi.navigateToInpatientPharmacyItemListDto().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToInpatientPharmacyItemListDto', error);
        this.submitting.set(false);
      },
    });
  }
}
