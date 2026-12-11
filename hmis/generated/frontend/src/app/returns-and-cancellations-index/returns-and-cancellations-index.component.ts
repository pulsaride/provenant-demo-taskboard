import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { FacesMessages } from '../messages/faces-messages.service';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { DirectPurchaseReturnWorkflowControllerApi } from '../api/direct-purchase-return-workflow-controller.api';
import { DisposalReturnWorkflowControllerApi } from '../api/disposal-return-workflow-controller.api';
import { SearchControllerApi } from '../api/search-controller.api';

@Component({
  selector: 'app-returns-and-cancellations-index',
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
            <button type="button" (click)="navigateToReturnReceivedGoods()" [disabled]="submitting()">Return Received Goods (Legacy)</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="navigateToCreateGrnReturn()" [disabled]="submitting()">Create GRN Return</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="navigateToFinalizeGrnReturn()" [disabled]="submitting()">Finalize GRN Return</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="navigateToApproveGrnReturn()" [disabled]="submitting()">Approve GRN Return</button>
            <!-- TODO(ui_text): static_text_not_carried:inside_component -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="navigateToCreateDirectPurchaseReturn()" [disabled]="submitting()">Create Direct Purchase Return</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="navigateToFinalizeDirectPurchaseReturn()" [disabled]="submitting()">Finalize Direct Purchase Return</button>
            <button type="button" (click)="makeListNull()" [disabled]="submitting()">Finalize Direct Purchase Return</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="navigateToApproveDirectPurchaseReturn()" [disabled]="submitting()">Approve Direct Purchase Return</button>
            <!-- TODO(ui_text): static_text_not_carried:inside_component -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="navigateToCreateDisposalReturn()" [disabled]="submitting()">Create Consumption Return</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="navigateToFinalizeDisposalReturn()" [disabled]="submitting()">Finalize Consumption Return</button>
            <button type="button" (click)="makeNull()" [disabled]="submitting()">Finalize Consumption Return</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="navigateToApproveDisposalReturn()" [disabled]="submitting()">Approve Consumption Return</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="navigateToCompletedDisposalReturns()" [disabled]="submitting()">Completed Returns</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="navigateToPharmacyReturnWithoutReceipt()" [disabled]="submitting()">Return without Receipt</button>
            <!-- TODO(ui_text): static_text_not_carried:inside_component -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="navigateToPharmacyReturnWithoutReceipt()" [disabled]="submitting()">Return without Receipt</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="navigateToCancelPurchaseOrder()" [disabled]="submitting()">Multiple Purchase Order Cancellation</button>
            <button type="button" (click)="makeNull()" [disabled]="submitting()">Multiple Purchase Order Cancellation</button>
          </div>
          <div class="col-10"></div>
        </div>
      }
      <!-- TODO(p:ajax event=tabChange process=&#64;this) bound to offset:763: ajax_owner_not_emitted -->
    </form>
  `,
})
export class ReturnsAndCancellationsIndexComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    private readonly directPurchaseReturnWorkflowControllerApi: DirectPurchaseReturnWorkflowControllerApi,
    private readonly disposalReturnWorkflowControllerApi: DisposalReturnWorkflowControllerApi,
    private readonly searchControllerApi: SearchControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-returns-and-cancellations-index-xhtml');
  }

  protected navigateToReturnReceivedGoods(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToReturnReceivedGoods().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/pharmacy-grn-list-for-return');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToReturnReceivedGoods', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCreateGrnReturn(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: grnReturnWorkflowController.navigateToCreateGrnReturn
    // business logic not yet extracted for navigateToCreateGrnReturn — see eir::uir's module docs
    console.warn("navigateToCreateGrnReturn: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /pharmacy-grn-return-request; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/pharmacy/returns_and_cancellations_index.xhtml)
    this.submitting.set(false);
  }

  protected navigateToFinalizeGrnReturn(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: grnReturnWorkflowController.navigateToFinalizeGrnReturn
    // business logic not yet extracted for navigateToFinalizeGrnReturn — see eir::uir's module docs
    console.warn("navigateToFinalizeGrnReturn: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /pharmacy-grn-return-list-to-finalize; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/pharmacy/returns_and_cancellations_index.xhtml)
    this.submitting.set(false);
  }

  protected navigateToApproveGrnReturn(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: grnReturnWorkflowController.navigateToApproveGrnReturn
    // business logic not yet extracted for navigateToApproveGrnReturn — see eir::uir's module docs
    console.warn("navigateToApproveGrnReturn: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /pharmacy-grn-return-list-to-approve; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/pharmacy/returns_and_cancellations_index.xhtml)
    this.submitting.set(false);
  }

  protected navigateToCreateDirectPurchaseReturn(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: directPurchaseReturnWorkflowController.navigateToCreateDirectPurchaseReturn
    // business logic not yet extracted for navigateToCreateDirectPurchaseReturn — see eir::uir's module docs
    console.warn("navigateToCreateDirectPurchaseReturn: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /pharmacy-direct-purchase-return-request; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/pharmacy/returns_and_cancellations_index.xhtml)
    this.submitting.set(false);
  }

  protected navigateToFinalizeDirectPurchaseReturn(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: directPurchaseReturnWorkflowController.navigateToFinalizeDirectPurchaseReturn
    // business logic not yet extracted for navigateToFinalizeDirectPurchaseReturn — see eir::uir's module docs
    console.warn("navigateToFinalizeDirectPurchaseReturn: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /pharmacy-direct-purchase-return-list-to-finalize; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/pharmacy/returns_and_cancellations_index.xhtml)
    this.submitting.set(false);
  }

  protected makeListNull(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.directPurchaseReturnWorkflowControllerApi.makeListNull().subscribe({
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

  protected navigateToApproveDirectPurchaseReturn(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: directPurchaseReturnWorkflowController.navigateToApproveDirectPurchaseReturn
    // business logic not yet extracted for navigateToApproveDirectPurchaseReturn — see eir::uir's module docs
    console.warn("navigateToApproveDirectPurchaseReturn: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /pharmacy-direct-purchase-return-list-to-approve; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/pharmacy/returns_and_cancellations_index.xhtml)
    this.submitting.set(false);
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

  protected makeNull(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // business logic not yet extracted for makeNull — see eir::uir's module docs
    console.warn("makeNull: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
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

  protected navigateToPharmacyReturnWithoutReceipt(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToPharmacyReturnWithoutReceipt().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/pharmacy-return-withouttresing');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToPharmacyReturnWithoutReceipt', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCancelPurchaseOrder(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToCancelPurchaseOrder().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/pharmacy-purhcase-order-list-to-cancel');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToCancelPurchaseOrder', error);
        this.submitting.set(false);
      },
    });
  }
}
