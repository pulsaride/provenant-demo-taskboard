import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { TransferReceiveCancellationControllerApi } from '../api/transfer-receive-cancellation-controller.api';

@Component({
  selector: 'app-pharmacy-reprint-transfer-receive',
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
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:content -->
      <button type="button" (click)="navigateToCancellationPreviewById()" [disabled]="submitting()">To Cancel</button>
      <!-- TODO(widget): f:setPropertyActionListener bound to id not emitted: widget_not_proven -->
      <dialog id="dlg_transferReceiveConfigDialog">
        <header>Transfer Receive Receipt Printer Configuration</header>
        <div class="row">
          <div class="col-12">
            <div class="card config-section">
              <div class="card-header">
                <h6><i class="fas fa-file-alt"></i> Transfer Receive Receipt Paper Settings</h6>
              </div>
              <div class="card-body">
                <div class="mb-3">
                  <label for="transferReceiveA4" class="ms-2">A4 Receipt Format</label>
                  <input id="transferReceiveA4" type="checkbox" formControlName="transferReceiveA4" />
                  <small class="form-text text-muted d-block">Standard A4 size paper format for transfer receive receipts</small>
                </div>
                <div class="mb-3">
                  <label for="transferReceiveTemplate" class="ms-2">Template Bill Format</label>
                  <input id="transferReceiveTemplate" type="checkbox" formControlName="transferReceiveTemplate" />
                  <small class="form-text text-muted d-block">Template-based receipt format for transfer receive bills</small>
                </div>
                <div class="mb-3">
                  <label for="transferReceiveCustom1" class="ms-2">Letter Paper Format Custom 1</label>
                  <input id="transferReceiveCustom1" type="checkbox" formControlName="transferReceiveCustom1" />
                  <small class="form-text text-muted d-block">Custom letter size receipt format for transfer receive bills</small>
                </div>
                <div class="mb-3">
                  <label for="transferReceiveA4Detailed" class="ms-2">A4 Detailed Receipt</label>
                  <input id="transferReceiveA4Detailed" type="checkbox" formControlName="transferReceiveA4Detailed" />
                  <small class="form-text text-muted d-block">Detailed A4 format with comprehensive transfer information</small>
                </div>
                <div class="mb-3">
                  <label for="transferReceiveA4Custom1" class="ms-2">A4 Custom Format 1</label>
                  <input id="transferReceiveA4Custom1" type="checkbox" formControlName="transferReceiveA4Custom1" />
                  <small class="form-text text-muted d-block">Custom A4 transfer receive receipt template design 1</small>
                </div>
                <div class="mb-3">
                  <label for="transferReceiveA4Custom2" class="ms-2">A4 Custom Format 2</label>
                  <input id="transferReceiveA4Custom2" type="checkbox" formControlName="transferReceiveA4Custom2" />
                  <small class="form-text text-muted d-block">Custom A4 transfer receive receipt template design 2</small>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="row mt-4">
          <div class="col-12">
            <div class="card">
              <div class="card-body">
                <div class="ui-messages ui-widget" aria-live="polite" id="transferReceiveConfigMessages">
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
        <button type="button" (click)="hide_transferReceiveConfigDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:closeOnEscape -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:height -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:maximizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <!-- TODO(p:commandButton class=ui-button-secondary mx-1 event=action onclick=PF(&#39;transferReceiveConfigDialog&#39;).show();) bound to offset:863: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-danger mx-1 event=action onclick=window.history.back(); return false) bound to offset:2948: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-danger mx-1 event=action onclick=window.history.back(); return false) bound to offset:2948: ajax_script_not_carried:onclick -->
      <!-- TODO(p:ajax event=open listener=#&#123;pharmacyConfigController.loadCurrentConfig&#125; update=transferReceiveConfigForm) bound to offset:6020: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;transferReceiveConfigDialog&#39;).hide(); return false;) bound to offset:12473: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;transferReceiveConfigDialog&#39;).hide(); return false;) bound to offset:12473: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class PharmacyReprintTransferReceiveComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    transferReceiveA4: [false],
    transferReceiveTemplate: [false],
    transferReceiveCustom1: [false],
    transferReceiveA4Detailed: [false],
    transferReceiveA4Custom1: [false],
    transferReceiveA4Custom2: [false],
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    private readonly transferReceiveCancellationControllerApi: TransferReceiveCancellationControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-pharmacy-reprint-transfer-receive-xhtml');
  }

  protected navigateToCancellationPreviewById(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/pharmacy/pharmacy_reprint_transfer_receive.xhtml)
    this.transferReceiveCancellationControllerApi.navigateToCancellationPreviewById().subscribe({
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

  protected show_transferReceiveConfigDialog(): void {
    (document.getElementById('dlg_transferReceiveConfigDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_transferReceiveConfigDialog(): void {
    (document.getElementById('dlg_transferReceiveConfigDialog') as HTMLDialogElement | null)?.close();
  }
}
