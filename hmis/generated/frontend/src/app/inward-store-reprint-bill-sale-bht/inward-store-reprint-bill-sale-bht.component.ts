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
import { StoreBillSearchApi } from '../api/store-bill-search.api';

@Component({
  selector: 'app-inward-store-reprint-bill-sale-bht',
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
          <div class="ui-panel-content"></div>
        </div>
        <div class=" d-flex justify-content-between m-1">
          <div>
            <!-- TODO(ui_text): command_text_not_carried -->
            <button type="button" (click)="navigateToCancelStoreDirectIssueToInpatients()" [disabled]="submitting()">Cancel </button>
            <!-- TODO(ui_text): command_text_not_carried -->
            <!-- TODO(widget): f:setPropertyActionListener bound to bill not emitted: widget_not_proven -->
            <!-- TODO(ui_text): command_text_not_carried -->
          </div>
          <div>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="markAsChecked()" [disabled]="submitting()">Mark As Checked</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): command_text_not_carried -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): call bound to surgeryBillController.navigateToSurgeryBillSummary not emitted: endpoint_not_available -->
          </div>
        </div>
        <table>
          <tbody>
            <tr>
              <td><label>Matrix Department</label></td>
              <td>
                <span>{{ displayValues.name }}</span>
              </td>
            </tr>
          </tbody>
        </table>
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): p:dataTable bound to storeBillSearch.bill.billItems not emitted: table_attributes_unsupported (column:headerText, columnGroup) -->
        <!-- TODO(ui_text): panel_group_attribute:id -->
        <!-- TODO(ui_text): component_library_not_modelled -->
      }
      <button type="button" routerLink="/inward-bill-intrim">inward-bill-intrim</button>
      <button type="button" routerLink="/store-bill-return-bht-issue">store-bill-return-bht-issue</button>
    </form>
  `,
})
export class InwardStoreReprintBillSaleBhtComponent {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string } = { name: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly storeBillSearchApi: StoreBillSearchApi,
  ) {}
  // TODO(nav): outcome "/theater/surgery_bill_summary?faces-redirect=true" -> /surgery-bill-summary; action method navigateToSurgeryBillSummary(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/inward/store_reprint_bill_sale_bht.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-store-reprint-bill-sale-bht-xhtml');
  }

  protected navigateToCancelStoreDirectIssueToInpatients(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/inward/store_reprint_bill_sale_bht.xhtml)
    // TODO(nav): outcome "/store/store_cancel_bill_retail_bht?faces-redirect=true" -> /store-cancel-bill-retail-bht; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/inward/store_reprint_bill_sale_bht.xhtml)
    this.storeBillSearchApi.navigateToCancelStoreDirectIssueToInpatients().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCancelStoreDirectIssueToInpatients', error);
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
    this.storeBillSearchApi.markAsChecked().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('markAsChecked', error);
        this.submitting.set(false);
      },
    });
  }
}
