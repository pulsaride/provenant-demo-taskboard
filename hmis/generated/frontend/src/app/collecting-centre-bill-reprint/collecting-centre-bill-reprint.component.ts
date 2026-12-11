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
import { PatientControllerApi } from '../api/patient-controller.api';

@Component({
  selector: 'app-collecting-centre-bill-reprint',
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
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Reprint</span></div>
          <div class="ui-panel-content">
            <div class="row">
              <div class="col-12 d-flex justify-content-between ">
                <div class="d-flex m-1 col-6">
                  <button type="button" (click)="navigateToCancelCollectingCentreBill()" [disabled]="submitting()">To Cancel </button>
                  <button type="button" (click)="navigateToRefundCollectingCentreBill()" [disabled]="submitting()">To Refund</button>
                  <button type="button" (click)="clear()" [disabled]="submitting()">To Return <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener --></button>
                  <button type="button" (click)="navigateToReturnCCBill()" [disabled]="submitting()">To Return</button>
                  <!-- TODO(widget): f:setPropertyActionListener bound to bill not emitted: widget_not_proven -->
                  <button type="button" (click)="cancellAll()" [disabled]="submitting()">Cancel All Bills of this Patient</button>
                </div>
                <div class="d-flex col-6 justify-content-end m-1">
                  <!-- TODO(ui_text): command_text_not_carried -->
                  <button type="button" (click)="navigateToSearchPatients()" [disabled]="submitting()">Patient Lookup </button>
                  <button type="button" (click)="navigateToOpdPatientProfile()" [disabled]="submitting()">Patient Profile <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener --></button>
                  <button type="button" (click)="navigateToSearchOpdBills()" [disabled]="submitting()">navigateToSearchOpdBills</button>
                  <!-- TODO(ui_text): command_text_not_extracted -->
                </div>
              </div>
            </div>
            <div class="row">
              <div class="col-6">
                <div class="d-flex m-1">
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
                <!-- TODO(ui_text): panel_group_attribute:id -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(widget): ui:repeat bound to billSearch.bill not emitted: repeat_source_unproven -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(widget): ui:repeat bound to billSearch.bill not emitted: repeat_source_unproven -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(widget): ui:repeat bound to billSearch.bill not emitted: repeat_source_unproven -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              </div>
              <div class="col-6">
                <!-- TODO(ui_text): layout_attributes_unsupported:header -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <div class="ui-panel">
                  <div class="ui-panel-titlebar"><span class="ui-panel-title"><label class="mx-4">Bill Details</label></span></div>
                  <div class="ui-panel-content">
                    <div class="row">
                      <div class="col-md-12">
                        <div class="row">
                          <div class="col-md-2"><label>Bill No</label></div>
                          <div class="col-md-2 justify-content-end d-flex"><label class="mx-2">:</label></div>
                          <div class="col-md-8">
                            <span>{{ displayValues.deptId }}</span>
                          </div>
                        </div>
                        <div class="row">
                          <div class="col-md-2"><label>Payment Type </label></div>
                          <div class="col-md-2 justify-content-end d-flex"><label class="mx-2">:</label></div>
                          <div class="col-md-8">
                            <span>{{ displayValues.paymentMethod }}</span>
                          </div>
                        </div>
                        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                        <label>Cheque No</label>
                        <label class="mx-2">:</label>
                        <span>{{ displayValues.chequeRefNo }}</span>
                        <div class="row">
                          <div class="col-md-2"><label>Total</label></div>
                          <div class="col-md-2 justify-content-end d-flex"><label class="mx-2">:</label></div>
                          <div class="col-md-8">
                            <span>{{ displayValues.total }}</span>
                          </div>
                        </div>
                        <div class="row">
                          <div class="col-md-2"><label>Discount</label></div>
                          <div class="col-md-2 justify-content-end d-flex"><label class="mx-2">:</label></div>
                          <div class="col-md-8">
                            <span>{{ displayValues.discount }}</span>
                          </div>
                        </div>
                        <div class="row">
                          <div class="col-md-2"><label>Net Total</label></div>
                          <div class="col-md-2 justify-content-end d-flex"><label class="mx-2">:</label></div>
                          <div class="col-md-8">
                            <span>{{ displayValues.netTotal }}</span>
                          </div>
                        </div>
                        <hr class="ui-separator">
                        <hr class="ui-separator">
                        <div class="row">
                          <div class="col-md-2"><label>Credit Company</label></div>
                          <div class="col-md-2 justify-content-end d-flex"><label class="mx-2">:</label></div>
                          <div class="col-md-8">
                            <!-- TODO(widget): p:autoComplete bound to creditCompany not emitted: entity_converter_not_proven:force_selection_absent (rendered) -->
                            <span>{{ displayValues.name }}</span>
                          </div>
                        </div>
                        <div class="row">
                          <div class="col-md-2"><label>Referred By</label></div>
                          <div class="col-md-2 justify-content-end d-flex"><label class="mx-2">:</label></div>
                          <div class="col-md-8">
                            <span>{{ displayValues.nameWithTitle }}</span>
                          </div>
                        </div>
                        <div class="row">
                          <div class="col-md-2"><label>Referring Institution</label></div>
                          <div class="col-md-2 justify-content-end d-flex"><label class="mx-2">:</label></div>
                          <div class="col-md-8">
                            <span>{{ displayValues.name }}</span>
                          </div>
                        </div>
                        <div class="row">
                          <div class="col-md-2"><label>ID</label></div>
                          <div class="col-md-2 justify-content-end d-flex"><label class="mx-2">:</label></div>
                          <div class="col-md-8">
                            <span>{{ displayValues.id }}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <!-- TODO(ui_text): layout_attributes_unsupported:header -->
      <!-- TODO(widget): p:dataTable bound to billSearch.billFees2 not emitted: table_attributes_unsupported (ajax, editable) -->
              </div>
            </div>
          </div>
        </div>
      }
      <!-- TODO(p:ajax event=rowEdit listener=#&#123;billSearch.onEdit&#125;) bound to billSearch.billFees2: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowEditCancel listener=#&#123;billSearch.onEdit&#125;) bound to billSearch.billFees2: ajax_owner_not_emitted -->
    </form>
  `,
})
export class CollectingCentreBillReprintComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paperTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { deptId: string; paymentMethod: unknown; chequeRefNo: string; total: number; discount: number; netTotal: number; name: string; nameWithTitle: string; id: number } = { deptId: '', paymentMethod: null, chequeRefNo: '', total: 0, discount: 0, netTotal: 0, name: '', nameWithTitle: '', id: 0 };
  protected readonly form = this.fb.nonNullable.group({
    opdBillPaperType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly patientControllerApi: PatientControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-collecting-centre-bill-reprint-xhtml');
    this.enumControllerApi.getPaperTypes$2().subscribe({
      next: (value) => { this.paperTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paperTypes~2 items', error); },
    });
  }

  protected navigateToCancelCollectingCentreBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: billSearch.navigateToCancelCollectingCentreBill
    // business logic not yet extracted for navigateToCancelCollectingCentreBill — see eir::uir's module docs
    console.warn("navigateToCancelCollectingCentreBill: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/collecting_centre/bill_reprint.xhtml)
    this.submitting.set(false);
  }

  protected navigateToRefundCollectingCentreBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: billSearch.navigateToRefundCollectingCentreBill
    // business logic not yet extracted for navigateToRefundCollectingCentreBill — see eir::uir's module docs
    console.warn("navigateToRefundCollectingCentreBill: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/collecting_centre/bill_reprint.xhtml)
    this.submitting.set(false);
  }

  protected clear(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: billReturnController.clear
    // business logic not yet extracted for clear — see eir::uir's module docs
    console.warn("clear: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToReturnCCBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: billReturnController.navigateToReturnCCBill
    // business logic not yet extracted for navigateToReturnCCBill — see eir::uir's module docs
    console.warn("navigateToReturnCCBill: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/collecting_centre/bill_reprint.xhtml)
    // TODO(nav): outcome "/collecting_centre/bill_return?faces-redirect=true" -> /collecting-centre-bill-return; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/collecting_centre/bill_reprint.xhtml)
    this.submitting.set(false);
  }

  protected cancellAll(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: billController.cancellAll
    // business logic not yet extracted for cancellAll — see eir::uir's module docs
    console.warn("cancellAll: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToSearchPatients(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: opdBillController.navigateToSearchPatients
    // business logic not yet extracted for navigateToSearchPatients — see eir::uir's module docs
    console.warn("navigateToSearchPatients: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /opd-patient-search; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/collecting_centre/bill_reprint.xhtml)
    this.submitting.set(false);
  }

  protected navigateToOpdPatientProfile(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/collecting_centre/bill_reprint.xhtml)
    this.patientControllerApi.navigateToOpdPatientProfile().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToOpdPatientProfile', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToSearchOpdBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: opdBillController.navigateToSearchOpdBills
    // business logic not yet extracted for navigateToSearchOpdBills — see eir::uir's module docs
    console.warn("navigateToSearchOpdBills: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /opd-bill-search; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/collecting_centre/bill_reprint.xhtml)
    this.submitting.set(false);
  }
}
