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
import { TransferIssueControllerApi } from '../api/transfer-issue-controller.api';

@Component({
  selector: 'app-pharmacy-reprint-grn',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="navigateToPharmacyIssueFromGrn()" data-legacy-body>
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
        <div class="ui-panel" style="width: 100%;">
          <div class="ui-panel-titlebar">
            <span class="ui-panel-title">
              <div class="d-flex justify-content-between">
                <label class="mt-2">GRN Reprint</label>
                <div class="d-flex gap-2">
                  <button type="submit" [disabled]="submitting()">Transfer All Stocks <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener --></button>
                  <!-- TODO(widget): f:setPropertyActionListener bound to bill not emitted: widget_not_proven -->
                  <!-- TODO(ui_text): command_text_not_carried -->
                  <!-- TODO(ui_text): command_text_not_carried -->
                  <!-- TODO(ui_text): command_text_not_carried -->
                  <!-- TODO(ui_text): command_text_not_carried -->
                </div>
              </div>
            </span>
          </div>
          <div class="ui-panel-content">
            <div style="width: 100%;"><!-- TODO(ui_text): panel_group_attribute:id --><!-- TODO(ui_text): panel_group_attribute:class --><!-- TODO(ui_text): component_library_not_modelled --><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --></div>
          </div>
        </div>
      }
      <button type="button" routerLink="/pharmacy-cancel-grn">pharmacy-cancel-grn</button>
      <button type="button" routerLink="/pharmacy-purhcase-order-list-to-approve-dto">pharmacy-purhcase-order-list-to-approve-dto</button>
    </form>
  `,
})
export class PharmacyReprintGrnComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly transferIssueControllerApi: TransferIssueControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-pharmacy-reprint-grn-xhtml');
  }

  protected navigateToPharmacyIssueFromGrn(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/pharmacy/pharmacy_reprint_grn.xhtml)
    this.transferIssueControllerApi.navigateToPharmacyIssueFromGrn().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPharmacyIssueFromGrn', error);
        this.submitting.set(false);
      },
    });
  }
}
