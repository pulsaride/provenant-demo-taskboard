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
import { PharmacyBillSearchApi } from '../api/pharmacy-bill-search.api';

@Component({
  selector: 'app-ward-pharmacy-reprint-bht-issue-bill-reprint',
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
        <!-- TODO(ui_text): layout_attributes_unsupported:header -->
        <button type="button" (click)="makeNullWithFill()" [disabled]="submitting()">Requested List</button>
        <button type="button" (click)="navigateToCancelBhtRequest()" [disabled]="submitting()">Cancel Request</button>
      <!-- TODO(widget): call bound to bhtIssueReturnController.navigateToReturnPharmacyDirectIssueToInpatients not emitted: endpoint_not_available -->
        <!-- TODO(widget): f:setPropertyActionListener bound to bill not emitted: widget_not_proven -->
      <!-- TODO(widget): call bound to pageAdminController.navigateToPageAdmin not emitted: endpoint_not_available -->
        <div class="row">
          <div class="col-md-7">
            <!-- TODO(ui_text): layout_attributes_unsupported:header -->
            <span>{{ displayValues.name }}</span>
      <!-- TODO(widget): p:dataTable bound to pharmacyBillSearch.bill.billItems not emitted: table_attributes_unsupported (column:headerText, column:rendered, columnGroup) -->
          </div>
          <div class="col-md-5">
            <!-- TODO(ui_text): layout_attributes_unsupported:header -->
            <div class="d-flex justify-content-end gap-2">
              <label class="mt-2">Paper Type</label>
              <!-- TODO(ui_text): label_not_extracted -->
              <select id="pharmacyBillPaperType" formControlName="pharmacyBillPaperType">
                <option [ngValue]="null">Please Select Paper Type</option>
                @for (item of paperTypesOptions(); track $index) {
                  <option [ngValue]="item.value">{{ item.label }}</option>
                }
              </select>
            </div>
            <div class="d-flex justify-content-end gap-2 mt-1">
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <label class="mt-2">Rate</label>
              <!-- TODO(ui_text): label_not_extracted -->
              <select id="printBhtIssueBillWithRate" formControlName="printBhtIssueBillWithRate">
                <!-- TODO(options): not emitted: item_attributes_unsupported -->
                <!-- TODO(options): not emitted: item_attributes_unsupported -->
              </select>
              <!-- TODO(widget-attributes): attributes bound to printBhtIssueBillWithRate not reproduced: layout -->
            </div>
            <!-- TODO(ui_text): panel_group_attribute:id -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
          </div>
        </div>
      }
    </form>
  `,
})
export class WardPharmacyReprintBhtIssueBillReprintComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paperTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string } = { name: '' };
  protected readonly form = this.fb.nonNullable.group({
    pharmacyBillPaperType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    printBhtIssueBillWithRate: [false],
  });


  protected pharmacyBillSearch: { printBhtIssueBillWithRate: boolean | null } = { printBhtIssueBillWithRate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly pharmacyBillSearchApi: PharmacyBillSearchApi,
  ) {}
  // TODO(nav): outcome "ward_pharmacy_bht_issue_request_list_for_issue" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/ward/ward_pharmacy_reprint_bht_issue_bill_reprint.xhtml@889)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/ward/ward_pharmacy_reprint_bht_issue_bill_reprint.xhtml@9683)
  // TODO(nav): outcome "/admin/page_configuration_view?faces-redirect=true" -> /page-configuration-view; action method navigateToPageAdmin(literal): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/ward/ward_pharmacy_reprint_bht_issue_bill_reprint.xhtml)
  // TODO(nav): outcome (none) unresolved: action_method_non_literal_return; action method navigateToReturnPharmacyDirectIssueToInpatients(path): argument binding unproven, no call emitted (source: src/main/webapp/ward/ward_pharmacy_reprint_bht_issue_bill_reprint.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-ward-ward-pharmacy-reprint-bht-issue-bill-reprint-xhtml');
    this.pharmacyBillSearchApi.getPrintBhtIssueBillWithRate().subscribe({
      next: (value) => { this.pharmacyBillSearch.printBhtIssueBillWithRate = value; /* TODO(read): scalar_control_not_proven: pharmacyBillSearch.printBhtIssueBillWithRate */ },
      error: (error: unknown) => { console.error('pharmacyBillSearch.printBhtIssueBillWithRate', error); },
    });
    this.enumControllerApi.getPaperTypes$2().subscribe({
      next: (value) => { this.paperTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paperTypes~2 items', error); },
    });
  }

  protected makeNullWithFill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: pharmacySaleBhtController.makeNullWithFill
    // business logic not yet extracted for makeNullWithFill — see eir::uir's module docs
    console.warn("makeNullWithFill: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToCancelBhtRequest(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: pharmacyBillSearch.navigateToCancelBhtRequest
    // business logic not yet extracted for navigateToCancelBhtRequest — see eir::uir's module docs
    console.warn("navigateToCancelBhtRequest: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/ward/ward_pharmacy_reprint_bht_issue_bill_reprint.xhtml)
    this.submitting.set(false);
  }
}
