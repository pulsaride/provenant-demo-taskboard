import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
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

@Component({
  selector: 'app-pharmacy-reprint-order-request',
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
      <button type="button" (click)="navigateToPurchaseOrderApprove()" [disabled]="submitting()">Back To PO List to Approve </button>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.email }}</span>
      <span>{{ displayValues.mobile }}</span>
      <span>{{ displayValues.address }}</span>
      <span>{{ displayValues.web }}</span>
      <span>{{ displayValues.deptId }}</span>
      <span>{{ displayValues.paymentMethod }}</span>
      <span>{{ displayValues.total }}</span>
      <span>{{ displayValues.discount }}</span>
      <span>{{ displayValues.netTotal }}</span>
      <!-- TODO(widget): p:dataTable bound to pharmacyBillSearch.billItems not emitted: endpoint_not_available -->
      <dialog id="dlg_purchaseOrderReprintConfigDialog">
        <header>Purchase Order Approving Reprint Configuration</header>
        <div class="row">
          <div class="col-md-12">
            <div class="card config-section">
              <div class="card-header">
                <h6><i class="fas fa-file-alt"></i> Purchase Order Reprint Paper Settings</h6>
              </div>
              <div class="card-body">
                <div class="mb-3">
                  <label for="custom1Paper" class="ms-2">A4 Paper Custom Format 1</label>
                  <input id="custom1Paper" type="checkbox" formControlName="custom1Paper" />
                  <small class="form-text text-muted d-block">A4 purchase order format - Custom 1</small>
                </div>
                <div class="mb-3">
                  <label for="custom2Paper" class="ms-2">A4 Paper Custom Format 2</label>
                  <input id="custom2Paper" type="checkbox" formControlName="custom2Paper" />
                  <small class="form-text text-muted d-block">A4 purchase order format - Custom 2</small>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="row mt-4">
          <div class="col-12">
            <div class="card">
              <div class="card-body">
                <div class="ui-messages ui-widget" aria-live="polite" id="purchaseOrderConfigMessages">
                  @for (message of facesMessages.list(); track $index) {
                    <div [class]="'ui-messages-' + message.severity.toLowerCase() + ' ui-corner-all'">
                      <ul><li><span [class]="'ui-messages-' + message.severity.toLowerCase() + '-summary'">{{ message.summary }}</span>@if (message.detail) {<span [class]="'ui-messages-' + message.severity.toLowerCase() + '-detail'">{{ message.detail }}</span>}</li></ul>
                    </div>
                  }
                </div>
                <div class="d-flex justify-content-between align-items-center">
                  <div class="d-flex gap-2">
                    <button type="button" (click)="saveConfig()" [disabled]="submitting()">Apply &amp; Close</button>
                    <!-- TODO(ui_text): command_text_not_carried -->
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <button type="button" (click)="hide_purchaseOrderReprintConfigDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:closeOnEscape -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:height -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:maximizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <button type="button" routerLink="/pharmacy-cancel-po-request">pharmacy-cancel-po-request</button>
      <button type="button" routerLink="/pharmacy-search-by-bill-type-atomic">pharmacy-search-by-bill-type-atomic</button>
      <!-- TODO(p:commandButton class=ui-button-secondary m-1 event=action onclick=PF(&#39;purchaseOrderReprintConfigDialog&#39;).show();) bound to offset:2569: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=open listener=#&#123;purchaseOrderConfigController.loadCurrentConfig&#125; update=purchaseOrderConfigForm) bound to offset:10292: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;purchaseOrderReprintConfigDialog&#39;).hide(); return false;) bound to offset:13767: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;purchaseOrderReprintConfigDialog&#39;).hide(); return false;) bound to offset:13767: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class PharmacyReprintOrderRequestComponent {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string; email: string; mobile: string; address: string; web: string; deptId: string; paymentMethod: unknown; total: number; discount: number; netTotal: number } = { name: '', email: '', mobile: '', address: '', web: '', deptId: '', paymentMethod: null, total: 0, discount: 0, netTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    custom1Paper: [false],
    custom2Paper: [false],
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-pharmacy-reprint-order-request-xhtml');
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
    // TODO(nav): every outcome of this action leads to /pharmacy-purhcase-order-list-to-approve-dto; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/pharmacy/pharmacy_reprint_order_request.xhtml)
    this.submitting.set(false);
  }

  protected saveConfig(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: purchaseOrderConfigController.saveConfig
    // business logic not yet extracted for saveConfig — see eir::uir's module docs
    console.warn("saveConfig: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected show_purchaseOrderReprintConfigDialog(): void {
    (document.getElementById('dlg_purchaseOrderReprintConfigDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_purchaseOrderReprintConfigDialog(): void {
    (document.getElementById('dlg_purchaseOrderReprintConfigDialog') as HTMLDialogElement | null)?.close();
  }
}
