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
import { PharmacyDirectPurchaseControllerApi } from '../api/pharmacy-direct-purchase-controller.api';
import { PharmacyPurchaseControllerApi } from '../api/pharmacy-purchase-controller.api';
import { PurchaseOrderRequestNativeSqlControllerApi } from '../api/purchase-order-request-native-sql-controller.api';
import { ReorderControllerApi } from '../api/reorder-controller.api';
import { SearchControllerApi } from '../api/search-controller.api';

@Component({
  selector: 'app-procurement-index',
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
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:content -->
      <div class="ui-messages ui-widget" aria-live="polite" id="messages">
        @for (message of facesMessages.list(); track $index) {
          <div [class]="'ui-messages-' + message.severity.toLowerCase() + ' ui-corner-all'">
            <ul><li><span [class]="'ui-messages-' + message.severity.toLowerCase() + '-summary'">{{ message.summary }}</span>@if (message.detail) {<span [class]="'ui-messages-' + message.severity.toLowerCase() + '-detail'">{{ message.detail }}</span>}</li></ul>
          </div>
        }
      </div>
      <button type="button" (click)="navigateToCreateNewPurchaseOrder()" [disabled]="submitting()">Create PO</button>
      <button type="button" (click)="autoOrderByDistributor()" [disabled]="submitting()">Auto Ordering - P Model</button>
      <button type="button" (click)="autoOrderByDistributor()" [disabled]="submitting()">Auto Ordering - Q Model</button>
      <button type="button" (click)="navigateToPurchaseOrderFinalize()" [disabled]="submitting()">Finalize POs</button>
      <button type="button" (click)="navigateToPurchaseOrderApprove()" [disabled]="submitting()">PO Approval</button>
      <button type="button" (click)="navigateToStartNewDirectPurchaseBill()" [disabled]="submitting()">Direct Purchase</button>
      <button type="button" (click)="makeNull()" [disabled]="submitting()">Direct Purchase</button>
      <button type="button" (click)="navigateToDirectPurchaseListToFinalize()" [disabled]="submitting()">Finalize Direct Purchase</button>
      <button type="button" (click)="navigateToDirectPurchaseListToApprove()" [disabled]="submitting()">Approve Direct Purchase</button>
      <button type="button" (click)="navigateToListPurchaseOrdersToReceiveDto()" [disabled]="submitting()">Create GRN from PO</button>
      <button type="button" (click)="navigateToGrnListToFinalize()" [disabled]="submitting()">GRN Finalize</button>
      <button type="button" (click)="navigateToGrnListToApprove()" [disabled]="submitting()">GRN Approval</button>
      <button type="button" (click)="navigateToStartNewDonationBill()" [disabled]="submitting()">Pharmacy Donations</button>
      <dialog id="dlg_procurementReturnConfigDialog">
        <header>Procurement Return Configuration</header>
        <div class="row">
          <div class="col-12">
            <div class="card config-section">
              <div class="card-header">
                <h6><i class="fas fa-check-circle"></i> Return Approval Settings</h6>
              </div>
              <div class="card-body">
                <div class="mb-3">
                  <label for="grnReturnApprovalRequired" class="ms-2">GRN Return - Approval Required</label>
                  <input id="grnReturnApprovalRequired" type="checkbox" formControlName="grnReturnApprovalRequired" />
                  <small class="form-text text-muted d-block">When enabled (default), a GRN Return must be Finalized and then separately Approved before stock and payments are processed. When disabled, Finalize completes the return immediately.</small>
                </div>
                <div class="mb-3">
                  <label for="directPurchaseReturnApprovalRequired" class="ms-2">Direct Purchase Return - Approval Required</label>
                  <input id="directPurchaseReturnApprovalRequired" type="checkbox" formControlName="directPurchaseReturnApprovalRequired" />
                  <small class="form-text text-muted d-block">When enabled (default), a Direct Purchase Return must be Finalized and then separately Approved before stock and payments are processed. When disabled, Finalize completes the return immediately.</small>
                </div>
                <div class="mb-3">
                  <label for="directPurchaseApprovalRequired" class="ms-2">Direct Purchase - Approval Required</label>
                  <input id="directPurchaseApprovalRequired" type="checkbox" formControlName="directPurchaseApprovalRequired" />
                  <small class="form-text text-muted d-block">When enabled, a Direct Purchase must be Saved, then Finalized, and then separately Approved before stock and payments are processed (the single-step &quot;Settle&quot; button is hidden). When disabled (default), the &quot;Settle&quot; button completes the purchase immediately in one step.</small>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="row mt-4">
          <div class="col-12">
            <div class="card">
              <div class="card-body">
                <div class="ui-messages ui-widget" aria-live="polite" id="procurementReturnConfigMessages">
                  @for (message of facesMessages.list(); track $index) {
                    <div [class]="'ui-messages-' + message.severity.toLowerCase() + ' ui-corner-all'">
                      <ul><li><span [class]="'ui-messages-' + message.severity.toLowerCase() + '-summary'">{{ message.summary }}</span>@if (message.detail) {<span [class]="'ui-messages-' + message.severity.toLowerCase() + '-detail'">{{ message.detail }}</span>}</li></ul>
                    </div>
                  }
                </div>
                <div class="d-flex gap-2">
                  <button type="button" class="ui-button-success" (click)="saveConfig()" [disabled]="submitting()">Apply &amp; Close</button>
                  <!-- TODO(ui_text): command_text_not_carried -->
                </div>
              </div>
            </div>
          </div>
        </div>
        <button type="button" (click)="hide_procurementReturnConfigDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:closeOnEscape -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:height -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <button type="button" routerLink="/pharmacy-pharmacy-purchase">pharmacy-pharmacy-purchase</button>
      <!-- TODO(p:ajax event=tabChange process=&#64;this) bound to offset:766: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;procurementReturnConfigDialog&#39;).show();) bound to offset:11797: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=open listener=#&#123;pharmacyReturnApprovalConfigController.loadCurrentConfig&#125; update=procurementReturnConfigForm) bound to offset:14330: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;procurementReturnConfigDialog&#39;).hide(); return false;) bound to offset:18644: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;procurementReturnConfigDialog&#39;).hide(); return false;) bound to offset:18644: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class ProcurementIndexComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    grnReturnApprovalRequired: [false],
    directPurchaseReturnApprovalRequired: [false],
    directPurchaseApprovalRequired: [false],
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    private readonly pharmacyDirectPurchaseControllerApi: PharmacyDirectPurchaseControllerApi,
    private readonly pharmacyPurchaseControllerApi: PharmacyPurchaseControllerApi,
    private readonly purchaseOrderRequestNativeSqlControllerApi: PurchaseOrderRequestNativeSqlControllerApi,
    private readonly reorderControllerApi: ReorderControllerApi,
    private readonly searchControllerApi: SearchControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-procurement-index-xhtml');
  }

  protected navigateToCreateNewPurchaseOrder(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.purchaseOrderRequestNativeSqlControllerApi.navigateToCreateNewPurchaseOrder().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/pharmacy-purhcase-order-request-native');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToCreateNewPurchaseOrder', error);
        this.submitting.set(false);
      },
    });
  }

  protected autoOrderByDistributor(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reorderControllerApi.autoOrderByDistributor().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/auto-ordering-by-distributor');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('autoOrderByDistributor', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPurchaseOrderFinalize(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToPurchaseOrderFinalize().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/pharmacy-purhcase-order-list-to-finalize');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToPurchaseOrderFinalize', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPurchaseOrderApprove(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: searchController.navigateToPurchaseOrderApprove
    // business logic not yet extracted for navigateToPurchaseOrderApprove — see eir::uir's module docs
    console.warn("navigateToPurchaseOrderApprove: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /pharmacy-purhcase-order-list-to-approve-dto; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/pharmacy/procurement_index.xhtml)
    this.submitting.set(false);
  }

  protected navigateToStartNewDirectPurchaseBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyDirectPurchaseControllerApi.navigateToStartNewDirectPurchaseBill().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/direct-purchase');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToStartNewDirectPurchaseBill', error);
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
    this.pharmacyPurchaseControllerApi.makeNull().subscribe({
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

  protected navigateToDirectPurchaseListToFinalize(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: searchController.navigateToDirectPurchaseListToFinalize
    // business logic not yet extracted for navigateToDirectPurchaseListToFinalize — see eir::uir's module docs
    console.warn("navigateToDirectPurchaseListToFinalize: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /pharmacy-direct-purchase-list-to-finalize; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/pharmacy/procurement_index.xhtml)
    this.submitting.set(false);
  }

  protected navigateToDirectPurchaseListToApprove(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: searchController.navigateToDirectPurchaseListToApprove
    // business logic not yet extracted for navigateToDirectPurchaseListToApprove — see eir::uir's module docs
    console.warn("navigateToDirectPurchaseListToApprove: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /pharmacy-direct-purchase-list-to-approve; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/pharmacy/procurement_index.xhtml)
    this.submitting.set(false);
  }

  protected navigateToListPurchaseOrdersToReceiveDto(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToListPurchaseOrdersToReceiveDto().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/pharmacy-purchase-order-list-for-recieve-dto');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToListPurchaseOrdersToReceiveDto', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToGrnListToFinalize(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToGrnListToFinalize().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/pharmacy-grn-list-to-finalize');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToGrnListToFinalize', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToGrnListToApprove(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToGrnListToApprove().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/pharmacy-grn-list-to-approve');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToGrnListToApprove', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToStartNewDonationBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: pharmacyDonationController.navigateToStartNewDonationBill
    // business logic not yet extracted for navigateToStartNewDonationBill — see eir::uir's module docs
    console.warn("navigateToStartNewDonationBill: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /donation; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/pharmacy/procurement_index.xhtml)
    this.submitting.set(false);
  }

  protected saveConfig(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: pharmacyReturnApprovalConfigController.saveConfig
    // business logic not yet extracted for saveConfig — see eir::uir's module docs
    console.warn("saveConfig: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected show_procurementReturnConfigDialog(): void {
    (document.getElementById('dlg_procurementReturnConfigDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_procurementReturnConfigDialog(): void {
    (document.getElementById('dlg_procurementReturnConfigDialog') as HTMLDialogElement | null)?.close();
  }
}
