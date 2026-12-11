import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { BhtSummeryControllerApi } from '../api/bht-summery-controller.api';
import { InwardRawTextReceiptControllerApi } from '../api/inward-raw-text-receipt-controller.api';
import { InwardSearchApi } from '../api/inward-search.api';

@Component({
  selector: 'app-inward-reprint-bill-payment',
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
      <button type="button" class="ui-button-info ui-button-outlined" (click)="createTables()" [disabled]="submitting()">Back To Interim </button>
      <button type="button" class="ui-button-info ui-button-outlined" (click)="navigateToInpatientProfile()" [disabled]="submitting()">Inpatient Dashboard <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener --><!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener --></button>
      <!-- TODO(widget): f:setPropertyActionListener bound to patientEncounter not emitted: widget_not_proven -->
      <!-- TODO(widget): f:setPropertyActionListener bound to patientEncounter not emitted: widget_not_proven -->
      <button type="button" class="ui-button-secondary" (click)="navigateToPaymentBillCancellation()" [disabled]="submitting()">To Cancel </button>
      <!-- TODO(widget): call bound to inwardRefundController.navigateToRefundFromPaymentBill not emitted: endpoint_not_available -->
      <button type="button" (click)="markAsChecked()" [disabled]="submitting()">Mark As Checked</button>
      <button type="button" (click)="markAsUnChecked()" [disabled]="submitting()">Mark As Un Check</button>
      <button type="button" (click)="streamReprintOriginalReceiptAsRawText()" [disabled]="submitting()">Print Original (Raw Text)</button>
      <button type="button" (click)="streamReprintReceiptAsRawText()" [disabled]="submitting()">Print Duplicate (Raw Text)</button>
      <!-- TODO(widget): p:dataTable bound to inwardSearch.billItems not emitted: endpoint_not_available -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="comments" type="text" formControlName="comments" class="w-100" />
      <button type="button" (click)="updateBillComments()" [disabled]="submitting()">Save Comment </button>
      <button type="button" (click)="streamReprintOriginalReceiptAsRawText()" [disabled]="submitting()">Print Original (Raw Text)</button>
      <!-- TODO(widget): ui:param bound to bill not emitted: widget_not_proven -->
      <!-- TODO(widget): ui:param bound to billTypeAtomic not emitted: widget_not_proven -->
      <!-- TODO(widget): ui:param bound to department not emitted: widget_not_proven -->
      <button type="button" (click)="streamReprintReceiptAsRawText()" [disabled]="submitting()">Print Duplicate (Raw Text)</button>
      <!-- TODO(widget): ui:param bound to bill not emitted: widget_not_proven -->
      <!-- TODO(widget): ui:param bound to billTypeAtomic not emitted: widget_not_proven -->
      <!-- TODO(widget): ui:param bound to department not emitted: widget_not_proven -->
      <dialog id="dlg_inwardPaymentConfigDialog">
        <header>Inward Payment Bill Printer Configuration</header>
        <div class="card config-section">
          <div class="card-header"><i class="fas fa-file-alt me-2"></i> Paper Format Settings </div>
          <div class="card-body">
            <div class="mb-3">
              <label for="inwardPaymentPosPaper" class="ms-2">POS Paper</label>
              <input id="inwardPaymentPosPaper" type="checkbox" formControlName="inwardPaymentPosPaper" />
            </div>
            <div class="mb-3">
              <label for="inwardPaymentFiveFivePaper" class="ms-2">5×5 Paper</label>
              <input id="inwardPaymentFiveFivePaper" type="checkbox" formControlName="inwardPaymentFiveFivePaper" />
            </div>
            <div class="mb-3">
              <label for="inwardPaymentFiveFiveCustom3Paper" class="ms-2">5×5 Custom 3 Paper</label>
              <input id="inwardPaymentFiveFiveCustom3Paper" type="checkbox" formControlName="inwardPaymentFiveFiveCustom3Paper" />
            </div>
            <div class="mb-3">
              <label for="inwardPaymentA4Paper" class="ms-2">A4 Paper</label>
              <input id="inwardPaymentA4Paper" type="checkbox" formControlName="inwardPaymentA4Paper" />
            </div>
            <div class="mb-3">
              <label for="inwardPaymentDotMatrixPaper" class="ms-2">Dot-Matrix Paper (LQ-310)</label>
              <input id="inwardPaymentDotMatrixPaper" type="checkbox" formControlName="inwardPaymentDotMatrixPaper" />
            </div>
          </div>
        </div>
        <!-- TODO(ui_text): include_not_carried -->
        <div class="d-flex gap-2 mt-3">
          <button type="button" (click)="saveSettings()" [disabled]="submitting()">Apply &amp; Close</button>
          <button type="button" (click)="saveInwardPaymentConfig()" [disabled]="submitting()">Apply &amp; Close</button>
          <!-- TODO(ui_text): command_text_not_carried -->
        </div>
        <button type="button" (click)="hide_inwardPaymentConfigDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:closeOnEscape -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <button type="button" routerLink="/inward-bill-intrim">inward-bill-intrim</button>
      <button type="button" routerLink="/pay-index">pay-index</button>
      <!-- TODO(p:commandButton class=ui-button-success event=action update=billComment gpBillPreview) bound to inwardSearch.updateBillComments: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;inwardPaymentConfigDialog&#39;).show();) bound to offset:12828: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=open listener=#&#123;pharmacyConfigController.loadCurrentConfig&#125; update=inwardPaymentConfigForm) bound to offset:31317: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;inwardPaymentConfigDialog&#39;).hide(); return false;) bound to offset:34714: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;inwardPaymentConfigDialog&#39;).hide(); return false;) bound to offset:34714: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class InwardReprintBillPaymentComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    comments: [''],
    inwardPaymentPosPaper: [false],
    inwardPaymentFiveFivePaper: [false],
    inwardPaymentFiveFiveCustom3Paper: [false],
    inwardPaymentA4Paper: [false],
    inwardPaymentDotMatrixPaper: [false],
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly bhtSummeryControllerApi: BhtSummeryControllerApi,
    private readonly inwardRawTextReceiptControllerApi: InwardRawTextReceiptControllerApi,
    private readonly inwardSearchApi: InwardSearchApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/inward/inward_reprint_bill_payment.xhtml@6404)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/inward/inward_reprint_bill_payment.xhtml@6904)
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method navigateToRefundFromPaymentBill(path): argument binding unproven, no call emitted (source: src/main/webapp/inward/inward_reprint_bill_payment.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-inward-reprint-bill-payment-xhtml');
  }

  protected createTables(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bhtSummeryController.createTables
    // business logic not yet extracted for createTables — see eir::uir's module docs
    console.warn("createTables: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToInpatientProfile(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_reprint_bill_payment.xhtml)
    this.bhtSummeryControllerApi.navigateToInpatientProfile().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToInpatientProfile', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPaymentBillCancellation(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: inwardSearch.navigateToPaymentBillCancellation
    // business logic not yet extracted for navigateToPaymentBillCancellation — see eir::uir's module docs
    console.warn("navigateToPaymentBillCancellation: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_reprint_bill_payment.xhtml)
    this.submitting.set(false);
  }

  protected markAsChecked(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.inwardSearchApi.markAsChecked().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('markAsChecked', error);
        this.submitting.set(false);
      },
    });
  }

  protected markAsUnChecked(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.inwardSearchApi.markAsUnChecked().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('markAsUnChecked', error);
        this.submitting.set(false);
      },
    });
  }

  protected streamReprintOriginalReceiptAsRawText(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: inwardSearch.streamReprintOriginalReceiptAsRawText
    // business logic not yet extracted for streamReprintOriginalReceiptAsRawText — see eir::uir's module docs
    console.warn("streamReprintOriginalReceiptAsRawText: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected streamReprintReceiptAsRawText(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: inwardSearch.streamReprintReceiptAsRawText
    // business logic not yet extracted for streamReprintReceiptAsRawText — see eir::uir's module docs
    console.warn("streamReprintReceiptAsRawText: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected updateBillComments(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: inwardSearch.updateBillComments
    // business logic not yet extracted for updateBillComments — see eir::uir's module docs
    console.warn("updateBillComments: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected saveSettings(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.inwardRawTextReceiptControllerApi.saveSettings().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('saveSettings', error);
        this.submitting.set(false);
      },
    });
  }

  protected saveInwardPaymentConfig(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: pharmacyConfigController.saveInwardPaymentConfig
    // business logic not yet extracted for saveInwardPaymentConfig — see eir::uir's module docs
    console.warn("saveInwardPaymentConfig: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected show_inwardPaymentConfigDialog(): void {
    (document.getElementById('dlg_inwardPaymentConfigDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_inwardPaymentConfigDialog(): void {
    (document.getElementById('dlg_inwardPaymentConfigDialog') as HTMLDialogElement | null)?.close();
  }
}
