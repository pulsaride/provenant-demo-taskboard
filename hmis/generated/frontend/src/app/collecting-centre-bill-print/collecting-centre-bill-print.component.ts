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
import { ConversationContext } from '../api/conversation';
import { EnumControllerApi } from '../api/enum-controller.api';

@Component({
  selector: 'app-collecting-centre-bill-print',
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
        <div class="ui-panel">
          <div class="ui-panel-titlebar">
            <span class="ui-panel-title">
              <label class="mx-2 mt-2">CC Bill Printview</label>
              <!-- TODO(ui_text): command_attribute_not_carried:immediate -->
              <button type="button" (click)="navigateToCollectingCenterBillingromMenu()" [disabled]="submitting()">Change Collecting Centre </button>
            </span>
          </div>
          <div class="ui-panel-content">
            <div class="d-flex justify-content-between">
              <div class="">
                <button type="button" (click)="navigateToCollectingCenterBillingfromBillPriview()" [disabled]="submitting()">New Bill </button>
              </div>
              <div class="d-flex m-2">
                <label class="m-2">Paper Type</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <select id="opdBillPaperType" formControlName="opdBillPaperType">
                  <option [ngValue]="null">Please Select Paper Type</option>
                  @for (item of paperTypesOptions(); track $index) {
                    <option [ngValue]="item.value">{{ item.label }}</option>
                  }
                </select>
                <!-- TODO(widget-attributes): attributes bound to opdBillPaperType not reproduced: class -->
              </div>
            </div>
            <div class="row ">
              <div class="col-md-4">
                <div class="ui-panel">
                  <div class="ui-panel-titlebar"><span class="ui-panel-title"><label class="mt-2">Bill for Collecting Center</label><!-- TODO(ui_text): command_text_not_carried --></span></div>
                  <div class="ui-panel-content">
                    <!-- TODO(ui_text): panel_group_attribute:id -->
                    <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): ui:repeat bound to collectingCentreBillController.bills not emitted: endpoint_not_available -->
                    <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): ui:repeat bound to collectingCentreBillController.bills not emitted: endpoint_not_available -->
                    <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): ui:repeat bound to collectingCentreBillController.bills not emitted: endpoint_not_available -->
                    <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): ui:repeat bound to collectingCentreBillController.bills not emitted: endpoint_not_available -->
                  </div>
                </div>
              </div>
              <div class="col-md-4">
                <div class="ui-panel">
                  <div class="ui-panel-titlebar"><span class="ui-panel-title"><label class="mt-2">Bill for Patient </label><!-- TODO(ui_text): command_text_not_carried --></span></div>
                  <div class="ui-panel-content">
                    <!-- TODO(ui_text): panel_group_attribute:id -->
                    <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): ui:repeat bound to collectingCentreBillController.bills not emitted: endpoint_not_available -->
                    <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): ui:repeat bound to collectingCentreBillController.bills not emitted: endpoint_not_available -->
                    <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): ui:repeat bound to collectingCentreBillController.bills not emitted: endpoint_not_available -->
                    <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): ui:repeat bound to collectingCentreBillController.bills not emitted: endpoint_not_available -->
                  </div>
                </div>
              </div>
              <div class="col-md-4">
      <!-- TODO(widget): p:dataTable bound to collectingCentreBillController.bills not emitted: table_attributes_unsupported (column:class, resizeMode) -->
              </div>
            </div>
          </div>
        </div>
      }
    </form>
  `,
})
export class CollectingCentreBillPrintComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paperTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    opdBillPaperType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly enumControllerApi: EnumControllerApi,
  ) {}
  // TODO(nav): outcome "/inward/inward_lab_dashboard?faces-redirect=true" -> /inward-lab-dashboard; action method navigateToSampleManagementFromOPDBatchBillView(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/collecting_centre/bill_print.xhtml)
  // TODO(nav): outcome "/lab/generate_barcode_p?faces-redirect=true" -> /generate-barcode-p; action method navigateToSampleManagementFromOPDBatchBillView(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/collecting_centre/bill_print.xhtml)
  // TODO(nav): outcome "/lab/laboratory_management_dashboard?faces-redirect=true" -> /laboratory-management-dashboard; action method navigateToSampleManagementFromOPDBatchBillView(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/collecting_centre/bill_print.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-collecting-centre-bill-print-xhtml');
    this.enumControllerApi.getPaperTypes$2().subscribe({
      next: (value) => { this.paperTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paperTypes~2 items', error); },
    });
  }

  protected navigateToCollectingCenterBillingromMenu(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: collectingCentreBillController.navigateToCollectingCenterBillingromMenu
    // business logic not yet extracted for navigateToCollectingCenterBillingromMenu — see eir::uir's module docs
    console.warn("navigateToCollectingCenterBillingromMenu: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /webapp-collecting-centre-bill; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/collecting_centre/bill_print.xhtml)
    this.submitting.set(false);
  }

  protected navigateToCollectingCenterBillingfromBillPriview(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: collectingCentreBillController.navigateToCollectingCenterBillingfromBillPriview
    // business logic not yet extracted for navigateToCollectingCenterBillingfromBillPriview — see eir::uir's module docs
    console.warn("navigateToCollectingCenterBillingfromBillPriview: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /webapp-collecting-centre-bill; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/collecting_centre/bill_print.xhtml)
    this.submitting.set(false);
  }
}
