import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { DirectIssueReturnRequestControllerApi } from '../api/direct-issue-return-request-controller.api';
import { DirectIssueReturnRequestControllerSelectedRequestItemsView } from '../api/models';

@Component({
  selector: 'app-pharmacy-direct-issue-return-request-list',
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
        <div class="ui-panel">
          <div class="ui-panel-titlebar"><span class="ui-panel-title"><label class="mx-4">Inpatient Direct Issue Return Requests</label></span></div>
          <div class="ui-panel-content">
            <label class="d-block mb-2">Return requests raised by wards for medicines this department issued directly to inpatients. Approving opens the normal return with the requested quantities filled in; nothing changes until you settle it.</label>
      <!-- TODO(widget): p:dataTable bound to directIssueReturnRequestController.pendingRequests not emitted: endpoint_not_available -->
            <!-- TODO(widget): p:dialog bound to  not emitted: dialog_attributes_unsupported:header -->
          </div>
        </div>
      }
      <!-- TODO(p:commandButton class=ui-button-secondary m-1 event=action oncomplete=PF(&#39;dlgRequestItems&#39;).show(); process=&#64;this update=:formDirectIssueReturnRequests:dlgRequestItems) bound to offset:3078: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary m-1 event=action oncomplete=PF(&#39;dlgRequestItems&#39;).show(); process=&#64;this update=:formDirectIssueReturnRequests:dlgRequestItems) bound to offset:3078: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:commandButton class=ui-button-danger event=action oncomplete=if (!args.validationFailed) PF(&#39;dlgRequestItems&#39;).hide(); process=&#64;this txtRejectComment update=:formDirectIssueReturnRequests) bound to directIssueReturnRequestController.reject: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-danger event=action oncomplete=if (!args.validationFailed) PF(&#39;dlgRequestItems&#39;).hide(); process=&#64;this txtRejectComment update=:formDirectIssueReturnRequests) bound to directIssueReturnRequestController.reject: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;dlgRequestItems&#39;).hide();) bound to offset:5984: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;dlgRequestItems&#39;).hide();) bound to offset:5984: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class PharmacyDirectIssueReturnRequestListComponent implements OnInit {
  protected readonly form = this.fb.nonNullable.group({
  });


  protected directIssueReturnRequestController: { rejectComment: string | null; selectedRequestItems: DirectIssueReturnRequestControllerSelectedRequestItemsView[] } = { rejectComment: null, selectedRequestItems: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly directIssueReturnRequestControllerApi: DirectIssueReturnRequestControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_non_literal_return; action method approve(path): argument binding unproven, no call emitted (source: src/main/webapp/pharmacy/pharmacy_direct_issue_return_request_list.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-pharmacy-direct-issue-return-request-list-xhtml');
    this.directIssueReturnRequestControllerApi.getRejectComment().subscribe({
      next: (value) => { this.directIssueReturnRequestController.rejectComment = value; /* TODO(read): scalar_control_not_proven: directIssueReturnRequestController.rejectComment */ },
      error: (error: unknown) => { console.error('directIssueReturnRequestController.rejectComment', error); },
    });
    this.directIssueReturnRequestControllerApi.getSelectedRequestItems().subscribe({
      next: (value) => { this.directIssueReturnRequestController.selectedRequestItems = value;  },
      error: (error: unknown) => { console.error('directIssueReturnRequestController.selectedRequestItems', error); },
    });
  }
}
