import { ChangeDetectionStrategy, Component } from '@angular/core';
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

@Component({
  selector: 'app-alternative-report-selector',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" data-legacy-body>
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
        <span class="opdPanel">
          <div class="ui-growl ui-widget" id="msg">
            @for (message of facesMessages.list(); track $index) {
              <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
                <div class="ui-growl-item">
                  <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
                </div>
              </div>
            }
          </div>
          <div class="ui-panel">
            <div class="ui-panel-titlebar"><span class="ui-panel-title"><label class="mx-4">Select Alternative Report</label></span></div>
            <div class="ui-panel-content">
              <div class="row">
                <div class="col-2"></div>
                <div class="col-3">
                  <!-- TODO(ui_text): label_not_extracted -->
                  <select id="currentReportInvestigation" formControlName="currentReportInvestigation">
                    <option [ngValue]="null">Select Alternative Report</option>
                    @for (item of itemsForParentItemOptions(); track $index) {
                      <option [ngValue]="item">{{ item.name }}</option>
                    }
                  </select>
                  <!-- TODO(widget-attributes): attributes bound to currentReportInvestigation not reproduced: class -->
                </div>
                <div class="col-3">
                  <!-- TODO(ui_text): label_not_extracted -->
                  <select id="currentPatientSampleComponant" formControlName="currentPatientSampleComponant">
                    <option [ngValue]="null">Select Sample</option>
                    <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
                  </select>
                  <!-- TODO(widget-attributes): attributes bound to currentPatientSampleComponant not reproduced: class -->
                </div>
                <div class="col-2">
      <!-- TODO(widget): call bound to patientReportController.enterNewAlternativeReportFormat not emitted: endpoint_not_available -->
                </div>
                <div class="col-2"></div>
              </div>
            </div>
          </div>
        </span>
      }
    </form>
  `,
})
export class AlternativeReportSelectorComponent {
  // TODO(options): populate from the legacy items property (declared List<Item>); not extracted yet
  protected readonly itemsForParentItemOptions = signal<ReadonlyArray<{ name: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    currentReportInvestigation: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    currentPatientSampleComponant: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_non_literal_return; action method enterNewAlternativeReportFormat(path): argument binding unproven, no call emitted (source: src/main/webapp/lab/alternative_report_selector.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-lab-alternative-report-selector-xhtml');
  }
}
