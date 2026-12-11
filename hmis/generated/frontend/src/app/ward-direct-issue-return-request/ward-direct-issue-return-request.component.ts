import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { DirectIssueReturnRequestControllerApi } from '../api/direct-issue-return-request-controller.api';
import { DirectIssueReturnRequestControllerSelectedIssueBillView } from '../api/models';

@Component({
  selector: 'app-ward-direct-issue-return-request',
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
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <label class="d-block mb-2">A direct issue is returned only by the pharmacy that issued it. Send a request here; no stock or bill changes until that pharmacy approves it.</label>
      <!-- TODO(widget): p:dataTable bound to directIssueReturnRequestController.issueBills not emitted: table_attributes_unsupported (column:rendered) -->
      <!-- TODO(widget): p:dataTable bound to directIssueReturnRequestController.lines not emitted: endpoint_not_available -->
        <!-- TODO(ui_text): label_not_extracted -->
        <textarea id="comment" formControlName="comment" class="w-100" rows="2"></textarea>
        <button type="button" (click)="submit()" [disabled]="submitting()">Send Return Request to Pharmacy</button>
      <!-- TODO(widget): p:dataTable bound to directIssueReturnRequestController.recentRequests not emitted: endpoint_not_available -->
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(widget): p:dataTable bound to directIssueReturnRequestController.submittedRequest.billItems not emitted: endpoint_not_available -->
        <button type="button" (click)="navigateToNewRequest()" [disabled]="submitting()">New Request</button>
      }
      <!-- TODO(p:commandButton class=ui-button-success m-1 event=action process=&#64;this update=:formDirectIssueReturnRequest:panelRequestLines) bound to offset:3377: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-success event=action update=:formDirectIssueReturnRequest) bound to directIssueReturnRequestController.submit: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-warning m-1 event=action onclick=return confirm(&#39;Withdraw this return request?&#39;); process=&#64;this update=:formDirectIssueReturnRequest) bound to offset:9599: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-warning m-1 event=action onclick=return confirm(&#39;Withdraw this return request?&#39;); process=&#64;this update=:formDirectIssueReturnRequest) bound to offset:9599: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class WardDirectIssueReturnRequestComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    comment: [''],
  });


  protected directIssueReturnRequestController: { selectedIssueBill: DirectIssueReturnRequestControllerSelectedIssueBillView | null; comment: string | null } = { selectedIssueBill: null, comment: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly directIssueReturnRequestControllerApi: DirectIssueReturnRequestControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-ward-ward-direct-issue-return-request-xhtml');
    this.directIssueReturnRequestControllerApi.getSelectedIssueBill().subscribe({
      next: (value) => { this.directIssueReturnRequestController.selectedIssueBill = value;  },
      error: (error: unknown) => { console.error('directIssueReturnRequestController.selectedIssueBill', error); },
    });
    this.directIssueReturnRequestControllerApi.getComment().subscribe({
      next: (value) => { this.directIssueReturnRequestController.comment = value; if (value != null) { this.form.patchValue({ comment: value }); } },
      error: (error: unknown) => { console.error('directIssueReturnRequestController.comment', error); },
    });
  }

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: directIssueReturnRequestController.submit
    // business logic not yet extracted for submit — see eir::uir's module docs
    console.warn("submit: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToNewRequest(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: directIssueReturnRequestController.navigateToNewRequest
    // business logic not yet extracted for navigateToNewRequest — see eir::uir's module docs
    console.warn("navigateToNewRequest: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/ward/ward_direct_issue_return_request.xhtml)
    this.submitting.set(false);
  }
}
