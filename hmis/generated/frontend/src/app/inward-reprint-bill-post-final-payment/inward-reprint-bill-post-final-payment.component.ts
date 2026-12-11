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
import { PostFinalBillInwardPaymentControllerApi } from '../api/post-final-bill-inward-payment-controller.api';

@Component({
  selector: 'app-inward-reprint-bill-post-final-payment',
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
      <button type="button" (click)="cancelPostFinalPayment()" [disabled]="submitting()">To Cancel </button>
      <!-- TODO(widget): call bound to postFinalBillInwardPaymentController.navigateToRefundFromPostFinalPaymentBill not emitted: endpoint_not_available -->
      <button type="button" (click)="createTables()" [disabled]="submitting()">Back To Interim </button>
      <button type="button" (click)="navigateToInpatientProfile()" [disabled]="submitting()">Inpatient Dashboard <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener --><!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener --></button>
      <!-- TODO(widget): f:setPropertyActionListener bound to patientEncounter not emitted: widget_not_proven -->
      <!-- TODO(widget): f:setPropertyActionListener bound to patientEncounter not emitted: widget_not_proven -->
      <!-- TODO(widget): output bound to postFinalBillInwardPaymentController.current.comments not emitted: endpoint_not_available -->
      <dialog id="dlg_postFinalPaymentConfigDialog">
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
              <label for="inwardPaymentA4Paper" class="ms-2">A4 Paper</label>
              <input id="inwardPaymentA4Paper" type="checkbox" formControlName="inwardPaymentA4Paper" />
            </div>
          </div>
        </div>
        <div class="d-flex gap-2 mt-3">
          <button type="button" (click)="saveInwardPaymentConfig()" [disabled]="submitting()">Apply &amp; Close</button>
          <!-- TODO(ui_text): command_text_not_carried -->
        </div>
        <button type="button" (click)="hide_postFinalPaymentConfigDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:closeOnEscape -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <button type="button" routerLink="/inward-bill-intrim">inward-bill-intrim</button>
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;postFinalPaymentConfigDialog&#39;).show();) bound to offset:7422: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=open listener=#&#123;pharmacyConfigController.loadCurrentConfig&#125; update=postFinalPaymentConfigForm) bound to offset:9837: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;postFinalPaymentConfigDialog&#39;).hide(); return false;) bound to offset:12288: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;postFinalPaymentConfigDialog&#39;).hide(); return false;) bound to offset:12288: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class InwardReprintBillPostFinalPaymentComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    inwardPaymentPosPaper: [false],
    inwardPaymentFiveFivePaper: [false],
    inwardPaymentA4Paper: [false],
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly bhtSummeryControllerApi: BhtSummeryControllerApi,
    private readonly postFinalBillInwardPaymentControllerApi: PostFinalBillInwardPaymentControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/inward/inward_reprint_bill_post_final_payment.xhtml@2738)
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method navigateToRefundFromPostFinalPaymentBill(path): argument binding unproven, no call emitted (source: src/main/webapp/inward/inward_reprint_bill_post_final_payment.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-inward-reprint-bill-post-final-payment-xhtml');
  }

  protected cancelPostFinalPayment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.postFinalBillInwardPaymentControllerApi.cancelPostFinalPayment().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('cancelPostFinalPayment', error);
        this.submitting.set(false);
      },
    });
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
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_reprint_bill_post_final_payment.xhtml)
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

  protected show_postFinalPaymentConfigDialog(): void {
    (document.getElementById('dlg_postFinalPaymentConfigDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_postFinalPaymentConfigDialog(): void {
    (document.getElementById('dlg_postFinalPaymentConfigDialog') as HTMLDialogElement | null)?.close();
  }
}
