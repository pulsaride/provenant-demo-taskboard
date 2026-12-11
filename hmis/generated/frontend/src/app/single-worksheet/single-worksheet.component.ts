import { ChangeDetectionStrategy, Component } from '@angular/core';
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
  selector: 'app-single-worksheet',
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
        <div class="ui-growl ui-widget">
          @for (message of facesMessages.list(); track $index) {
            <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
              <div class="ui-growl-item">
                <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
              </div>
            </div>
          }
        </div>
        <!-- TODO(ui_text): panel_group_attribute:id -->
        <div class="nonPrintBlock"><!-- TODO(ui_text): command_text_not_carried --></div>
        <div class="ui-panel fiveinchbillBreakRuhunu" style="margin: auto; border: 0px; padding: 10px!important; font-size:110%">
          <div class="ui-panel-content">
            <!-- TODO(ui_text): layout_id_not_carried -->
            <div>
              <!-- TODO(ui_text): panel_group_attribute:id -->
              <div>
                <div>
                  <span style="min-width: 100%; padding: 5px!important; margin: 5px;">
                    <div class="row">
                      <div class="col-3"><label>Name : </label></div>
                      <div class="col-7">
                        <span>{{ displayValues.nameWithTitle }}</span>
                      </div>
                    </div>
                    <div class="row">
                      <div class="col-3"><label>Sex : </label></div>
                      <div class="col-7">
                        <span>{{ displayValues.sex }}</span>
                      </div>
                    </div>
                    <div class="row">
                      <div class="col-3"><label>Age : </label></div>
                      <div class="col-7"><!-- TODO(ui_text): output_label_text_not_carried --></div>
                    </div>
                    <div class="row">
                      <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                      <label>Ref. Doc : </label>
                      <span>{{ displayValues.nameWithTitle }}</span>
                      <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                      <label>Ref. Doc : </label>
                      <span>{{ displayValues.nameWithTitle }}</span>
                    </div>
                    <div class="row">
                      <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                      <label>CC Name : </label>
                      <span>{{ displayValues.name }}</span>
                    </div>
                    <div class="row">
                      <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                      <label>BHT No : </label>
                      <span>{{ displayValues.bhtNo }}</span>
                      <label>Room No : </label>
                      <span>{{ displayValues.name }}</span>
                    </div>
                    <div class="row">
                      <div class="col-3"><label>Test : </label></div>
                      <div class="col-7">
                        <span>{{ displayValues.name }}</span>
                      </div>
                    </div>
                    <div class="row">
                      <div class="col-3"><label>Bill Id : </label></div>
                      <div class="col-7">
                        <span>{{ displayValues.deptId }}</span>
                      </div>
                    </div>
                    <div class="row">
                      <div class="col-3"><label>Bill At : </label></div>
                      <div class="col-7">
                        <span>{{ displayValues.createdAt }}</span>
                      </div>
                    </div>
                    <div class="row">
                      <div class="col-3"><label>Sample At : </label></div>
                      <div class="col-7">
                        <span>{{ displayValues.sampledAt }}</span>
                      </div>
                    </div>
                    <div class="row">
                      <div class="col-3"><label>Col. At : </label></div>
                      <div class="col-7">
                        <span>{{ displayValues.receivedAt }}</span>
                      </div>
                    </div>
                    <div class="row" style="font-weight: 600;">
                      <div class="col-3"><label>Sample Id : </label></div>
                      <div class="col-7">
                        <div class="d-flex gap-2"><!-- TODO(ui_text): text_expression_not_carried --></div>
                      </div>
                    </div>
                  </span>
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <label>Macroscopy</label>
                  <label>................................................................................................</label>
                  <label>Microscopy</label>
                  <label>........................................................................</label>
                  <label>Colony Count</label>
                  <label>........................................................................</label>
                  <label>Comments</label>
                  <label>........................................................................</label>
      <!-- TODO(widget): p:dataGrid bound to antibioticController.items not emitted: data_component_not_modelled -->
                  <table>
      <!-- TODO(widget): ui:repeat bound to patientInvestigationController.current.investigation.reportItems not emitted: endpoint_not_available -->
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      }
    </form>
  `,
})
export class SingleWorksheetComponent {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { nameWithTitle: string; sex: unknown; name: string; bhtNo: string; deptId: string; createdAt: string; sampledAt: string; receivedAt: string } = { nameWithTitle: '', sex: null, name: '', bhtNo: '', deptId: '', createdAt: '', sampledAt: '', receivedAt: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/lab/single_worksheet.xhtml@835)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-lab-single-worksheet-xhtml');
  }
}
