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
import { InwardSearchApi } from '../api/inward-search.api';

@Component({
  selector: 'app-inward-reprint-bill',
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
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1520')) {
        <div class="ui-panel">
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Reprint</span></div>
          <div class="ui-panel-content">
            <div class=" d-flex justify-content-between m-1">
              <div>
                <button type="button" (click)="navigateToCancelInwardServiceBillFromReprint()" [disabled]="submitting()">Cancel </button>
              </div>
              <div>
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="markAsChecked()" [disabled]="submitting()">Mark As Checked</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="markAsUnChecked()" [disabled]="submitting()">Mark As Un Check</button>
                <button type="button" (click)="createTables()" [disabled]="submitting()">Back To Interim</button>
              </div>
            </div>
            <div class="row">
              <div class="col-md-6">
                <div class="ui-panel">
                  <div class="ui-panel-titlebar"><span class="ui-panel-title"><label class="mx-2">Patient Details</label></span></div>
                  <div class="ui-panel-content"><!-- TODO(ui_text): component_library_not_modelled --></div>
                </div>
              </div>
              <div class="col-md-6">
                <div class="ui-panel">
                  <div class="ui-panel-titlebar"><span class="ui-panel-title"><label class="mx-2">Bill Detail</label></span></div>
                  <div class="ui-panel-content">
                    <table class="ui-panelgrid">
                      <tbody>
                        <tr>
                          <td class="ui-panelgrid-cell"><label>Bill No :</label></td>
                          <td class="ui-panelgrid-cell">
                            <span>{{ displayValues.deptId }}</span>
                          </td>
                        </tr>
                        <tr>
                          <td class="ui-panelgrid-cell"><label>Payment Type : </label></td>
                          <td class="ui-panelgrid-cell">
                            <span>{{ displayValues.paymentMethod }}</span>
                          </td>
                        </tr>
                        <tr>
                          <td class="ui-panelgrid-cell"><label>Total :</label></td>
                          <td class="ui-panelgrid-cell">
                            <span>{{ displayValues.total }}</span>
                          </td>
                        </tr>
                        <tr>
                          <td class="ui-panelgrid-cell"><label>Discount :</label></td>
                          <td class="ui-panelgrid-cell">
                            <span>{{ displayValues.discount }}</span>
                          </td>
                        </tr>
                        <tr>
                          <td class="ui-panelgrid-cell"><label>Net Total :</label></td>
                          <td class="ui-panelgrid-cell">
                            <span>{{ displayValues.netTotal }}</span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="printingOnly">
          <!-- TODO(ui_text): panel_group_attribute:id -->
          <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): ui:repeat bound to bhtSummeryController.additionalChargeBill not emitted: endpoint_not_available -->
        </div>
      }
      <button type="button" routerLink="/inward-bill-intrim">inward-bill-intrim</button>
    </form>
  `,
})
export class InwardReprintBillComponent {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { deptId: string; paymentMethod: unknown; total: number; discount: number; netTotal: number } = { deptId: '', paymentMethod: null, total: 0, discount: 0, netTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly inwardSearchApi: InwardSearchApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/inward/inward_reprint_bill.xhtml@1621)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-inward-reprint-bill-xhtml');
  }

  protected navigateToCancelInwardServiceBillFromReprint(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_reprint_bill.xhtml)
    this.inwardSearchApi.navigateToCancelInwardServiceBillFromReprint().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCancelInwardServiceBillFromReprint', error);
        this.submitting.set(false);
      },
    });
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
}
