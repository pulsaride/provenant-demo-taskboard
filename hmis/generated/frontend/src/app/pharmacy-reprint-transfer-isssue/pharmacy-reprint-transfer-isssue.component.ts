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
import { PharmacyBillSearchApi } from '../api/pharmacy-bill-search.api';
import { ReportsTransferApi } from '../api/reports-transfer.api';
import { TransferIssueCancellationControllerApi } from '../api/transfer-issue-cancellation-controller.api';

@Component({
  selector: 'app-pharmacy-reprint-transfer-isssue',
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
      <button type="button" (click)="makeNull()" [disabled]="submitting()">Back to Issued List</button>
      <button type="button" (click)="navigateBackToTransferIssueByBill()" [disabled]="submitting()">Back to Transfer Issue by Bill Report</button>
      <button type="button" (click)="navigateToCancellationPreviewById()" [disabled]="submitting()">To Cancel</button>
      <!-- TODO(widget): f:setPropertyActionListener bound to id not emitted: widget_not_proven -->
      <dialog id="dlg_reprintTransferIssueConfigDialog">
        <header>Reprint Transfer Issue Paper Format Configuration</header>
        <div class="row">
          <div class="col-12">
            <div class="card config-section">
              <div class="card-header">
                <h6><i class="fas fa-file-alt"></i> Transfer Issue Reprint Paper Format Settings</h6>
              </div>
              <div class="card-body">
                <!-- TODO(ui_text): panel_group_attribute:id -->
                <div class="mb-3">
                  <label for="transferIssueA4Paper" class="ms-2">A4 Paper Format</label>
                  <input id="transferIssueA4Paper" type="checkbox" formControlName="transferIssueA4Paper" />
                  <small class="form-text text-muted d-block">Standard A4 size paper format (transferIssue component)</small>
                </div>
                <div class="mb-3">
                  <label for="transferIssueA4PaperDetailed" class="ms-2">A4 Paper Format (Detailed)</label>
                  <input id="transferIssueA4PaperDetailed" type="checkbox" formControlName="transferIssueA4PaperDetailed" />
                  <small class="form-text text-muted d-block">A4 format with detailed item information (transferIssue_detailed component)</small>
                </div>
                <div class="mb-3">
                  <label for="transferIssueCustom1" class="ms-2">Letter Paper Format Custom 1</label>
                  <input id="transferIssueCustom1" type="checkbox" formControlName="transferIssueCustom1" />
                  <small class="form-text text-muted d-block">Custom Letter size paper format (transferIssue_custom_1_letter component)</small>
                </div>
                <div class="mb-3">
                  <label for="transferIssuePosPaper" class="ms-2">POS Paper Format</label>
                  <input id="transferIssuePosPaper" type="checkbox" formControlName="transferIssuePosPaper" />
                  <small class="form-text text-muted d-block">Point of Sale receipt format (Pharmacy_department_Issue_pos_bill component)</small>
                </div>
                <div class="mb-3">
                  <label for="transferIssuePosHeaderPaper" class="ms-2">POS Paper with Header</label>
                  <input id="transferIssuePosHeaderPaper" type="checkbox" formControlName="transferIssuePosHeaderPaper" />
                  <small class="form-text text-muted d-block">POS format with institutional header (saleBill_Header_Transfer component)</small>
                </div>
                <div class="mb-3">
                  <label for="transferIssueTemplate" class="ms-2">Template Format</label>
                  <input id="transferIssueTemplate" type="checkbox" formControlName="transferIssueTemplate" />
                  <small class="form-text text-muted d-block">Custom template receipt format (pharmacy_transfer_issue_receipt component)</small>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="row mt-4">
          <div class="col-12">
            <div class="card">
              <div class="card-body">
                <div class="ui-messages ui-widget" aria-live="polite" id="reprintTransferIssueConfigMessages">
                  @for (message of facesMessages.list(); track $index) {
                    <div [class]="'ui-messages-' + message.severity.toLowerCase() + ' ui-corner-all'">
                      <ul><li><span [class]="'ui-messages-' + message.severity.toLowerCase() + '-summary'">{{ message.summary }}</span>@if (message.detail) {<span [class]="'ui-messages-' + message.severity.toLowerCase() + '-detail'">{{ message.detail }}</span>}</li></ul>
                    </div>
                  }
                </div>
                <div class="d-flex justify-content-between align-items-center">
                  <div class="d-flex gap-2">
                    <button type="button" (click)="saveTransferIssueConfig()" [disabled]="submitting()">Apply &amp; Close</button>
                    <!-- TODO(ui_text): command_text_not_carried -->
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <button type="button" (click)="hide_reprintTransferIssueConfigDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:closeOnEscape -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:height -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:maximizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <button type="button" routerLink="/pharmacy-transfer-request-list">pharmacy-transfer-request-list</button>
      <!-- TODO(p:commandButton class=ui-button-secondary m-1 event=action onclick=PF(&#39;reprintTransferIssueConfigDialog&#39;).show();) bound to offset:3540: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=open listener=#&#123;pharmacyConfigController.loadCurrentConfig&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;reprintTransferIssueCheckboxes&#39;,view).clientId&#125;) bound to offset:6609: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;reprintTransferIssueConfigDialog&#39;).hide(); return false;) bound to offset:13547: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;reprintTransferIssueConfigDialog&#39;).hide(); return false;) bound to offset:13547: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class PharmacyReprintTransferIsssueComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    transferIssueA4Paper: [false],
    transferIssueA4PaperDetailed: [false],
    transferIssueCustom1: [false],
    transferIssuePosPaper: [false],
    transferIssuePosHeaderPaper: [false],
    transferIssueTemplate: [false],
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    private readonly pharmacyBillSearchApi: PharmacyBillSearchApi,
    private readonly reportsTransferApi: ReportsTransferApi,
    private readonly transferIssueCancellationControllerApi: TransferIssueCancellationControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/pharmacy/pharmacy_reprint_transfer_isssue.xhtml@3089)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-pharmacy-reprint-transfer-isssue-xhtml');
  }

  protected makeNull(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyBillSearchApi.makeNull().subscribe({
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

  protected navigateBackToTransferIssueByBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportsTransferApi.navigateBackToTransferIssueByBill().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/pharmacy-report-transfer-issue-bill');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateBackToTransferIssueByBill', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCancellationPreviewById(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/pharmacy/pharmacy_reprint_transfer_isssue.xhtml)
    this.transferIssueCancellationControllerApi.navigateToCancellationPreviewById().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToCancellationPreviewById', error);
        this.submitting.set(false);
      },
    });
  }

  protected saveTransferIssueConfig(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: pharmacyConfigController.saveTransferIssueConfig
    // business logic not yet extracted for saveTransferIssueConfig — see eir::uir's module docs
    console.warn("saveTransferIssueConfig: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected show_reprintTransferIssueConfigDialog(): void {
    (document.getElementById('dlg_reprintTransferIssueConfigDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_reprintTransferIssueConfigDialog(): void {
    (document.getElementById('dlg_reprintTransferIssueConfigDialog') as HTMLDialogElement | null)?.close();
  }
}
