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
import { AdmissionControllerApi } from '../api/admission-controller.api';
import { InpatientPharmacyItemMovementControllerApi } from '../api/inpatient-pharmacy-item-movement-controller.api';
import { InpatientPharmacyItemMovementControllerItemsView } from '../api/models';

@Component({
  selector: 'app-inpatient-pharmacy-item-movement-summary',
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
        <div class="ui-growl ui-widget" id="itemMovementGrowl">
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
              <label class="m-2">&#160;&#160;&#160;Inpatient Pharmacy Item Summary</label>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:content_not_static -->
              <button type="button" (click)="navigateToAdmissionProfilePage()" [disabled]="submitting()">Inpatient Dashboard</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="newSearch()" [disabled]="submitting()">New Search</button>
            </span>
          </div>
          <div class="ui-panel-content">
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <label class="me-2">Type Patient Name or BHT : </label>
            <!-- TODO(widget): p:autoComplete bound to patientEncounter not emitted: entity_converter_not_proven:source_shape -->
            <button type="button" (click)="processItemMovementSummary()" [disabled]="submitting()">Process</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <table>
              <!-- TODO(widget): p:dataTable facet table:header not emitted: table_facet_not_carried (content_unproven) -->
              <thead>
                <tr>
                  <th style="width: 2em">No</th>
                  <th style="width: 16em">Item</th>
                  <th>Direct Issue Qty</th>
                  <th>Direct Issue Value</th>
                  <th>Issued on Request Qty</th>
                  <th>Issued on Request Value</th>
                  <th>Returned Qty</th>
                  <th>Returned Value</th>
                  <th>Cancelled Qty</th>
                  <th>Cancelled Value</th>
                  <th>Net Qty</th>
                  <th>Net Value</th>
                </tr>
              </thead>
              <tbody>
                @for (dto of inpatientPharmacyItemMovementController.items; track $index) {
                  <tr>
                    <td>
                    </td>
                    <td>
                        {{ dto.itemName }}
                    </td>
                    <td>
                        <!-- TODO(ui_text): cell_value_type_not_proven:double -->
                    </td>
                    <td>
                        <!-- TODO(ui_text): cell_value_type_not_proven:double -->
                    </td>
                    <td>
                        <!-- TODO(ui_text): cell_value_type_not_proven:double -->
                    </td>
                    <td>
                        <!-- TODO(ui_text): cell_value_type_not_proven:double -->
                    </td>
                    <td>
                        <!-- TODO(ui_text): cell_value_type_not_proven:double -->
                    </td>
                    <td>
                        <!-- TODO(ui_text): cell_value_type_not_proven:double -->
                    </td>
                    <td>
                        <!-- TODO(ui_text): cell_value_type_not_proven:double -->
                    </td>
                    <td>
                        <!-- TODO(ui_text): cell_value_type_not_proven:double -->
                    </td>
                    <td>
                        <!-- TODO(ui_text): cell_value_type_not_proven:double -->
                    </td>
                    <td>
                        <!-- TODO(ui_text): cell_value_type_not_proven:double -->
                    </td>
                  </tr>
                }
                @if ((inpatientPharmacyItemMovementController.items ?? []).length === 0) {
                  <tr>
                    <td colspan="12">No pharmacy issues for this admission</td>
                  </tr>
                }
              </tbody>
              <tfoot>
                <tr>
                  <td></td>
                  <td>
<!-- TODO(widget): p:dataTable facet column[1]:footer not emitted: table_facet_not_carried (content_unproven) -->
                  </td>
                  <td></td>
                  <td>
                    <span>{{ displayValues.directIssueValueTotal }}</span>
                  </td>
                  <td></td>
                  <td>
                    <span>{{ displayValues.requestIssueValueTotal }}</span>
                  </td>
                  <td></td>
                  <td>
                    <span>{{ displayValues.returnValueTotal }}</span>
                  </td>
                  <td></td>
                  <td>
                    <span>{{ displayValues.cancelledValueTotal }}</span>
                  </td>
                  <td></td>
                  <td>
                    <span>{{ displayValues.netValueTotal }}</span>
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      }
    </form>
  `,
})
export class InpatientPharmacyItemMovementSummaryComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { directIssueValueTotal: number; requestIssueValueTotal: number; returnValueTotal: number; cancelledValueTotal: number; netValueTotal: number } = { directIssueValueTotal: 0, requestIssueValueTotal: 0, returnValueTotal: 0, cancelledValueTotal: 0, netValueTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected inpatientPharmacyItemMovementController: { directIssueValueTotal: number | null; requestIssueValueTotal: number | null; returnValueTotal: number | null; cancelledValueTotal: number | null; netValueTotal: number | null; items: InpatientPharmacyItemMovementControllerItemsView[] } = { directIssueValueTotal: null, requestIssueValueTotal: null, returnValueTotal: null, cancelledValueTotal: null, netValueTotal: null, items: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    private readonly admissionControllerApi: AdmissionControllerApi,
    private readonly inpatientPharmacyItemMovementControllerApi: InpatientPharmacyItemMovementControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-reports-inpatient-pharmacy-item-movement-summary-xhtml');
    this.inpatientPharmacyItemMovementControllerApi.getDirectIssueValueTotal().subscribe({
      next: (value) => { this.inpatientPharmacyItemMovementController.directIssueValueTotal = value;  },
      error: (error: unknown) => { console.error('inpatientPharmacyItemMovementController.directIssueValueTotal', error); },
    });
    this.inpatientPharmacyItemMovementControllerApi.getRequestIssueValueTotal().subscribe({
      next: (value) => { this.inpatientPharmacyItemMovementController.requestIssueValueTotal = value;  },
      error: (error: unknown) => { console.error('inpatientPharmacyItemMovementController.requestIssueValueTotal', error); },
    });
    this.inpatientPharmacyItemMovementControllerApi.getReturnValueTotal().subscribe({
      next: (value) => { this.inpatientPharmacyItemMovementController.returnValueTotal = value;  },
      error: (error: unknown) => { console.error('inpatientPharmacyItemMovementController.returnValueTotal', error); },
    });
    this.inpatientPharmacyItemMovementControllerApi.getCancelledValueTotal().subscribe({
      next: (value) => { this.inpatientPharmacyItemMovementController.cancelledValueTotal = value;  },
      error: (error: unknown) => { console.error('inpatientPharmacyItemMovementController.cancelledValueTotal', error); },
    });
    this.inpatientPharmacyItemMovementControllerApi.getNetValueTotal().subscribe({
      next: (value) => { this.inpatientPharmacyItemMovementController.netValueTotal = value;  },
      error: (error: unknown) => { console.error('inpatientPharmacyItemMovementController.netValueTotal', error); },
    });
    this.inpatientPharmacyItemMovementControllerApi.getItems().subscribe({
      next: (value) => { this.inpatientPharmacyItemMovementController.items = value;  },
      error: (error: unknown) => { console.error('inpatientPharmacyItemMovementController.items', error); },
    });
  }

  protected navigateToAdmissionProfilePage(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/reports/inpatient_pharmacy_item_movement_summary.xhtml)
    this.admissionControllerApi.navigateToAdmissionProfilePage().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToAdmissionProfilePage', error);
        this.submitting.set(false);
      },
    });
  }

  protected newSearch(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: inpatientPharmacyItemMovementController.newSearch
    // business logic not yet extracted for newSearch — see eir::uir's module docs
    console.warn("newSearch: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected processItemMovementSummary(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: inpatientPharmacyItemMovementController.processItemMovementSummary
    // business logic not yet extracted for processItemMovementSummary — see eir::uir's module docs
    console.warn("processItemMovementSummary: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
