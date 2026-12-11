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
import { InwardPharmacyEncounterReportControllerApi } from '../api/inward-pharmacy-encounter-report-controller.api';
import { InwardPharmacyEncounterReportControllerDirectIssueBillsToPatientEncounterView, InwardPharmacyEncounterReportControllerDirectIssueDepartmentSummaryView, InwardPharmacyEncounterReportControllerDirectIssueItemSummaryView } from '../api/models';

@Component({
  selector: 'app-inpatient-pharmacy-direct-issues-list',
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
        <div class="ui-growl ui-widget" id="inpatientPharmacyDirectIssuesGrowl">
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
              <div class="d-flex justify-content-between align-items-center w-100">
                <div class="d-flex align-items-center gap-2"><label>Direct Issues</label></div>
                <div class="d-flex gap-2">
                  <button type="submit" class="ui-button-info ui-button-outlined" [disabled]="submitting()">Inpatient Dashboard </button>
                </div>
                <div></div>
              </div>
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
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
      <!-- TODO(widget): p:dataTable bound to inwardPharmacyEncounterReportController.directIssueBillsToPatientEncounter not emitted: table_attributes_unsupported (column:headerText, rowExpansion) -->
                <table>
                  <thead>
                    <tr>
                      <th style="width: 30%">Item Name</th>
                      <th style="width: 14%">Code</th>
                      <th style="width: 10%">Qty</th>
                      <th style="width: 12%">Total</th>
                      <th style="width: 12%">Margin</th>
                      <th style="width: 10%">Discount</th>
                      <th style="width: 12%">Net Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    @for (s of inwardPharmacyEncounterReportController.directIssueItemSummary; track $index) {
                      <tr>
                        <td>
      <!-- TODO(widget): element bound to inwardPharmacyEncounterReportController.directIssueItemSummary not emitted: not_modelled_in_repeat -->
                        </td>
                        <td>
      <!-- TODO(widget): element bound to inwardPharmacyEncounterReportController.directIssueItemSummary not emitted: not_modelled_in_repeat -->
                        </td>
                        <td>
      <!-- TODO(widget): element bound to inwardPharmacyEncounterReportController.directIssueItemSummary not emitted: not_modelled_in_repeat -->
                        </td>
                        <td>
      <!-- TODO(widget): element bound to inwardPharmacyEncounterReportController.directIssueItemSummary not emitted: not_modelled_in_repeat -->
                        </td>
                        <td>
      <!-- TODO(widget): element bound to inwardPharmacyEncounterReportController.directIssueItemSummary not emitted: not_modelled_in_repeat -->
                        </td>
                        <td>
      <!-- TODO(widget): element bound to inwardPharmacyEncounterReportController.directIssueItemSummary not emitted: not_modelled_in_repeat -->
                        </td>
                        <td>
      <!-- TODO(widget): element bound to inwardPharmacyEncounterReportController.directIssueItemSummary not emitted: not_modelled_in_repeat -->
                        </td>
                      </tr>
                    }
                  </tbody>
                  <tfoot>
                    <tr>
                      <td>
                        <label>Total</label>
                      </td>
                      <td></td>
                      <td>
                        <span>{{ displayValues.directIssueItemSummaryQtyTotal }}</span>
                      </td>
                      <td>
                        <span>{{ displayValues.directIssueItemSummaryTotal }}</span>
                      </td>
                      <td>
                        <span>{{ displayValues.directIssueItemSummaryMargin }}</span>
                      </td>
                      <td>
                        <span>{{ displayValues.directIssueItemSummaryDiscount }}</span>
                      </td>
                      <td>
                        <span>{{ displayValues.directIssueItemSummaryNetTotal }}</span>
                      </td>
                    </tr>
                  </tfoot>
                </table>
                <table>
                  <thead>
                    <tr>
                      <th style="width: 30%">Department</th>
                      <th style="width: 14%">Qty</th>
                      <th style="width: 14%">Total</th>
                      <th style="width: 14%">Margin</th>
                      <th style="width: 14%">Discount</th>
                      <th style="width: 14%">Net Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    @for (s of inwardPharmacyEncounterReportController.directIssueDepartmentSummary; track $index) {
                      <tr>
                        <td>
      <!-- TODO(widget): element bound to inwardPharmacyEncounterReportController.directIssueDepartmentSummary not emitted: not_modelled_in_repeat -->
                        </td>
                        <td>
      <!-- TODO(widget): element bound to inwardPharmacyEncounterReportController.directIssueDepartmentSummary not emitted: not_modelled_in_repeat -->
                        </td>
                        <td>
      <!-- TODO(widget): element bound to inwardPharmacyEncounterReportController.directIssueDepartmentSummary not emitted: not_modelled_in_repeat -->
                        </td>
                        <td>
      <!-- TODO(widget): element bound to inwardPharmacyEncounterReportController.directIssueDepartmentSummary not emitted: not_modelled_in_repeat -->
                        </td>
                        <td>
      <!-- TODO(widget): element bound to inwardPharmacyEncounterReportController.directIssueDepartmentSummary not emitted: not_modelled_in_repeat -->
                        </td>
                        <td>
      <!-- TODO(widget): element bound to inwardPharmacyEncounterReportController.directIssueDepartmentSummary not emitted: not_modelled_in_repeat -->
                        </td>
                      </tr>
                    }
                  </tbody>
                  <tfoot>
                    <tr>
                      <td>
                        <label>Total</label>
                      </td>
                      <td>
                        <span>{{ displayValues.directIssueDepartmentSummaryQtyTotal }}</span>
                      </td>
                      <td>
                        <span>{{ displayValues.directIssueDepartmentSummaryTotal }}</span>
                      </td>
                      <td>
                        <span>{{ displayValues.directIssueDepartmentSummaryMargin }}</span>
                      </td>
                      <td>
                        <span>{{ displayValues.directIssueDepartmentSummaryDiscount }}</span>
                      </td>
                      <td>
                        <span>{{ displayValues.directIssueDepartmentSummaryNetTotal }}</span>
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
          </div>
        </div>
      }
    </form>
  `,
})
export class InpatientPharmacyDirectIssuesListComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { directIssueItemSummaryQtyTotal: number; directIssueItemSummaryTotal: number; directIssueItemSummaryMargin: number; directIssueItemSummaryDiscount: number; directIssueItemSummaryNetTotal: number; directIssueDepartmentSummaryQtyTotal: number; directIssueDepartmentSummaryTotal: number; directIssueDepartmentSummaryMargin: number; directIssueDepartmentSummaryDiscount: number; directIssueDepartmentSummaryNetTotal: number } = { directIssueItemSummaryQtyTotal: 0, directIssueItemSummaryTotal: 0, directIssueItemSummaryMargin: 0, directIssueItemSummaryDiscount: 0, directIssueItemSummaryNetTotal: 0, directIssueDepartmentSummaryQtyTotal: 0, directIssueDepartmentSummaryTotal: 0, directIssueDepartmentSummaryMargin: 0, directIssueDepartmentSummaryDiscount: 0, directIssueDepartmentSummaryNetTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected inwardPharmacyEncounterReportController: { directIssueBillsToPatientEncounterTotal: number | null; directIssueBillsToPatientEncounterMargin: number | null; directIssueBillsToPatientEncounterDiscount: number | null; directIssueBillsToPatientEncounterNetTotal: number | null; directIssueItemSummaryQtyTotal: number | null; directIssueItemSummaryTotal: number | null; directIssueItemSummaryMargin: number | null; directIssueItemSummaryDiscount: number | null; directIssueItemSummaryNetTotal: number | null; directIssueDepartmentSummaryQtyTotal: number | null; directIssueDepartmentSummaryTotal: number | null; directIssueDepartmentSummaryMargin: number | null; directIssueDepartmentSummaryDiscount: number | null; directIssueDepartmentSummaryNetTotal: number | null; directIssueBillsToPatientEncounter: InwardPharmacyEncounterReportControllerDirectIssueBillsToPatientEncounterView[]; directIssueItemSummary: InwardPharmacyEncounterReportControllerDirectIssueItemSummaryView[]; directIssueDepartmentSummary: InwardPharmacyEncounterReportControllerDirectIssueDepartmentSummaryView[] } = { directIssueBillsToPatientEncounterTotal: null, directIssueBillsToPatientEncounterMargin: null, directIssueBillsToPatientEncounterDiscount: null, directIssueBillsToPatientEncounterNetTotal: null, directIssueItemSummaryQtyTotal: null, directIssueItemSummaryTotal: null, directIssueItemSummaryMargin: null, directIssueItemSummaryDiscount: null, directIssueItemSummaryNetTotal: null, directIssueDepartmentSummaryQtyTotal: null, directIssueDepartmentSummaryTotal: null, directIssueDepartmentSummaryMargin: null, directIssueDepartmentSummaryDiscount: null, directIssueDepartmentSummaryNetTotal: null, directIssueBillsToPatientEncounter: [], directIssueItemSummary: [], directIssueDepartmentSummary: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    private readonly inwardPharmacyEncounterReportControllerApi: InwardPharmacyEncounterReportControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_non_literal_return; action method navigateToViewBillByAtomicBillTypeByBillId(path): argument binding unproven, no call emitted (source: src/main/webapp/inward/reports/inpatient_pharmacy_direct_issues_list.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-reports-inpatient-pharmacy-direct-issues-list-xhtml');
    this.inwardPharmacyEncounterReportControllerApi.getDirectIssueBillsToPatientEncounterTotal().subscribe({
      next: (value) => { this.inwardPharmacyEncounterReportController.directIssueBillsToPatientEncounterTotal = value;  },
      error: (error: unknown) => { console.error('inwardPharmacyEncounterReportController.directIssueBillsToPatientEncounterTotal', error); },
    });
    this.inwardPharmacyEncounterReportControllerApi.getDirectIssueBillsToPatientEncounterMargin().subscribe({
      next: (value) => { this.inwardPharmacyEncounterReportController.directIssueBillsToPatientEncounterMargin = value;  },
      error: (error: unknown) => { console.error('inwardPharmacyEncounterReportController.directIssueBillsToPatientEncounterMargin', error); },
    });
    this.inwardPharmacyEncounterReportControllerApi.getDirectIssueBillsToPatientEncounterDiscount().subscribe({
      next: (value) => { this.inwardPharmacyEncounterReportController.directIssueBillsToPatientEncounterDiscount = value;  },
      error: (error: unknown) => { console.error('inwardPharmacyEncounterReportController.directIssueBillsToPatientEncounterDiscount', error); },
    });
    this.inwardPharmacyEncounterReportControllerApi.getDirectIssueBillsToPatientEncounterNetTotal().subscribe({
      next: (value) => { this.inwardPharmacyEncounterReportController.directIssueBillsToPatientEncounterNetTotal = value;  },
      error: (error: unknown) => { console.error('inwardPharmacyEncounterReportController.directIssueBillsToPatientEncounterNetTotal', error); },
    });
    this.inwardPharmacyEncounterReportControllerApi.getDirectIssueItemSummaryQtyTotal().subscribe({
      next: (value) => { this.inwardPharmacyEncounterReportController.directIssueItemSummaryQtyTotal = value;  },
      error: (error: unknown) => { console.error('inwardPharmacyEncounterReportController.directIssueItemSummaryQtyTotal', error); },
    });
    this.inwardPharmacyEncounterReportControllerApi.getDirectIssueItemSummaryTotal().subscribe({
      next: (value) => { this.inwardPharmacyEncounterReportController.directIssueItemSummaryTotal = value;  },
      error: (error: unknown) => { console.error('inwardPharmacyEncounterReportController.directIssueItemSummaryTotal', error); },
    });
    this.inwardPharmacyEncounterReportControllerApi.getDirectIssueItemSummaryMargin().subscribe({
      next: (value) => { this.inwardPharmacyEncounterReportController.directIssueItemSummaryMargin = value;  },
      error: (error: unknown) => { console.error('inwardPharmacyEncounterReportController.directIssueItemSummaryMargin', error); },
    });
    this.inwardPharmacyEncounterReportControllerApi.getDirectIssueItemSummaryDiscount().subscribe({
      next: (value) => { this.inwardPharmacyEncounterReportController.directIssueItemSummaryDiscount = value;  },
      error: (error: unknown) => { console.error('inwardPharmacyEncounterReportController.directIssueItemSummaryDiscount', error); },
    });
    this.inwardPharmacyEncounterReportControllerApi.getDirectIssueItemSummaryNetTotal().subscribe({
      next: (value) => { this.inwardPharmacyEncounterReportController.directIssueItemSummaryNetTotal = value;  },
      error: (error: unknown) => { console.error('inwardPharmacyEncounterReportController.directIssueItemSummaryNetTotal', error); },
    });
    this.inwardPharmacyEncounterReportControllerApi.getDirectIssueDepartmentSummaryQtyTotal().subscribe({
      next: (value) => { this.inwardPharmacyEncounterReportController.directIssueDepartmentSummaryQtyTotal = value;  },
      error: (error: unknown) => { console.error('inwardPharmacyEncounterReportController.directIssueDepartmentSummaryQtyTotal', error); },
    });
    this.inwardPharmacyEncounterReportControllerApi.getDirectIssueDepartmentSummaryTotal().subscribe({
      next: (value) => { this.inwardPharmacyEncounterReportController.directIssueDepartmentSummaryTotal = value;  },
      error: (error: unknown) => { console.error('inwardPharmacyEncounterReportController.directIssueDepartmentSummaryTotal', error); },
    });
    this.inwardPharmacyEncounterReportControllerApi.getDirectIssueDepartmentSummaryMargin().subscribe({
      next: (value) => { this.inwardPharmacyEncounterReportController.directIssueDepartmentSummaryMargin = value;  },
      error: (error: unknown) => { console.error('inwardPharmacyEncounterReportController.directIssueDepartmentSummaryMargin', error); },
    });
    this.inwardPharmacyEncounterReportControllerApi.getDirectIssueDepartmentSummaryDiscount().subscribe({
      next: (value) => { this.inwardPharmacyEncounterReportController.directIssueDepartmentSummaryDiscount = value;  },
      error: (error: unknown) => { console.error('inwardPharmacyEncounterReportController.directIssueDepartmentSummaryDiscount', error); },
    });
    this.inwardPharmacyEncounterReportControllerApi.getDirectIssueDepartmentSummaryNetTotal().subscribe({
      next: (value) => { this.inwardPharmacyEncounterReportController.directIssueDepartmentSummaryNetTotal = value;  },
      error: (error: unknown) => { console.error('inwardPharmacyEncounterReportController.directIssueDepartmentSummaryNetTotal', error); },
    });
    this.inwardPharmacyEncounterReportControllerApi.getDirectIssueBillsToPatientEncounter().subscribe({
      next: (value) => { this.inwardPharmacyEncounterReportController.directIssueBillsToPatientEncounter = value;  },
      error: (error: unknown) => { console.error('inwardPharmacyEncounterReportController.directIssueBillsToPatientEncounter', error); },
    });
    this.inwardPharmacyEncounterReportControllerApi.getDirectIssueItemSummary().subscribe({
      next: (value) => { this.inwardPharmacyEncounterReportController.directIssueItemSummary = value;  },
      error: (error: unknown) => { console.error('inwardPharmacyEncounterReportController.directIssueItemSummary', error); },
    });
    this.inwardPharmacyEncounterReportControllerApi.getDirectIssueDepartmentSummary().subscribe({
      next: (value) => { this.inwardPharmacyEncounterReportController.directIssueDepartmentSummary = value;  },
      error: (error: unknown) => { console.error('inwardPharmacyEncounterReportController.directIssueDepartmentSummary', error); },
    });
  }

  protected navigateToAdmissionProfile(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/inward/reports/inpatient_pharmacy_direct_issues_list.xhtml)
    this.inwardPharmacyEncounterReportControllerApi.navigateToAdmissionProfile().subscribe({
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
