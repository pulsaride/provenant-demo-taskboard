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
import { RequestControllerApi } from '../api/request-controller.api';

@Component({
  selector: 'app-cc-bill-cancellation-request-cancel',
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
        <span class="alignTop">
          <div class="ui-panel">
            <div class="ui-panel-titlebar">
              <span class="ui-panel-title">
                Bill Cancellation Request Cancellation
                <button type="button" (click)="navigateToBackSearchRequest()" [disabled]="submitting()">Back to Search </button>
              </span>
            </div>
            <div class="ui-panel-content">
              <div class="row mt-2 mb-3">
                <div class="d-flex justify-content-end gap-2">
                  <!-- TODO(widget): p:inputText bound to comment not emitted: widget_attributes_unsupported (disabled) -->
                  <button type="button" (click)="cancelRequestbyUser()" [disabled]="submitting()">Cancel Request </button>
                </div>
              </div>
              <div class="row">
                <div class="col-4">
                  <div class="ui-panel">
                    <div class="ui-panel-titlebar"><span class="ui-panel-title"><label class="mx-2">Patient Details</label></span></div>
                    <div class="ui-panel-content"><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --></div>
                  </div>
                </div>
                <div class="col-4">
                  <!-- TODO(ui_text): layout_attributes_unsupported:class -->
                  <table class="ui-panelgrid">
                    <tbody>
                      <tr>
                        <td class="ui-panelgrid-cell"><label>Request No</label></td>
                        <td class="ui-panelgrid-cell"><label class="d-flex justify-content-center">:</label></td>
                        <td class="ui-panelgrid-cell">
                          <span>{{ displayValues.requestNo }}</span>
                        </td>
                      </tr>
                      <tr>
                        <td class="ui-panelgrid-cell"><label>Request Type</label></td>
                        <td class="ui-panelgrid-cell"><label class="d-flex justify-content-center">:</label></td>
                        <td class="ui-panelgrid-cell">
                          <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                          <!-- TODO(widget): p:badge bound to displayName not emitted: widget_not_proven -->
                          <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                          <!-- TODO(widget): p:badge bound to displayName not emitted: widget_not_proven -->
                          <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                          <!-- TODO(widget): p:badge bound to displayName not emitted: widget_not_proven -->
                        </td>
                      </tr>
                      <tr>
                        <td class="ui-panelgrid-cell"><label>Request Status</label></td>
                        <td class="ui-panelgrid-cell"><label class="d-flex justify-content-center">:</label></td>
                        <td class="ui-panelgrid-cell">
                          <!-- TODO(widget): p:badge bound to label not emitted: widget_not_proven -->
                        </td>
                      </tr>
                      <tr>
                        <td class="ui-panelgrid-cell"><label>Requested Bill</label></td>
                        <td class="ui-panelgrid-cell"><label class="d-flex justify-content-center">:</label></td>
                        <td class="ui-panelgrid-cell">
                          <span>{{ displayValues.deptId }}</span>
                        </td>
                      </tr>
                      <tr>
                        <td class="ui-panelgrid-cell"><label>Request By</label></td>
                        <td class="ui-panelgrid-cell"><label class="d-flex justify-content-center">:</label></td>
                        <td class="ui-panelgrid-cell">
                          <span>{{ displayValues.nameWithTitle }}</span>
                        </td>
                      </tr>
                      <tr>
                        <td class="ui-panelgrid-cell"><label>Request From</label></td>
                        <td class="ui-panelgrid-cell"><label class="d-flex justify-content-center">:</label></td>
                        <td class="ui-panelgrid-cell">
                          <span>{{ displayValues.name }}</span>
                        </td>
                      </tr>
                      <tr>
                        <td class="ui-panelgrid-cell"><label>Request At</label></td>
                        <td class="ui-panelgrid-cell"><label class="d-flex justify-content-center">:</label></td>
                        <td class="ui-panelgrid-cell">
                          <span>{{ displayValues.requestAt }}</span>
                        </td>
                      </tr>
                      <tr>
                        <td class="ui-panelgrid-cell"><label>Request Reason</label></td>
                        <td class="ui-panelgrid-cell"><label class="d-flex justify-content-center">:</label></td>
                        <td class="ui-panelgrid-cell">
                          <span>{{ displayValues.requestReason }}</span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div class="col-4">
                  <div class="ui-panel">
                    <div class="ui-panel-titlebar"><span class="ui-panel-title"><label class="mx-2">Bill Preview</label></span></div>
                    <div class="ui-panel-content">
                      <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): ui:repeat bound to requestController.bills not emitted: endpoint_not_available -->
                      <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): ui:repeat bound to requestController.bills not emitted: endpoint_not_available -->
                      <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): ui:repeat bound to requestController.bills not emitted: endpoint_not_available -->
                      <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): ui:repeat bound to requestController.bills not emitted: endpoint_not_available -->
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </span>
      }
    </form>
  `,
})
export class CcBillCancellationRequestCancelComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { requestNo: string; deptId: string; nameWithTitle: string; name: string; requestAt: string; requestReason: string } = { requestNo: '', deptId: '', nameWithTitle: '', name: '', requestAt: '', requestReason: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected requestController: { comment: string | null } = { comment: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly requestControllerApi: RequestControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-common-request-cc-bill-cancellation-request-cancel-xhtml');
    this.requestControllerApi.getComment().subscribe({
      next: (value) => { this.requestController.comment = value; /* TODO(read): scalar_control_not_proven: requestController.comment */ },
      error: (error: unknown) => { console.error('requestController.comment', error); },
    });
  }

  protected navigateToBackSearchRequest(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): scalar_control_not_proven: requestController.navigateToBackSearchRequest
    // business logic not yet extracted for navigateToBackSearchRequest — see eir::uir's module docs
    console.warn("navigateToBackSearchRequest: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /view-request; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/common/request/cc_bill_cancellation_request_cancel.xhtml)
    this.submitting.set(false);
  }

  protected cancelRequestbyUser(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): scalar_control_not_proven: requestController.cancelRequestbyUser
    // business logic not yet extracted for cancelRequestbyUser — see eir::uir's module docs
    console.warn("cancelRequestbyUser: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
