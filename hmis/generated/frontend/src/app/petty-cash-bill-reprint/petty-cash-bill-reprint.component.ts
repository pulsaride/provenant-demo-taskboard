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
import { PettyCashBillControllerApi } from '../api/petty-cash-bill-controller.api';

@Component({
  selector: 'app-petty-cash-bill-reprint',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="navigateToPettyCashCancel()" data-legacy-body>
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
        <div class="ui-panel">
          <div class="ui-panel-titlebar">
            <span class="ui-panel-title">
              <div class="d-flex align-items-center justify-content-between">
                <div><!-- TODO(ui_text): conditional_rendering:content_not_static --><!-- TODO(ui_text): conditional_rendering:content_not_static --></div>
                <div class=" d-flex gap-2">
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <span>{{ displayValues.label }}</span>
                  <button type="submit" [disabled]="submitting()">To Cancel </button>
                  <!-- TODO(ui_text): command_text_not_carried -->
                </div>
              </div>
            </span>
          </div>
          <div class="ui-panel-content">
            <div class="row">
              <div class="col-md-6">
                <div class="ui-panel">
                  <div class="ui-panel-titlebar"><span class="ui-panel-title"><span class="fa mr-2"></span>&ngsp;<label class="mx-2">Bill Details</label></span></div>
                  <div class="ui-panel-content">
                    <!-- TODO(ui_text): layout_attributes_unsupported:child_rendered -->
                    <label>Paid To :</label>
                    <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                    <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                    <label>-</label>
                    <span>{{ displayValues.nameWithTitle }}</span>
                    <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                    <label>-</label>
                    <span>{{ displayValues.name }}</span>
                    <label>Bill No :</label>
                    <span>{{ displayValues.deptId }}</span>
                    <label>Payment Type : </label>
                    <span>{{ displayValues.paymentMethod }}</span>
                    <label>Net Total :</label>
                    <span>{{ displayValues.netTotal }}</span>
                  </div>
                </div>
              </div>
              <div class="col-md-6">
                <div class="ui-panel">
                  <div class="ui-panel-titlebar">
                    <span class="ui-panel-title">
                      <div class="d-flex justify-content-between"><label class="mt-2">Preview</label><!-- TODO(ui_text): command_text_not_carried --></div>
                    </span>
                  </div>
                  <div class="ui-panel-content"><!-- TODO(ui_text): panel_group_attribute:id --><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      }
      <button type="button" routerLink="/petty-cash-bill-search-own">petty-cash-bill-search-own</button>
    </form>
  `,
})
export class PettyCashBillReprintComponent {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { label: string; nameWithTitle: string; name: string; deptId: string; paymentMethod: unknown; netTotal: number } = { label: '', nameWithTitle: '', name: '', deptId: '', paymentMethod: null, netTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly pettyCashBillControllerApi: PettyCashBillControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-petty-cash-bill-reprint-xhtml');
  }

  protected navigateToPettyCashCancel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/petty_cash_bill_reprint.xhtml)
    this.pettyCashBillControllerApi.navigateToPettyCashCancel().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPettyCashCancel', error);
        this.submitting.set(false);
      },
    });
  }
}
