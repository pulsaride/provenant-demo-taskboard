import { ChangeDetectionStrategy, Component, OnInit, OnDestroy } from '@angular/core';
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
import { ConversationContext } from '../api/conversation';
import { PurchaseOrderNativeSqlControllerApi } from '../api/purchase-order-native-sql-controller.api';
import { SessionControllerApi } from '../api/session-controller.api';

@Component({
  selector: 'app-pharmacy-reprint-po-native',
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
      <!-- TODO(widget): call bound to purchaseOrderSmsController.prepareSmsDialog not emitted: endpoint_not_available -->
      <button type="button" (click)="navigateToCancelPo()" [disabled]="submitting()">Cancel</button>
      <!-- TODO(widget): call bound to billSearch.navigateToViewBillByAtomicBillTypeByBillIdEntityBased not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.institutionName not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.institutionFax not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.departmentEmail not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.supplierName not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.supplierCode not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.poNumber not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.paymentMethod not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.requestComments not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.creditDuration not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.orderDepartmentName not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.poDate not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.poTime not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.approveComments not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to purchaseOrderNativeSqlController.printDto.items not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.netTotal not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.preparedByName not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.preparedAt not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.approvedByName not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.approvedAt not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to sessionController.loggedUser.name not emitted: endpoint_not_available -->
      <span>{{ displayValues.currentDate }}</span>
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.institutionName not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.institutionFax not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.departmentEmail not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.supplierName not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.supplierCode not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.poNumber not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.paymentMethod not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.requestComments not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.creditDuration not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.orderDepartmentName not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.poDate not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.poTime not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.approveComments not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to purchaseOrderNativeSqlController.printDto.items not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.netTotal not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.preparedByName not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.preparedAt not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.approvedByName not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.approvedAt not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to sessionController.loggedUser.name not emitted: endpoint_not_available -->
      <span>{{ displayValues.currentDate }}</span>
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.orderSiteName not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.orderDepartmentName not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.orderDepartmentAddress not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.orderDepartmentTelephone1 not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.orderDepartmentTelephone2 not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.orderInstitutionEmail not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.supplierName not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.supplierCode not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.poNumber not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.orderDepartmentName not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.poDate not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.paymentMethod not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.creditDuration not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to purchaseOrderNativeSqlController.printDto.items not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.netTotal not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.requestComments not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.approveComments not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.preparedByName not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.preparedAt not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.approvedByName not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.approvedAt not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to sessionController.loggedUser.name not emitted: endpoint_not_available -->
      <span>{{ displayValues.currentDate }}</span>
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.orderInstitutionName not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.orderDepartmentAddress not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.orderDepartmentTelephone1 not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.orderDepartmentTelephone2 not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.orderInstitutionEmail not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.orderDepartmentName not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.supplierName not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.supplierCode not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.poNumber not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.orderDepartmentName not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.poDate not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.paymentMethod not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to purchaseOrderNativeSqlController.printDto.items not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.requestComments not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.approveComments not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.preparedByName not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.preparedAt not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.approvedByName not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.approvedAt not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to sessionController.loggedUser.name not emitted: endpoint_not_available -->
      <span>{{ displayValues.currentDate }}</span>
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.institutionName not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.institutionFax not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.departmentEmail not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.supplierName not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.supplierCode not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.poNumber not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.paymentMethod not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.requestComments not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.creditDuration not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.orderDepartmentName not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.poDate not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.poTime not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.approveComments not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to purchaseOrderNativeSqlController.printDto.items not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.netTotal not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.preparedByName not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.preparedAt not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.approvedByName not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to purchaseOrderNativeSqlController.printDto.approvedAt not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to sessionController.loggedUser.name not emitted: endpoint_not_available -->
      <span>{{ displayValues.currentDate }}</span>
      <dialog id="dlg_poNativeConfigDialog">
        <header>Purchase Order Print Configuration</header>
        <div class="row">
          <div class="col-md-12">
            <div class="card config-section">
              <div class="card-header">
                <h6><i class="fas fa-file-alt"></i> Purchase Order Print Paper Settings</h6>
              </div>
              <div class="card-body">
                <div class="mb-3">
                  <label for="a4custom1paper" class="ms-2">A4 Paper Custom Format 1</label>
                  <input id="a4custom1paper" type="checkbox" formControlName="a4custom1paper" />
                  <small class="form-text text-muted d-block">A4 purchase order format - Custom 1</small>
                </div>
                <div class="mb-3">
                  <label for="a4custom2paper" class="ms-2">A4 Paper Custom Format 2</label>
                  <input id="a4custom2paper" type="checkbox" formControlName="a4custom2paper" />
                  <small class="form-text text-muted d-block">A4 purchase order format - Custom 2</small>
                </div>
                <div class="mb-3">
                  <label for="letterPaper" class="ms-2">Letter Paper Format</label>
                  <input id="letterPaper" type="checkbox" formControlName="letterPaper" />
                  <small class="form-text text-muted d-block">Purchase order format - Letter Paper</small>
                </div>
                <div class="mb-3">
                  <label for="custom4paper" class="ms-2">Custom 4 Paper Format</label>
                  <input id="custom4paper" type="checkbox" formControlName="custom4paper" />
                  <small class="form-text text-muted d-block">Purchase order format - Custom 4 Paper</small>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="row mt-4">
          <div class="col-12">
            <div class="card">
              <div class="card-body">
                <div class="ui-messages ui-widget" aria-live="polite" id="poNativeConfigMessages">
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
        <button type="button" (click)="hide_poNativeConfigDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:closeOnEscape -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:height -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:maximizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <button type="button" routerLink="/pharmacy-purchase-order-list-for-recieve-dto" [queryParams]="conversation.carried()">pharmacy-purchase-order-list-for-recieve-dto</button>
      <button type="button" routerLink="/pharmacy-purhcase-order-list-to-approve-dto" [queryParams]="conversation.carried()">pharmacy-purhcase-order-list-to-approve-dto</button>
      <!-- TODO(p:commandButton class=ui-button-secondary m-1 event=action onclick=PF(&#39;poNativeConfigDialog&#39;).show();) bound to offset:1768: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;poSmsDialog&#39;).show(); update=:poSmsDialogForm) bound to purchaseOrderSmsController.prepareSmsDialog: ajax_update_target_unresolved::poSmsDialogForm -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;poSmsDialog&#39;).show(); update=:poSmsDialogForm) bound to purchaseOrderSmsController.prepareSmsDialog: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:ajax event=open listener=#&#123;purchaseOrderConfigController.loadCurrentConfig&#125; update=poNativeConfigForm) bound to offset:89335: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;poNativeConfigDialog&#39;).hide(); return false;) bound to offset:93486: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;poNativeConfigDialog&#39;).hide(); return false;) bound to offset:93486: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class PharmacyReprintPoNativeComponent implements OnInit, OnDestroy {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { currentDate: string } = { currentDate: '' };
  protected readonly form = this.fb.nonNullable.group({
    a4custom1paper: [false],
    a4custom2paper: [false],
    letterPaper: [false],
    custom4paper: [false],
  });


  protected sessionController: { currentDate: string | null } = { currentDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly purchaseOrderNativeSqlControllerApi: PurchaseOrderNativeSqlControllerApi,
    private readonly sessionControllerApi: SessionControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_non_literal_return; action method navigateToViewBillByAtomicBillTypeByBillIdEntityBased(path): argument binding unproven, no call emitted (source: src/main/webapp/pharmacy/pharmacy_reprint_po_native.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-pharmacy-reprint-po-native-xhtml');
    this.sessionControllerApi.getCurrentDate().subscribe({
      next: (value) => { this.sessionController.currentDate = value;  },
      error: (error: unknown) => { console.error('sessionController.currentDate', error); },
    });
  }

  ngOnDestroy(): void {
    this.conversation.endView();
  }

  protected navigateToCancelPo(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/pharmacy/pharmacy_reprint_po_native.xhtml)
    // TODO(nav): outcome "/pharmacy/pharmacy_cancel_po?faces-redirect=true" -> /pharmacy-cancel-po; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/pharmacy/pharmacy_reprint_po_native.xhtml)
    this.purchaseOrderNativeSqlControllerApi.navigateToCancelPo().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToCancelPo', error);
        this.submitting.set(false);
      },
    });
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

  protected show_poNativeConfigDialog(): void {
    (document.getElementById('dlg_poNativeConfigDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_poNativeConfigDialog(): void {
    (document.getElementById('dlg_poNativeConfigDialog') as HTMLDialogElement | null)?.close();
  }
}
