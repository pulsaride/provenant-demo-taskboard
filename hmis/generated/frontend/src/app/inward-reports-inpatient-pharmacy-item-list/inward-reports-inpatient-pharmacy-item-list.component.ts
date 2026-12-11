import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { FacesMessages } from '../messages/faces-messages.service';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { AdmissionControllerApi } from '../api/admission-controller.api';
import { InwardReportControllerBhtApi } from '../api/inward-report-controller-bht.api';

@Component({
  selector: 'app-inward-reports-inpatient-pharmacy-item-list',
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
              <label class="m-2">&#160;&#160;&#160;Inpatient Dashboard</label>
              <!-- TODO(ui_text): command_text_not_carried -->
              <!-- TODO(ui_text): command_text_not_carried -->
              <button type="button" (click)="navigateToSearchAdmissions()" [disabled]="submitting()">Inpatient Dashboard </button>
            </span>
          </div>
          <div class="ui-panel-content">
            <!-- TODO(ui_text): html_element_not_carried:style -->
            <div class="row">
              <div class="col-3">
                <div class="m-1"><!-- TODO(ui_text): component_library_not_modelled --></div>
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
                      <button type="button" (click)="navigateToInpatientPharmacyItemList()" [disabled]="submitting()">Process <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener --></button>
                      <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
                    </span>
                  </div>
                  <div class="ui-panel-content">
      <!-- TODO(widget): p:dataTable bound to inwardReportControllerBht.pharmacyIssueBillItemsToPatientEncounter not emitted: table_attributes_unsupported (column:headerText) -->
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      }
      <!-- TODO(p:commandButton class=ui-button-secondary m-1 event=action) bound to admissionController.navigateToSearchAdmissions: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-success event=action) bound to inwardReportControllerBht.navigateToInpatientPharmacyItemListDto: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-warning event=action) bound to inwardReportControllerBht.navigateToInpatientPharmacyItemList: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class InwardReportsInpatientPharmacyItemListComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected inwardReportControllerBht: { pharmacyIssueBillItemsToPatientEncounterNetTotal: number | null } = { pharmacyIssueBillItemsToPatientEncounterNetTotal: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    private readonly admissionControllerApi: AdmissionControllerApi,
    private readonly inwardReportControllerBhtApi: InwardReportControllerBhtApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-reports-inpatient-pharmacy-item-list-xhtml');
    this.inwardReportControllerBhtApi.getPharmacyIssueBillItemsToPatientEncounterNetTotal().subscribe({
      next: (value) => { this.inwardReportControllerBht.pharmacyIssueBillItemsToPatientEncounterNetTotal = value;  },
      error: (error: unknown) => { console.error('inwardReportControllerBht.pharmacyIssueBillItemsToPatientEncounterNetTotal', error); },
    });
  }

  protected navigateToSearchAdmissions(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.admissionControllerApi.navigateToSearchAdmissions().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/inpatient-search');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToSearchAdmissions', error);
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
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/inward/reports/inpatient_pharmacy_item_list.xhtml)
    // TODO(nav): outcome "/inward/reports/inpatient_pharmacy_item_list_dto?faces-redirect=true" -> /inpatient-pharmacy-item-list-dto; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/inward/reports/inpatient_pharmacy_item_list.xhtml)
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

  protected navigateToInpatientPharmacyItemList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/inward/reports/inpatient_pharmacy_item_list.xhtml)
    // TODO(nav): outcome "/inward/reports/inpatient_pharmacy_item_list?faces-redirect=true" -> /inward-reports-inpatient-pharmacy-item-list; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/inward/reports/inpatient_pharmacy_item_list.xhtml)
    this.inwardReportControllerBhtApi.navigateToInpatientPharmacyItemList().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToInpatientPharmacyItemList', error);
        this.submitting.set(false);
      },
    });
  }
}
