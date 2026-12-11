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
  selector: 'app-pharmacy-disposal-return-reprint',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="saveBillReturnIssueConfig()" data-legacy-body>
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
      <dialog id="dlg_billReturnIssueConfigDialog">
        <header>Bill Return Issue Printer Configuration</header>
        <div class="row">
          <div class="col-12">
            <div class="card config-section">
              <div class="card-header">
                <h6><i class="fas fa-file-alt"></i> Bill Return Issue Paper Settings</h6>
              </div>
              <div class="card-body">
                <div class="mb-3">
                  <label for="billReturnIssueA4Paper" class="ms-2">A4 Paper Format</label>
                  <input id="billReturnIssueA4Paper" type="checkbox" formControlName="billReturnIssueA4Paper" />
                  <small class="form-text text-muted d-block">Standard A4 paper format for bill return issue receipts</small>
                </div>
                <div class="mb-3">
                  <label for="billReturnIssueCustom1" class="ms-2">Custom Format 1</label>
                  <input id="billReturnIssueCustom1" type="checkbox" formControlName="billReturnIssueCustom1" />
                  <small class="form-text text-muted d-block">Custom format 1 for bill return issue receipts</small>
                </div>
                <div class="mb-3">
                  <label for="billReturnIssueCustom2" class="ms-2">Custom Format 2</label>
                  <input id="billReturnIssueCustom2" type="checkbox" formControlName="billReturnIssueCustom2" />
                  <small class="form-text text-muted d-block">Custom format 2 for bill return issue receipts</small>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="row mt-4">
          <div class="col-12">
            <div class="card">
              <div class="card-body">
                <div class="ui-messages ui-widget" aria-live="polite" id="billReturnIssueConfigMessages">
                  @for (message of facesMessages.list(); track $index) {
                    <div [class]="'ui-messages-' + message.severity.toLowerCase() + ' ui-corner-all'">
                      <ul><li><span [class]="'ui-messages-' + message.severity.toLowerCase() + '-summary'">{{ message.summary }}</span>@if (message.detail) {<span [class]="'ui-messages-' + message.severity.toLowerCase() + '-detail'">{{ message.detail }}</span>}</li></ul>
                    </div>
                  }
                </div>
                <div class="d-flex justify-content-between align-items-center">
                  <div class="d-flex gap-2">
                    <button type="submit" [disabled]="submitting()">Apply &amp; Close</button>
                    <!-- TODO(ui_text): command_text_not_carried -->
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <button type="button" (click)="hide_billReturnIssueConfigDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:closeOnEscape -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:height -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:maximizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <button type="button" routerLink="/pharmacy-disposal-return-approve">pharmacy-disposal-return-approve</button>
      <button type="button" routerLink="/pharmacy-disposal-return-completed">pharmacy-disposal-return-completed</button>
      <button type="button" routerLink="/pharmacy-disposal-return-finalize">pharmacy-disposal-return-finalize</button>
      <button type="button" routerLink="/pharmacy-search-issue-bill-for-return">pharmacy-search-issue-bill-for-return</button>
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;billReturnIssueConfigDialog&#39;).show();) bound to offset:4356: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=open listener=#&#123;pharmacyConfigController.loadCurrentConfig&#125; update=billReturnIssueConfigForm) bound to offset:5980: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;billReturnIssueConfigDialog&#39;).hide(); return false;) bound to offset:10347: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;billReturnIssueConfigDialog&#39;).hide(); return false;) bound to offset:10347: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class PharmacyDisposalReturnReprintComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    billReturnIssueA4Paper: [false],
    billReturnIssueCustom1: [false],
    billReturnIssueCustom2: [false],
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
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-pharmacy-disposal-return-reprint-xhtml');
  }

  protected saveBillReturnIssueConfig(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: pharmacyConfigController.saveBillReturnIssueConfig
    // business logic not yet extracted for saveBillReturnIssueConfig — see eir::uir's module docs
    console.warn("saveBillReturnIssueConfig: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected show_billReturnIssueConfigDialog(): void {
    (document.getElementById('dlg_billReturnIssueConfigDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_billReturnIssueConfigDialog(): void {
    (document.getElementById('dlg_billReturnIssueConfigDialog') as HTMLDialogElement | null)?.close();
  }
}
