import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { GrnNativeSqlControllerApi } from '../api/grn-native-sql-controller.api';
import { GrnNativeSqlControllerHeaderView, GrnNativeSqlControllerItemsView } from '../api/models';

@Component({
  selector: 'app-pharmacy-grn-native',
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
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1520')) {
        <!-- TODO(ui_text): html_element_not_carried:style -->
        <div class="ui-panel">
          <!-- TODO(ui_text): layout_id_not_carried -->
          <div class="ui-panel-titlebar">
            <span class="ui-panel-title">
              <div style="display:flex;justify-content:space-between;align-items:center;width:100%;">
                <span> Good Receive Note — Quick View <!-- TODO(ui_text): conditional_rendering:content_not_static --></span>
                <div class="d-flex gap-2 grn-native-no-print">
                  <button type="button" class="ui-button-secondary ui-button-sm" (click)="navigateBack()" [disabled]="submitting()">Back</button>
                  <button type="button" class="ui-button-warning ui-button-sm" (click)="navigateToManageBill()" [disabled]="submitting()">Manage Bill</button>
                  <!-- TODO(ui_text): command_text_not_carried -->
                </div>
              </div>
            </span>
          </div>
          <div class="ui-panel-content">
            <div class="row mb-3">
              <div class="col-md-6">
                <table class="table table-sm table-borderless">
                  <tbody>
                    <tr>
                      <td class="grn-native-info-label" style="width:45%;">Department</td>
                      <td>
      <!-- TODO(widget): element bound to  not emitted: not_modelled_in_markup -->
                        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(widget): element bound to  not emitted: not_modelled_in_markup -->
                      </td>
                    </tr>
                    <tr>
                      <td class="grn-native-info-label">Address</td>
                      <td>
      <!-- TODO(widget): element bound to  not emitted: not_modelled_in_markup -->
                      </td>
                    </tr>
                    <tr>
                      <td class="grn-native-info-label">Telephone</td>
                      <td>
      <!-- TODO(widget): element bound to  not emitted: not_modelled_in_markup -->
                        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                      </td>
                    </tr>
                    <tr>
                      <td class="grn-native-info-label">Fax</td>
                      <td>
      <!-- TODO(widget): element bound to  not emitted: not_modelled_in_markup -->
                      </td>
                    </tr>
                    <tr>
                      <td class="grn-native-info-label">Email</td>
                      <td>
      <!-- TODO(widget): element bound to  not emitted: not_modelled_in_markup -->
                      </td>
                    </tr>
                    <tr>
                      <td class="grn-native-info-label">Supplier</td>
                      <td>
      <!-- TODO(widget): element bound to  not emitted: not_modelled_in_markup -->
                      </td>
                    </tr>
                    <tr>
                      <td class="grn-native-info-label">Prepared By</td>
                      <td>
      <!-- TODO(widget): element bound to  not emitted: not_modelled_in_markup -->
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div class="col-md-6">
                <table class="table table-sm table-borderless">
                  <tbody>
                    <tr>
                      <td class="grn-native-info-label" style="width:45%;">GRN No</td>
                      <td>
      <!-- TODO(widget): element bound to  not emitted: not_modelled_in_markup -->
                      </td>
                    </tr>
                    <tr>
                      <td class="grn-native-info-label">GRN Date</td>
                      <td>
      <!-- TODO(widget): element bound to  not emitted: not_modelled_in_markup -->
                      </td>
                    </tr>
                    <tr>
                      <td class="grn-native-info-label">Invoice No</td>
                      <td>
      <!-- TODO(widget): element bound to  not emitted: not_modelled_in_markup -->
                      </td>
                    </tr>
                    <tr>
                      <td class="grn-native-info-label">PO No</td>
                      <td>
      <!-- TODO(widget): element bound to  not emitted: not_modelled_in_markup -->
                      </td>
                    </tr>
                    <tr>
                      <td class="grn-native-info-label">PO Date</td>
                      <td>
      <!-- TODO(widget): element bound to  not emitted: not_modelled_in_markup -->
                      </td>
                    </tr>
                    <tr>
                      <td class="grn-native-info-label">PO Approver</td>
                      <td>
      <!-- TODO(widget): element bound to  not emitted: not_modelled_in_markup -->
                      </td>
                    </tr>
                    <tr>
                      <td class="grn-native-info-label">Payment Method</td>
                      <td>
      <!-- TODO(widget): element bound to  not emitted: not_modelled_in_markup -->
                        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                      </td>
                    </tr>
                    <tr>
                      <td class="grn-native-info-label">Consignment</td>
                      <td><!-- TODO(ui_text): conditional_rendering:content_not_static --><!-- TODO(ui_text): conditional_rendering:content_not_static --></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            <div style="overflow-x:auto;">
      <!-- TODO(widget): p:dataTable bound to grnNativeSqlController.items not emitted: table_attributes_unsupported (column:sortBy) -->
            </div>
            <div class="row mt-3">
              <div class="col-md-6 offset-md-6">
                <table class="table table-sm table-bordered">
                  <tbody>
                    <tr>
                      <td class="grn-native-info-label">Sub Total</td>
                      <td class="text-end">
      <!-- TODO(widget): element bound to  not emitted: not_modelled_in_markup -->
                      </td>
                    </tr>
                    <!-- TODO(ui_text): static_attribute_not_carried:style -->
                    <td class="grn-native-info-label">Expenses</td>
                    <td class="text-end">
      <!-- TODO(widget): element bound to  not emitted: not_modelled_in_markup -->
                    </td>
                    <!-- TODO(ui_text): static_attribute_not_carried:style -->
                    <td class="grn-native-info-label">Expenses (for Costing)</td>
                    <td class="text-end">
      <!-- TODO(widget): element bound to  not emitted: not_modelled_in_markup -->
                    </td>
                    <!-- TODO(ui_text): static_attribute_not_carried:style -->
                    <td class="grn-native-info-label">Expenses (not for Costing)</td>
                    <td class="text-end">
      <!-- TODO(widget): element bound to  not emitted: not_modelled_in_markup -->
                    </td>
                    <!-- TODO(ui_text): static_attribute_not_carried:style -->
                    <td class="grn-native-info-label">Tax</td>
                    <td class="text-end">
      <!-- TODO(widget): element bound to  not emitted: not_modelled_in_markup -->
                    </td>
                    <!-- TODO(ui_text): static_attribute_not_carried:style -->
                    <td class="grn-native-info-label">Discount</td>
                    <td class="text-end">
      <!-- TODO(widget): element bound to  not emitted: not_modelled_in_markup -->
                    </td>
                    <tr style="font-weight:bold;">
                      <td class="grn-native-info-label">Net Total</td>
                      <td class="text-end">
      <!-- TODO(widget): element bound to  not emitted: not_modelled_in_markup -->
                      </td>
                    </tr>
                    <tr>
                      <td class="grn-native-info-label">Total Bill Value</td>
                      <td class="text-end">
      <!-- TODO(widget): element bound to  not emitted: not_modelled_in_markup -->
                      </td>
                    </tr>
                    <tr>
                      <td class="grn-native-info-label">Total Cost Value</td>
                      <td class="text-end">
      <!-- TODO(widget): element bound to  not emitted: not_modelled_in_markup -->
                      </td>
                    </tr>
                    <tr>
                      <td class="grn-native-info-label">Total Retail Sale Value</td>
                      <td class="text-end">
      <!-- TODO(widget): element bound to  not emitted: not_modelled_in_markup -->
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      }
    </form>
  `,
})
export class PharmacyGrnNativeComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected grnNativeSqlController: { header: GrnNativeSqlControllerHeaderView | null; items: GrnNativeSqlControllerItemsView[] } = { header: null, items: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly grnNativeSqlControllerApi: GrnNativeSqlControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-pharmacy-grn-native-xhtml');
    this.grnNativeSqlControllerApi.getHeader().subscribe({
      next: (value) => { this.grnNativeSqlController.header = value;  },
      error: (error: unknown) => { console.error('grnNativeSqlController.header', error); },
    });
    this.grnNativeSqlControllerApi.getItems().subscribe({
      next: (value) => { this.grnNativeSqlController.items = value;  },
      error: (error: unknown) => { console.error('grnNativeSqlController.items', error); },
    });
  }

  protected navigateBack(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/pharmacy/pharmacy_grn_native.xhtml)
    this.grnNativeSqlControllerApi.navigateBack().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateBack', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManageBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/pharmacy/pharmacy_grn_native.xhtml)
    this.grnNativeSqlControllerApi.navigateToManageBill().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageBill', error);
        this.submitting.set(false);
      },
    });
  }
}
