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
import { TransferIssueControllerApi } from '../api/transfer-issue-controller.api';

@Component({
  selector: 'app-pharmacy-reprint-grn-with-costing',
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
      <button type="button" (click)="navigateToPharmacyIssueFromGrn()" [disabled]="submitting()">Transfer All Stocks <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener --></button>
      <!-- TODO(widget): f:setPropertyActionListener bound to bill not emitted: widget_not_proven -->
      <dialog id="dlg_grnReprintConfigDialog">
        <header>GRN Reprint Configuration</header>
        <div class="row">
          <div class="col-md-12">
            <div class="card config-section">
              <div class="card-header">
                <h6><i class="fas fa-file-alt"></i> GRN Reprint Receipt Paper Settings</h6>
              </div>
              <div class="card-body">
                <div class="mb-3">
                  <label for="grnReceiptA4One" class="ms-2">A4 Paper Format One</label>
                  <input id="grnReceiptA4One" type="checkbox" formControlName="grnReceiptA4One" />
                  <small class="form-text text-muted d-block">Standard A4 GRN receipt format One</small>
                </div>
                <div class="mb-3">
                  <label for="grnReceiptA4Two" class="ms-2">A4 Paper Format Two</label>
                  <input id="grnReceiptA4Two" type="checkbox" formControlName="grnReceiptA4Two" />
                  <small class="form-text text-muted d-block">Standard A4 GRN receipt format Two</small>
                </div>
                <div class="mb-3">
                  <label for="grnReceiptCustom1" class="ms-2">Custom Format 1</label>
                  <input id="grnReceiptCustom1" type="checkbox" formControlName="grnReceiptCustom1" />
                  <small class="form-text text-muted d-block">Custom GRN receipt format 1</small>
                </div>
                <div class="mb-3">
                  <label for="grnReceiptCustom2" class="ms-2">Custom Format 2</label>
                  <input id="grnReceiptCustom2" type="checkbox" formControlName="grnReceiptCustom2" />
                  <small class="form-text text-muted d-block">Custom GRN receipt format 2</small>
                </div>
                <div class="mb-3">
                  <label for="grnReceiptCustom3" class="ms-2">Custom Format 3</label>
                  <input id="grnReceiptCustom3" type="checkbox" formControlName="grnReceiptCustom3" />
                  <small class="form-text text-muted d-block">Custom GRN receipt format 3</small>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="row mt-4">
          <div class="col-12">
            <div class="card">
              <div class="card-body">
                <div class="ui-messages ui-widget" aria-live="polite" id="grnConfigMessages">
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
        <button type="button" (click)="hide_grnReprintConfigDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:closeOnEscape -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:height -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:maximizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <button type="button" routerLink="/pharmacy-cancel-grn">pharmacy-cancel-grn</button>
      <button type="button" routerLink="/pharmacy-purhcase-order-list-to-approve-dto">pharmacy-purhcase-order-list-to-approve-dto</button>
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;grnReprintConfigDialog&#39;).show();) bound to offset:3664: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=open listener=#&#123;pharmacyConfigController.loadCurrentConfig&#125; update=grnConfigForm) bound to offset:10516: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;grnReprintConfigDialog&#39;).hide(); return false;) bound to offset:15859: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;grnReprintConfigDialog&#39;).hide(); return false;) bound to offset:15859: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class PharmacyReprintGrnWithCostingComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    grnReceiptA4One: [false],
    grnReceiptA4Two: [false],
    grnReceiptCustom1: [false],
    grnReceiptCustom2: [false],
    grnReceiptCustom3: [false],
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    private readonly transferIssueControllerApi: TransferIssueControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-pharmacy-reprint-grn-with-costing-xhtml');
  }

  protected navigateToPharmacyIssueFromGrn(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/pharmacy/pharmacy_reprint_grn_with_costing.xhtml)
    this.transferIssueControllerApi.navigateToPharmacyIssueFromGrn().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToPharmacyIssueFromGrn', error);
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
    // TODO(call): form_body_not_proven:iteration_variable_written: pharmacyConfigController.saveConfig
    // business logic not yet extracted for saveConfig — see eir::uir's module docs
    console.warn("saveConfig: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected show_grnReprintConfigDialog(): void {
    (document.getElementById('dlg_grnReprintConfigDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_grnReprintConfigDialog(): void {
    (document.getElementById('dlg_grnReprintConfigDialog') as HTMLDialogElement | null)?.close();
  }
}
