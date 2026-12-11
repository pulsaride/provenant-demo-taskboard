import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { FacesMessages } from '../messages/faces-messages.service';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { ReportsTransferApi } from '../api/reports-transfer.api';
import { SearchControllerApi } from '../api/search-controller.api';
import { TransferIssueControllerApi } from '../api/transfer-issue-controller.api';
import { TransferIssueDirectControllerApi } from '../api/transfer-issue-direct-controller.api';
import { TransferRequestControllerApi } from '../api/transfer-request-controller.api';

@Component({
  selector: 'app-disbursement-index',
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
        <div class="row">
          <div class="col-12">
            <div class="ui-messages ui-widget" aria-live="polite" id="messages">
              @for (message of facesMessages.list(); track $index) {
                <div [class]="'ui-messages-' + message.severity.toLowerCase() + ' ui-corner-all'">
                  <ul><li><span [class]="'ui-messages-' + message.severity.toLowerCase() + '-summary'">{{ message.summary }}</span>@if (message.detail) {<span [class]="'ui-messages-' + message.severity.toLowerCase() + '-detail'">{{ message.detail }}</span>}</li></ul>
                </div>
              }
            </div>
          </div>
        </div>
        <div class="row">
          <div class="col-2">
            <!-- TODO(ui_text): static_text_not_carried:inside_component -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="navigateToCreateANewTransferRequest()" [disabled]="submitting()">Create Request</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="navigateToTransferRequestFinalize()" [disabled]="submitting()">Finalize Requests</button>
            <button type="button" (click)="makeListNull()" [disabled]="submitting()">Finalize Requests</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="navigateToTransferRequestApprove()" [disabled]="submitting()">Approve Requests</button>
            <button type="button" (click)="makeListNull()" [disabled]="submitting()">Approve Requests</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="makeListNull()" [disabled]="submitting()">Approved Requests</button>
            <!-- TODO(ui_text): static_text_not_carried:inside_component -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="navigateToListPharmacyIssueRequests()" [disabled]="submitting()">Issue for Requests</button>
            <button type="button" (click)="makeListNull()" [disabled]="submitting()">Issue for Requests</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="navigateToIssueForRequestListToFinalize()" [disabled]="submitting()">Finalize Issues</button>
            <button type="button" (click)="makeListNull()" [disabled]="submitting()">Finalize Issues</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="navigateToIssueForRequestListToApprove()" [disabled]="submitting()">Approve Issues</button>
            <button type="button" (click)="makeListNull()" [disabled]="submitting()">Approve Issues</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="navigateToDirectPharmacyIssue()" [disabled]="submitting()">Direct Issue</button>
            <button type="button" (click)="makeNull()" [disabled]="submitting()">Direct Issue</button>
            <!-- TODO(ui_text): static_text_not_carried:inside_component -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="makeListNull()" [disabled]="submitting()">Receive Issued Items</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="navigateToReceiveListToFinalize()" [disabled]="submitting()">Finalize Receives</button>
            <button type="button" (click)="makeListNull()" [disabled]="submitting()">Finalize Receives</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="navigateToReceiveListToApprove()" [disabled]="submitting()">Approve Receives</button>
            <button type="button" (click)="makeListNull()" [disabled]="submitting()">Approve Receives</button>
            <!-- TODO(ui_text): static_text_not_carried:inside_component -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="navigateToPharmacyTransferReports()" [disabled]="submitting()">Transfer Reports</button>
          </div>
          <div class="col-10">
            <div class="ui-panel">
              <div class="ui-panel-titlebar"><span class="ui-panel-title">Disbursement Management</span></div>
              <div class="ui-panel-content">
                <div class="text-center p-5">
                  <h3>Welcome to Disbursement Management</h3>
                  <p class="mt-3"> Please select a function from the left menu to get started. </p>
                  <div class="mt-4">
                    <table class="ui-panelgrid mx-auto" style="max-width: 600px;">
                      <tbody>
                        <tr>
                          <td class="ui-panelgrid-cell"><span class="font-weight-bold">Transfer Requests</span></td>
                          <td class="ui-panelgrid-cell">Create, finalize, and approve transfer requests</td>
                        </tr>
                        <tr>
                          <td class="ui-panelgrid-cell"><span class="font-weight-bold">Issues</span></td>
                          <td class="ui-panelgrid-cell">Issue items for requests or direct issues</td>
                        </tr>
                        <tr>
                          <td class="ui-panelgrid-cell"><span class="font-weight-bold">Receive</span></td>
                          <td class="ui-panelgrid-cell">Receive issued items</td>
                        </tr>
                        <tr>
                          <td class="ui-panelgrid-cell"><span class="font-weight-bold">Reports</span></td>
                          <td class="ui-panelgrid-cell">View transfer and disbursement reports</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      }
      <button type="button" routerLink="/pharmacy-transfer-issued-list">pharmacy-transfer-issued-list</button>
      <button type="button" routerLink="/pharmacy-transfer-request-list-approved">pharmacy-transfer-request-list-approved</button>
      <!-- TODO(p:ajax event=tabChange process=&#64;this) bound to offset:765: ajax_owner_not_emitted -->
    </form>
  `,
})
export class DisbursementIndexComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    private readonly reportsTransferApi: ReportsTransferApi,
    private readonly searchControllerApi: SearchControllerApi,
    private readonly transferIssueControllerApi: TransferIssueControllerApi,
    private readonly transferIssueDirectControllerApi: TransferIssueDirectControllerApi,
    private readonly transferRequestControllerApi: TransferRequestControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-disbursement-index-xhtml');
  }

  protected navigateToCreateANewTransferRequest(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.transferRequestControllerApi.navigateToCreateANewTransferRequest().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/pharmacy-transfer-request');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToCreateANewTransferRequest', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToTransferRequestFinalize(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToTransferRequestFinalize().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/pharmacy-transfer-request-list-to-finalize');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToTransferRequestFinalize', error);
        this.submitting.set(false);
      },
    });
  }

  protected makeListNull(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.makeListNull().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('makeListNull', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToTransferRequestApprove(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToTransferRequestApprove().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/pharmacy-transfer-request-list-to-approve');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToTransferRequestApprove', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToListPharmacyIssueRequests(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.transferIssueControllerApi.navigateToListPharmacyIssueRequests().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/pharmacy-transfer-request-list');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToListPharmacyIssueRequests', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToIssueForRequestListToFinalize(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToIssueForRequestListToFinalize().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/pharmacy-issue-for-request-list-to-finalize');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToIssueForRequestListToFinalize', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToIssueForRequestListToApprove(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToIssueForRequestListToApprove().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/pharmacy-issue-for-request-list-to-approve');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToIssueForRequestListToApprove', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToDirectPharmacyIssue(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.transferIssueDirectControllerApi.navigateToDirectPharmacyIssue().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/pharmacy-transfer-issue-direct-department');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToDirectPharmacyIssue', error);
        this.submitting.set(false);
      },
    });
  }

  protected makeNull(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.transferIssueControllerApi.makeNull().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('makeNull', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToReceiveListToFinalize(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToReceiveListToFinalize().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/pharmacy-receive-list-to-finalize');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToReceiveListToFinalize', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToReceiveListToApprove(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToReceiveListToApprove().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/pharmacy-receive-list-to-approve');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToReceiveListToApprove', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPharmacyTransferReports(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/pharmacy/disbursement_index.xhtml)
    this.reportsTransferApi.navigateToPharmacyTransferReports().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToPharmacyTransferReports', error);
        this.submitting.set(false);
      },
    });
  }
}
