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
import { PastPatientEncounterControllerApi } from '../api/past-patient-encounter-controller.api';
import { PatientControllerApi } from '../api/patient-controller.api';
import { PastPatientEncounterControllerCurrentView, PastPatientEncounterControllerEncounterDiagnosesView, PastPatientEncounterControllerEncounterImagesView, PastPatientEncounterControllerEncounterInvestigationsView, PastPatientEncounterControllerEncounterMedicinesView, PastPatientEncounterControllerEncounterPlanOfActionsView, PastPatientEncounterControllerEncounterProceduresView } from '../api/models';

@Component({
  selector: 'app-optician-opd-visit-view',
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
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1520')) {
        <!-- TODO(ui_text): html_element_not_carried:style -->
        <div class="row">
          <div class="col-12 px-4">
            <button type="button" (click)="issueItems()" [disabled]="submitting()">issueItems</button>
            <!-- TODO(ui_text): command_text_not_extracted -->
            <button type="button" (click)="issueServices()" [disabled]="submitting()">issueServices</button>
            <!-- TODO(ui_text): command_text_not_extracted -->
            <!-- TODO(ui_text): command_text_not_carried -->
            <button type="button" (click)="navigateToNewOpdVisitFromSearch()" [disabled]="submitting()">OPD Visit </button>
            <button type="button" (click)="toEmrPatientProfile()" [disabled]="submitting()">Patient Profile</button>
          </div>
        </div>
        <div class="row">
          <div class="col-12">
            <!-- TODO(ui_text): static_text_not_carried:inside_component -->
            <!-- TODO(ui_text): component_library_not_modelled -->
            Patient Details
            <!-- TODO(ui_text): component_library_not_modelled -->
            Past Medical Conditions
            <!-- TODO(ui_text): component_library_not_modelled -->
            <!-- TODO(ui_text): component_library_not_modelled -->
            <!-- TODO(ui_text): component_library_not_modelled -->
            <!-- TODO(ui_text): static_text_not_carried:inside_component -->
            Presenting Complaints :
            <!-- TODO(widget): p:inputTextarea bound to comments not emitted: widget_attributes_unsupported (completeMethod, minQueryLength, queryDelay) -->
            <button type="button" (click)="createWtChart()" [disabled]="submitting()">Weight&#160;:&#160;</button>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="weight" type="text" formControlName="weight" />
            <label>&#160;kg</label>
            <label>Height&#160;:&#160;</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="height" type="text" formControlName="height" />
            <label>&#160;cm</label>
            <button type="button" (click)="createBpChart()" [disabled]="submitting()">BP : </button>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="sbp" type="text" formControlName="sbp" />
            <!-- TODO(widget-attributes): attributes bound to sbp not reproduced: maxlength -->
            <label>/</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="dbp" type="text" formControlName="dbp" />
            <!-- TODO(widget-attributes): attributes bound to dbp not reproduced: maxlength -->
            <label>&#160;mmHg</label>
            <label>BMI&#160;:&#160;</label>
            <!-- TODO(widget): p:inputText bound to bmi not emitted: converter_number_unsupported (child:f:convertNumber) -->
            <!-- TODO(ui_text): output_label_text_not_carried -->
            <!-- TODO(ui_text): output_label_text_not_carried -->
            <label>Pulse Rate :&#160;</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="pr" type="text" formControlName="pr" />
            <label>&#160;bpm</label>
            <label>PFR&#160;:&#160;</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="pfr" type="text" formControlName="pfr" />
            <label>Saturation :&#160;</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="saturation" type="text" formControlName="saturation" />
            <label>Resp. Rate&#160;:&#160;</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="respiratoryRate" type="text" formControlName="respiratoryRate" />
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Details</th>
                </tr>
              </thead>
              <tbody>
                @for (edx of pageOf(pastPatientEncounterController.encounterDiagnoses, tablePage1(), tableSize1()); track $index) {
                  <tr>
                    <td>
      <!-- TODO(widget): element bound to pastPatientEncounterController.encounterDiagnoses not emitted: not_modelled_in_repeat -->
                    </td>
                    <td>
      <!-- TODO(widget): element bound to pastPatientEncounterController.encounterDiagnoses not emitted: not_modelled_in_repeat -->
                    </td>
                  </tr>
                }
                @if ((pastPatientEncounterController.encounterDiagnoses ?? []).length === 0) {
                  <tr>
                    <td colspan="2">No Diagnosis Added Yet</td>
                  </tr>
                }
              </tbody>
            </table>
            <nav class="paginator">
              <span class="report">({{ tablePage1() + 1 }} of {{ pageCount(pastPatientEncounterController.encounterDiagnoses, tableSize1()) }})</span>
              <button type="button" aria-label="first" (click)="goToPage(tablePage1, 0, pageCount(pastPatientEncounterController.encounterDiagnoses, tableSize1()))"></button>
              <button type="button" aria-label="previous" (click)="goToPage(tablePage1, tablePage1() - 1, pageCount(pastPatientEncounterController.encounterDiagnoses, tableSize1()))"></button>
              @for (n of pageNumbers(pastPatientEncounterController.encounterDiagnoses, tableSize1()); track n) {
                <span class="ui-paginator-page" role="button" tabindex="0" (click)="tablePage1.set(n - 1)" (keydown.enter)="tablePage1.set(n - 1)">{{ n }}</span>
              }
              <button type="button" aria-label="next" (click)="goToPage(tablePage1, tablePage1() + 1, pageCount(pastPatientEncounterController.encounterDiagnoses, tableSize1()))"></button>
              <button type="button" aria-label="last" (click)="goToPage(tablePage1, pageCount(pastPatientEncounterController.encounterDiagnoses, tableSize1()) - 1, pageCount(pastPatientEncounterController.encounterDiagnoses, tableSize1()))"></button>
            </nav>
            <table>
              <thead>
                <tr>
                  <th>Tests</th>
                  <th>Details</th>
                </tr>
              </thead>
              <tbody>
                @for (ix of pageOf(pastPatientEncounterController.encounterInvestigations, tablePage2(), tableSize2()); track $index) {
                  <tr>
                    <td>
      <!-- TODO(widget): element bound to pastPatientEncounterController.encounterInvestigations not emitted: not_modelled_in_repeat -->
                    </td>
                    <td>
      <!-- TODO(widget): element bound to pastPatientEncounterController.encounterInvestigations not emitted: not_modelled_in_repeat -->
                    </td>
                  </tr>
                }
                @if ((pastPatientEncounterController.encounterInvestigations ?? []).length === 0) {
                  <tr>
                    <td colspan="2">No Investigations Added Yet</td>
                  </tr>
                }
              </tbody>
            </table>
            <nav class="paginator">
              <span class="report">({{ tablePage2() + 1 }} of {{ pageCount(pastPatientEncounterController.encounterInvestigations, tableSize2()) }})</span>
              <button type="button" aria-label="first" (click)="goToPage(tablePage2, 0, pageCount(pastPatientEncounterController.encounterInvestigations, tableSize2()))"></button>
              <button type="button" aria-label="previous" (click)="goToPage(tablePage2, tablePage2() - 1, pageCount(pastPatientEncounterController.encounterInvestigations, tableSize2()))"></button>
              @for (n of pageNumbers(pastPatientEncounterController.encounterInvestigations, tableSize2()); track n) {
                <span class="ui-paginator-page" role="button" tabindex="0" (click)="tablePage2.set(n - 1)" (keydown.enter)="tablePage2.set(n - 1)">{{ n }}</span>
              }
              <button type="button" aria-label="next" (click)="goToPage(tablePage2, tablePage2() + 1, pageCount(pastPatientEncounterController.encounterInvestigations, tableSize2()))"></button>
              <button type="button" aria-label="last" (click)="goToPage(tablePage2, pageCount(pastPatientEncounterController.encounterInvestigations, tableSize2()) - 1, pageCount(pastPatientEncounterController.encounterInvestigations, tableSize2()))"></button>
            </nav>
            <table>
              <thead>
                <tr>
                  <th>Medicines</th>
                </tr>
              </thead>
              <tbody>
                @for (rx of pastPatientEncounterController.encounterMedicines; track $index) {
                  <tr>
                    <td>
      <!-- TODO(widget): element bound to pastPatientEncounterController.encounterMedicines not emitted: not_modelled_in_repeat -->
                    </td>
                  </tr>
                }
              </tbody>
            </table>
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Details</th>
                </tr>
              </thead>
              <tbody>
                @for (sx of pageOf(pastPatientEncounterController.encounterProcedures, tablePage3(), tableSize3()); track $index) {
                  <tr>
                    <td>
      <!-- TODO(widget): element bound to pastPatientEncounterController.encounterProcedures not emitted: not_modelled_in_repeat -->
                    </td>
                    <td>
                        ]
      <!-- TODO(widget): element bound to pastPatientEncounterController.encounterProcedures not emitted: not_modelled_in_repeat -->
                    </td>
                  </tr>
                }
                @if ((pastPatientEncounterController.encounterProcedures ?? []).length === 0) {
                  <tr>
                    <td colspan="2">No Procedure Added</td>
                  </tr>
                }
              </tbody>
            </table>
            <nav class="paginator">
              <span class="report">({{ tablePage3() + 1 }} of {{ pageCount(pastPatientEncounterController.encounterProcedures, tableSize3()) }})</span>
              <button type="button" aria-label="first" (click)="goToPage(tablePage3, 0, pageCount(pastPatientEncounterController.encounterProcedures, tableSize3()))"></button>
              <button type="button" aria-label="previous" (click)="goToPage(tablePage3, tablePage3() - 1, pageCount(pastPatientEncounterController.encounterProcedures, tableSize3()))"></button>
              @for (n of pageNumbers(pastPatientEncounterController.encounterProcedures, tableSize3()); track n) {
                <span class="ui-paginator-page" role="button" tabindex="0" (click)="tablePage3.set(n - 1)" (keydown.enter)="tablePage3.set(n - 1)">{{ n }}</span>
              }
              <button type="button" aria-label="next" (click)="goToPage(tablePage3, tablePage3() + 1, pageCount(pastPatientEncounterController.encounterProcedures, tableSize3()))"></button>
              <button type="button" aria-label="last" (click)="goToPage(tablePage3, pageCount(pastPatientEncounterController.encounterProcedures, tableSize3()) - 1, pageCount(pastPatientEncounterController.encounterProcedures, tableSize3()))"></button>
            </nav>
            <table>
              <thead>
                <tr>
                  <th>Plan Of Action</th>
                </tr>
              </thead>
              <tbody>
                @for (edx of pageOf(pastPatientEncounterController.encounterPlanOfActions, tablePage4(), tableSize4()); track $index) {
                  <tr>
                    <td>
      <!-- TODO(widget): element bound to pastPatientEncounterController.encounterPlanOfActions not emitted: not_modelled_in_repeat -->
      <!-- TODO(widget): element bound to pastPatientEncounterController.encounterPlanOfActions not emitted: not_modelled_in_repeat -->
                    </td>
                  </tr>
                }
                @if ((pastPatientEncounterController.encounterPlanOfActions ?? []).length === 0) {
                  <tr>
                    <td colspan="1">No Plan of Added Yet</td>
                  </tr>
                }
              </tbody>
            </table>
            <nav class="paginator">
              <span class="report">({{ tablePage4() + 1 }} of {{ pageCount(pastPatientEncounterController.encounterPlanOfActions, tableSize4()) }})</span>
              <button type="button" aria-label="first" (click)="goToPage(tablePage4, 0, pageCount(pastPatientEncounterController.encounterPlanOfActions, tableSize4()))"></button>
              <button type="button" aria-label="previous" (click)="goToPage(tablePage4, tablePage4() - 1, pageCount(pastPatientEncounterController.encounterPlanOfActions, tableSize4()))"></button>
              @for (n of pageNumbers(pastPatientEncounterController.encounterPlanOfActions, tableSize4()); track n) {
                <span class="ui-paginator-page" role="button" tabindex="0" (click)="tablePage4.set(n - 1)" (keydown.enter)="tablePage4.set(n - 1)">{{ n }}</span>
              }
              <button type="button" aria-label="next" (click)="goToPage(tablePage4, tablePage4() + 1, pageCount(pastPatientEncounterController.encounterPlanOfActions, tableSize4()))"></button>
              <button type="button" aria-label="last" (click)="goToPage(tablePage4, pageCount(pastPatientEncounterController.encounterPlanOfActions, tableSize4()) - 1, pageCount(pastPatientEncounterController.encounterPlanOfActions, tableSize4()))"></button>
            </nav>
      <!-- TODO(widget): p:dataTable bound to pastPatientEncounterController.encounterInvestigationResults not emitted: endpoint_not_available -->
            <!-- TODO(ui_text): layout_id_not_carried -->
            Prescription
            <!-- TODO(ui_text): command_text_not_carried -->
            <!-- TODO(widget): p:textEditor bound to lobValue not emitted: widget_not_proven -->
            <!-- TODO(ui_text): static_text_not_carried:inside_component -->
            <label>Select a Template</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <select id="selectedDocumentTemplate" formControlName="selectedDocumentTemplate">
              <option [ngValue]="null">Select</option>
              @for (item of userDocumentTemplatesOptions(); track $index) {
                <option [ngValue]="item.value">{{ item.label }}</option>
              }
            </select>
            <button type="button" (click)="generateAndAddDocumentFromTemplate()" [disabled]="submitting()">Generate </button>
            <!-- TODO(widget): p:selectOneListbox bound to encounterReferral not emitted: widget_not_proven -->
            <span>{{ displayValues.stringValue }}</span>
            <button type="button" (click)="saveEncounterReferral()" [disabled]="submitting()">Save</button>
            <button type="button" (click)="removeEncounterReferral()" [disabled]="submitting()">Delete</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(widget): p:textEditor bound to lobValue not emitted: widget_not_proven -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): static_text_not_carried:inside_component -->
            <table>
              <tbody>
                @for (photo of pageOf(pastPatientEncounterController.encounterImages, tablePage5(), tableSize5()); track $index) {
                  <tr>
                    <td>
                        <div class="position-relative">
      <!-- TODO(widget): p:command bound to removeEncounterImage not emitted: row_command_not_carried:property_action_listener -->
                          <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener -->
      <!-- TODO(widget): p:graphicImage bound to image not emitted: widget_not_proven -->
      <!-- TODO(widget): f:param bound to id not emitted: widget_not_proven -->
                        </div>
                    </td>
                  </tr>
                }
                @if ((pastPatientEncounterController.encounterImages ?? []).length === 0) {
                  <tr>
                    <td colspan="1">No visit photos</td>
                  </tr>
                }
              </tbody>
            </table>
            <nav class="paginator">
              <button type="button" aria-label="first" (click)="goToPage(tablePage5, 0, pageCount(pastPatientEncounterController.encounterImages, tableSize5()))"></button>
              <button type="button" aria-label="previous" (click)="goToPage(tablePage5, tablePage5() - 1, pageCount(pastPatientEncounterController.encounterImages, tableSize5()))"></button>
              <button type="button" aria-label="next" (click)="goToPage(tablePage5, tablePage5() + 1, pageCount(pastPatientEncounterController.encounterImages, tableSize5()))"></button>
              <button type="button" aria-label="last" (click)="goToPage(tablePage5, pageCount(pastPatientEncounterController.encounterImages, tableSize5()) - 1, pageCount(pastPatientEncounterController.encounterImages, tableSize5()))"></button>
            </nav>
            <!-- TODO(ui_text): html_element_not_carried:style -->
      <!-- TODO(widget): p:dataTable bound to pastPatientEncounterController.encounters not emitted: table_attributes_unsupported (column:filterMatchMode_without_filterBy, column:headerText, column:sortBy) -->
          </div>
        </div>
      }
      <button type="button" routerLink="/lab-patient-report">lab-patient-report</button>
      <!-- TODO(p:commandButton class=p-0 m-1 ui-button-success event=action) bound to pastPatientEncounterController.issueItems: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=p-0 m-1 ui-button-secondary event=action) bound to pastPatientEncounterController.issueServices: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=p-0 m-1 event=action) bound to offset:1524: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=p-0 m-1 ui-button-warning event=action) bound to offset:1863: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=p-0 m-1 ui-button-secondary event=action) bound to offset:2040: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=tabChange listener=#&#123;emrController.onTabChange&#125; process=tblView) bound to offset:3575: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=keyup process=&#64;this) bound to pastPatientEncounterController.current.comments: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=keyup process=txtWt update=txtBmi) bound to weight: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=keyup process=txtWt update=txtBmi) bound to weight: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=keyup process=txtHt update=txtBmi) bound to height: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton class=ui-button-warning event=action process=btnGenerateNewDocument somTemplates update=lstEncounterDocs gpReferralDoc) bound to pastPatientEncounterController.generateAndAddDocumentFromTemplate: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event= process=lstEncounterDocs update=gpReferralDoc) bound to pastPatientEncounterController.encounterReferral: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-warning event=action process=btnSaveDoc  update=lstEncounterDocs) bound to pastPatientEncounterController.saveEncounterReferral: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-danger event=action process=btnDeleteDoc update=lstEncounterDocs txeLetterPreview) bound to pastPatientEncounterController.removeEncounterReferral: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class OpticianOpdVisitViewComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<DocumentTemplate>); not extracted yet
  protected readonly userDocumentTemplatesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { stringValue: string } = { stringValue: '' };
  protected readonly form = this.fb.nonNullable.group({
    weight: [{ value: 0, disabled: true }],
    height: [{ value: 0, disabled: true }],
    sbp: [{ value: 0, disabled: true }],
    dbp: [0],
    pr: [{ value: 0, disabled: true }],
    pfr: [{ value: 0, disabled: true }],
    saturation: [{ value: 0, disabled: true }],
    respiratoryRate: [{ value: 0, disabled: true }],
    selectedDocumentTemplate: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected pastPatientEncounterController: { current: PastPatientEncounterControllerCurrentView | null; encounterDiagnoses: PastPatientEncounterControllerEncounterDiagnosesView[]; encounterInvestigations: PastPatientEncounterControllerEncounterInvestigationsView[]; encounterMedicines: PastPatientEncounterControllerEncounterMedicinesView[]; encounterProcedures: PastPatientEncounterControllerEncounterProceduresView[]; encounterPlanOfActions: PastPatientEncounterControllerEncounterPlanOfActionsView[]; encounterImages: PastPatientEncounterControllerEncounterImagesView[] } = { current: null, encounterDiagnoses: [], encounterInvestigations: [], encounterMedicines: [], encounterProcedures: [], encounterPlanOfActions: [], encounterImages: [] };

  protected readonly tablePage1 = signal(0);
  protected readonly tableSize1 = signal(5);
  protected readonly tablePage2 = signal(0);
  protected readonly tableSize2 = signal(5);
  protected readonly tablePage3 = signal(0);
  protected readonly tableSize3 = signal(5);
  protected readonly tablePage4 = signal(0);
  protected readonly tableSize4 = signal(5);
  protected readonly tablePage5 = signal(0);
  protected readonly tableSize5 = signal(1);

  protected pageOf<T>(rows: readonly T[] | null | undefined, page: number, size: number): T[] {
    const all = rows ?? [];
    return size > 0 ? all.slice(page * size, page * size + size) : [...all];
  }

  protected pageCount(rows: readonly unknown[] | null | undefined, size: number): number {
    return size > 0 ? Math.max(1, Math.ceil((rows ?? []).length / size)) : 1;
  }

  protected pageNumbers(rows: readonly unknown[] | null | undefined, size: number): number[] {
    return Array.from({ length: this.pageCount(rows, size) }, (_, i) => i + 1);
  }

  protected goToPage(target: { set(value: number): void }, page: number, count: number): void {
    target.set(Math.min(Math.max(page, 0), count - 1));
  }

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly pastPatientEncounterControllerApi: PastPatientEncounterControllerApi,
    private readonly patientControllerApi: PatientControllerApi,
  ) {}
  // TODO(nav): outcome "clinical_letter_index" unresolved: target_view_not_captured (source: src/main/webapp/optician/opd_visit_view.xhtml@1524)
  // TODO(nav): outcome "clinical_patient_for_receptionist" unresolved: target_view_not_captured (source: src/main/webapp/optician/opd_visit_view.xhtml@1863)
  // TODO(nav): outcome "clinical_queue" unresolved: target_view_not_captured (source: src/main/webapp/optician/opd_visit_view.xhtml@2040)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-optician-opd-visit-view-xhtml');
    this.pastPatientEncounterControllerApi.getCurrent().subscribe({
      next: (value) => { this.pastPatientEncounterController.current = value;  },
      error: (error: unknown) => { console.error('pastPatientEncounterController.current', error); },
    });
    this.pastPatientEncounterControllerApi.getEncounterDiagnoses().subscribe({
      next: (value) => { this.pastPatientEncounterController.encounterDiagnoses = value;  },
      error: (error: unknown) => { console.error('pastPatientEncounterController.encounterDiagnoses', error); },
    });
    this.pastPatientEncounterControllerApi.getEncounterInvestigations().subscribe({
      next: (value) => { this.pastPatientEncounterController.encounterInvestigations = value;  },
      error: (error: unknown) => { console.error('pastPatientEncounterController.encounterInvestigations', error); },
    });
    this.pastPatientEncounterControllerApi.getEncounterMedicines().subscribe({
      next: (value) => { this.pastPatientEncounterController.encounterMedicines = value;  },
      error: (error: unknown) => { console.error('pastPatientEncounterController.encounterMedicines', error); },
    });
    this.pastPatientEncounterControllerApi.getEncounterProcedures().subscribe({
      next: (value) => { this.pastPatientEncounterController.encounterProcedures = value;  },
      error: (error: unknown) => { console.error('pastPatientEncounterController.encounterProcedures', error); },
    });
    this.pastPatientEncounterControllerApi.getEncounterPlanOfActions().subscribe({
      next: (value) => { this.pastPatientEncounterController.encounterPlanOfActions = value;  },
      error: (error: unknown) => { console.error('pastPatientEncounterController.encounterPlanOfActions', error); },
    });
    this.pastPatientEncounterControllerApi.getEncounterImages().subscribe({
      next: (value) => { this.pastPatientEncounterController.encounterImages = value;  },
      error: (error: unknown) => { console.error('pastPatientEncounterController.encounterImages', error); },
    });
  }

  protected issueItems(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:as_object_shape: pastPatientEncounterController.issueItems
    // business logic not yet extracted for issueItems — see eir::uir's module docs
    console.warn("issueItems: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/optician/opd_visit_view.xhtml)
    this.submitting.set(false);
  }

  protected issueServices(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:as_object_shape: pastPatientEncounterController.issueServices
    // business logic not yet extracted for issueServices — see eir::uir's module docs
    console.warn("issueServices: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/optician/opd_visit_view.xhtml)
    this.submitting.set(false);
  }

  protected navigateToNewOpdVisitFromSearch(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/optician/opd_visit_view.xhtml)
    this.patientControllerApi.navigateToNewOpdVisitFromSearch().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToNewOpdVisitFromSearch', error);
        this.submitting.set(false);
      },
    });
  }

  protected toEmrPatientProfile(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: patientController.toEmrPatientProfile
    // business logic not yet extracted for toEmrPatientProfile — see eir::uir's module docs
    console.warn("toEmrPatientProfile: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/optician/opd_visit_view.xhtml)
    this.submitting.set(false);
  }

  protected createWtChart(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:as_object_shape: pastPatientEncounterController.createWtChart
    // business logic not yet extracted for createWtChart — see eir::uir's module docs
    console.warn("createWtChart: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome "/chart" unresolved: target_view_not_captured (source: src/main/webapp/optician/opd_visit_view.xhtml)
    this.submitting.set(false);
  }

  protected createBpChart(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:as_object_shape: pastPatientEncounterController.createBpChart
    // business logic not yet extracted for createBpChart — see eir::uir's module docs
    console.warn("createBpChart: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome "/chart" unresolved: target_view_not_captured (source: src/main/webapp/optician/opd_visit_view.xhtml)
    this.submitting.set(false);
  }

  protected generateAndAddDocumentFromTemplate(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:as_object_shape: pastPatientEncounterController.generateAndAddDocumentFromTemplate
    // business logic not yet extracted for generateAndAddDocumentFromTemplate — see eir::uir's module docs
    console.warn("generateAndAddDocumentFromTemplate: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected saveEncounterReferral(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:as_object_shape: pastPatientEncounterController.saveEncounterReferral
    // business logic not yet extracted for saveEncounterReferral — see eir::uir's module docs
    console.warn("saveEncounterReferral: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected removeEncounterReferral(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:as_object_shape: pastPatientEncounterController.removeEncounterReferral
    // business logic not yet extracted for removeEncounterReferral — see eir::uir's module docs
    console.warn("removeEncounterReferral: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
