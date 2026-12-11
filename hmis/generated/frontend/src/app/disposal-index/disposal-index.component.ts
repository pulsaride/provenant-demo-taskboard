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
import { DisposalReturnWorkflowControllerApi } from '../api/disposal-return-workflow-controller.api';
import { PharmacyIssueControllerApi } from '../api/pharmacy-issue-controller.api';
import { SearchControllerApi } from '../api/search-controller.api';

@Component({
  selector: 'app-disposal-index',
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
            <button type="button" (click)="resetAll()" [disabled]="submitting()">New Consumption Issue</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="makeListNull()" [disabled]="submitting()">Finalize Issues</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="makeListNull()" [disabled]="submitting()">Approve Issues</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="makeListNull()" [disabled]="submitting()">Search Issue Bill</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="makeListNull()" [disabled]="submitting()">Search Issue Bill Items</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="makeListNull()" [disabled]="submitting()">Search Issue Return Bill</button>
            <!-- TODO(ui_text): static_text_not_carried:inside_component -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="navigateToCreateDisposalReturn()" [disabled]="submitting()">Create Return</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="navigateToFinalizeDisposalReturn()" [disabled]="submitting()">Finalize Returns</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="navigateToApproveDisposalReturn()" [disabled]="submitting()">Approve Returns</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="navigateToCompletedDisposalReturns()" [disabled]="submitting()">Completed Returns</button>
          </div>
          <div class="col-10">
            <div class="ui-panel">
              <div class="ui-panel-titlebar"><span class="ui-panel-title">Consumption Management</span></div>
              <div class="ui-panel-content">
                <div class="text-center p-5">
                  <h3>Welcome to Consumption Management</h3>
                  <p class="mt-3"> Please select a function from the left menu to get started. </p>
                  <div class="mt-4">
                    <table class="ui-panelgrid mx-auto" style="max-width: 600px;">
                      <tbody>
                        <tr>
                          <td class="ui-panelgrid-cell"><span class="font-weight-bold">Issue</span></td>
                          <td class="ui-panelgrid-cell">Create consumption issue bills and search existing bills</td>
                        </tr>
                        <tr>
                          <td class="ui-panelgrid-cell"><span class="font-weight-bold">Returns</span></td>
                          <td class="ui-panelgrid-cell">Create, finalize, approve, and view completed consumption returns</td>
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
      <button type="button" routerLink="/pharmacy-disposal-issue-list-to-approve">pharmacy-disposal-issue-list-to-approve</button>
      <button type="button" routerLink="/pharmacy-disposal-issue-list-to-finalize">pharmacy-disposal-issue-list-to-finalize</button>
      <button type="button" routerLink="/pharmacy-pharmacy-issue">pharmacy-pharmacy-issue</button>
      <button type="button" routerLink="/pharmacy-search-issue-bill">pharmacy-search-issue-bill</button>
      <button type="button" routerLink="/pharmacy-search-issue-bill-item">pharmacy-search-issue-bill-item</button>
      <button type="button" routerLink="/pharmacy-search-issue-bill-return">pharmacy-search-issue-bill-return</button>
      <!-- TODO(p:ajax event=tabChange process=&#64;this) bound to offset:764: ajax_owner_not_emitted -->
    </form>
  `,
})
export class DisposalIndexComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    private readonly disposalReturnWorkflowControllerApi: DisposalReturnWorkflowControllerApi,
    private readonly pharmacyIssueControllerApi: PharmacyIssueControllerApi,
    private readonly searchControllerApi: SearchControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-disposal-index-xhtml');
  }

  protected resetAll(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyIssueControllerApi.resetAll().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('resetAll', error);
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

  protected navigateToCreateDisposalReturn(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.disposalReturnWorkflowControllerApi.navigateToCreateDisposalReturn().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/pharmacy-search-issue-bill-for-return');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToCreateDisposalReturn', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToFinalizeDisposalReturn(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.disposalReturnWorkflowControllerApi.navigateToFinalizeDisposalReturn().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/pharmacy-disposal-return-finalize');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToFinalizeDisposalReturn', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToApproveDisposalReturn(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.disposalReturnWorkflowControllerApi.navigateToApproveDisposalReturn().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/pharmacy-disposal-return-approve');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToApproveDisposalReturn', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCompletedDisposalReturns(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.disposalReturnWorkflowControllerApi.navigateToCompletedDisposalReturns().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/pharmacy-disposal-return-completed');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToCompletedDisposalReturns', error);
        this.submitting.set(false);
      },
    });
  }
}
