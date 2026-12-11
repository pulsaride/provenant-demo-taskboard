import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { FacesMessages } from '../messages/faces-messages.service';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { PatientInvestigationControllerApi } from '../api/patient-investigation-controller.api';

@Component({
  selector: 'app-lab-receive',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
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
        <div class="mt-2">
          <!-- TODO(ui_text): layout_attributes_unsupported:header -->
          <table class="ui-panelgrid">
            <tbody>
              <tr>
                <td class="ui-panelgrid-cell">
                  <!-- TODO(ui_text): layout_attributes_unsupported:class -->
                  <label>From Date</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="fromDate" type="text" formControlName="fromDate" />
                  <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: pattern -->
                  <label>To Date</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="toDate" type="text" formControlName="toDate" />
                  <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: pattern -->
      <!-- TODO(widget): p:dataTable bound to patientInvestigationController.toReceive not emitted: table_attributes_unsupported (ajax, column:class, column:selectionMode, selection) -->
                </td>
                <td class="ui-panelgrid-cell">
                  <!-- TODO(ui_text): panel_group_attribute:id -->
                  <div class="ui-panel" style="margin: auto; border: 0px; padding: 0px; font-size:110%">
                    <div class="ui-panel-content">
                      <!-- TODO(ui_text): layout_id_not_carried -->
                      <div>
                        <div>
      <!-- TODO(widget): ui:repeat bound to patientInvestigationController.selectedToReceive not emitted: endpoint_not_available -->
                        </div>
                      </div>
                    </div>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      }
      <button type="button" routerLink="/lab-receive">lab-receive</button>
      <!-- TODO(f:ajax event= listener=#&#123;patientInvestigationController.markSelectedAsReceived&#125; process=&#64;this) bound to offset:1545: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=dateSelect process=toDate fromDate update=dtF toDate fromDate) bound to fromDate: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event=dateSelect process=toDate fromDate update=dtF toDate fromDate) bound to toDate: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=rowSelectCheckbox process=colSelect dtF update=:#&#123;p:resolveFirstComponentWithId(&#39;pPrintWorksheet&#39;,view).clientId&#125;) bound to patientInvestigationController.toReceive: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowUnselectCheckbox process=colSelect dtF update=:#&#123;p:resolveFirstComponentWithId(&#39;pPrintWorksheet&#39;,view).clientId&#125;) bound to patientInvestigationController.toReceive: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=toggleSelect process=colSelect dtF update=:#&#123;p:resolveFirstComponentWithId(&#39;pPrintWorksheet&#39;,view).clientId&#125;) bound to patientInvestigationController.toReceive: ajax_owner_not_emitted -->
    </form>
  `,
})
export class LabReceiveComponent implements OnInit {
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected patientInvestigationController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    private readonly patientInvestigationControllerApi: PatientInvestigationControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-lab-receive-xhtml');
    this.patientInvestigationControllerApi.getFromDate().subscribe({
      next: (value) => { this.patientInvestigationController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('patientInvestigationController.fromDate', error); },
    });
    this.patientInvestigationControllerApi.getToDate().subscribe({
      next: (value) => { this.patientInvestigationController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('patientInvestigationController.toDate', error); },
    });
  }
}
