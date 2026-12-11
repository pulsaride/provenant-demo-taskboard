import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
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
import { ConversationContext } from '../api/conversation';
import { BillPackageControllerApi } from '../api/bill-package-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { BillPackageControllerBatchBillView, BillPackageControllerPaymentsView } from '../api/models';

@Component({
  selector: 'app-opd-package-batch-bill-print',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="navigateToCancelOpdPackageBatchBill()" data-legacy-body>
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
        <div class="ui-growl ui-widget" id="msg">
          @for (message of facesMessages.list(); track $index) {
            <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
              <div class="ui-growl-item">
                <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
              </div>
            </div>
          }
        </div>
        <!-- TODO(ui_text): layout_attributes_unsupported:class -->
      <!-- TODO(widget): call bound to pageAdminController.navigateToPageAdmin not emitted: endpoint_not_available -->
        <div class="row">
          <div class="col-md-8">
            <div class="d-flex justify-content-end">
              <label class="mt-2 mx-2">Paper Type</label>
              <!-- TODO(ui_text): label_not_extracted -->
              <select id="opdBillPaperType" formControlName="opdBillPaperType">
                <option [ngValue]="null">Please Select Paper Type</option>
                @for (item of paperTypesOptions(); track $index) {
                  <option [ngValue]="item.value">{{ item.label }}</option>
                }
              </select>
              <!-- TODO(widget-attributes): attributes bound to opdBillPaperType not reproduced: class -->
            </div>
            <div class="row mt-3">
              <div class="col-6">
                <div class="ui-panel">
                  <div class="ui-panel-titlebar">
                    <span class="ui-panel-title">
                      <div class="d-flex justify-content-between"><label class="mt-2">Bills</label><!-- TODO(ui_text): command_text_not_carried --></div>
                    </span>
                  </div>
                  <div class="ui-panel-content">
                    <!-- TODO(ui_text): panel_group_attribute:id -->
                    <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): ui:repeat bound to billPackageController.bills not emitted: endpoint_not_available -->
                    <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): ui:repeat bound to billPackageController.bills not emitted: endpoint_not_available -->
                    <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): ui:repeat bound to billPackageController.bills not emitted: endpoint_not_available -->
                  </div>
                </div>
              </div>
              <div class="col-6">
                <div class="row">
                  <div class="ui-panel">
                    <div class="ui-panel-titlebar">
                      <span class="ui-panel-title">
                        <div class="d-flex justify-content-between"><label class="mt-2">Package Bill</label><!-- TODO(ui_text): command_text_not_carried --></div>
                      </span>
                    </div>
                    <div class="ui-panel-content"><!-- TODO(ui_text): panel_group_attribute:id --><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --></div>
                  </div>
                </div>
                <div class="row">
                  <div class="ui-panel">
                    <div class="ui-panel-titlebar">
                      <span class="ui-panel-title">
                        <div class="d-flex justify-content-between"><label class="mt-2">Batch Bill</label><!-- TODO(ui_text): command_text_not_carried --></div>
                      </span>
                    </div>
                    <div class="ui-panel-content"><!-- TODO(ui_text): panel_group_attribute:id --><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="col-4">
            <!-- TODO(ui_text): layout_attributes_unsupported:layout -->
            <button type="submit" [disabled]="submitting()">To Cancel Batch Bill</button>
            <span class="text-start fw-bold">Batch Bill Number:</span>
            <span>{{ billPackageController.batchBill?.deptId }}</span>
            <span class="text-start fw-bold">Payment Method:</span>
            @if (gates.gate('g66') && gates.gate('g12')) {
      <!-- TODO(widget): output bound to billPackageController.batchBill.paymentMethod.label not emitted: read_property_of_non_record -->
            }
            <span class="text-start fw-bold">Gross Total:</span>
            <span>{{ billPackageController.batchBill?.total }}</span>
            <span class="text-start fw-bold">Discount:</span>
            <span>{{ billPackageController.batchBill?.discount }}</span>
            <span class="text-start fw-bold">Net Total:</span>
            <span>{{ billPackageController.batchBill?.netTotal }}</span>
      <!-- TODO(widget): p:dataTable bound to billPackageController.bills not emitted: table_attributes_unsupported (column:class, resizeMode) -->
      <!-- TODO(widget): p:dataTable bound to billPackageController.payments not emitted: table_attributes_unsupported (column:class) -->
          </div>
        </div>
      }
    </form>
  `,
})
export class OpdPackageBatchBillPrintComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paperTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    opdBillPaperType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected billPackageController: { batchBill: BillPackageControllerBatchBillView | null; payments: BillPackageControllerPaymentsView[] } = { batchBill: null, payments: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly billPackageControllerApi: BillPackageControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
  ) {}
  // TODO(nav): outcome "/admin/page_configuration_view?faces-redirect=true" -> /page-configuration-view; action method navigateToPageAdmin(literal): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/opd/opd_package_batch_bill_print.xhtml)
  // TODO(nav): outcome "/inward/inward_lab_dashboard?faces-redirect=true" -> /inward-lab-dashboard; action method navigateToSampleManagementFromOPDBatchBillView(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/opd/opd_package_batch_bill_print.xhtml)
  // TODO(nav): outcome "/lab/generate_barcode_p?faces-redirect=true" -> /generate-barcode-p; action method navigateToSampleManagementFromOPDBatchBillView(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/opd/opd_package_batch_bill_print.xhtml)
  // TODO(nav): outcome "/lab/laboratory_management_dashboard?faces-redirect=true" -> /laboratory-management-dashboard; action method navigateToSampleManagementFromOPDBatchBillView(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/opd/opd_package_batch_bill_print.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-opd-opd-package-batch-bill-print-xhtml');
    this.billPackageControllerApi.getBatchBill().subscribe({
      next: (value) => { this.billPackageController.batchBill = value;  },
      error: (error: unknown) => { console.error('billPackageController.batchBill', error); },
    });
    this.billPackageControllerApi.getPayments().subscribe({
      next: (value) => { this.billPackageController.payments = value;  },
      error: (error: unknown) => { console.error('billPackageController.payments', error); },
    });
    this.enumControllerApi.getPaperTypes$2().subscribe({
      next: (value) => { this.paperTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paperTypes~2 items', error); },
    });
  }

  protected navigateToCancelOpdPackageBatchBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/opd/opd_package_batch_bill_print.xhtml)
    this.billPackageControllerApi.navigateToCancelOpdPackageBatchBill().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToCancelOpdPackageBatchBill', error);
        this.submitting.set(false);
      },
    });
  }
}
