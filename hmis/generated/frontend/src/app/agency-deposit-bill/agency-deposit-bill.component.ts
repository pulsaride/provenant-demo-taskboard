import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { AgentAndCcPaymentControllerApi } from '../api/agent-and-cc-payment-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';

@Component({
  selector: 'app-agency-deposit-bill',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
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
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:content -->
      <button type="button" (click)="agencyPaymentRecieveSettleBill()" [disabled]="submitting()">Settle</button>
      <button type="button" (click)="prepareNewBill()" [disabled]="submitting()">New Bill</button>
      <label>Agency</label>
      <!-- TODO(widget): p:autoComplete bound to fromInstitution not emitted: widget_attributes_unsupported (maxResults) -->
      <label>Payment</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentMethod" formControlName="paymentMethod">
        <option [ngValue]="null">Payment Method</option>
        @for (item of paymentMethodsforAgencyManagementOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to paymentMethod not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="netTotal" type="text" formControlName="netTotal" />
      <!-- TODO(widget-attributes): attributes bound to netTotal not reproduced: autocomplete -->
      <label>Description</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="comment" formControlName="comment" class="w-100"></textarea>
      <button type="button" (click)="prepareNewBill()" [disabled]="submitting()">New Bill</button>
      <!-- TODO(f:ajax event=itemSelect process=creditCom) bound to agentAndCcPaymentController.current.fromInstitution: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change process=&#64;this update=paymentDetails) bound to paymentMethod: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class AgencyDepositBillComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsforAgencyManagementOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    netTotal: [0],
    comment: [''],
  });


  protected agentAndCcPaymentController: { comment: string | null } = { comment: null };

  protected enumController: { paymentMethodsforAgencyManagement: Record<string, string>[] } = { paymentMethodsforAgencyManagement: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly agentAndCcPaymentControllerApi: AgentAndCcPaymentControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/agency_management/agency_deposit_bill.xhtml@8449)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.enumControllerApi.getPaymentMethodsforAgencyManagement().subscribe({
      next: (value) => { this.enumController.paymentMethodsforAgencyManagement = value;  },
      error: (error: unknown) => { console.error('enumController.paymentMethodsforAgencyManagement', error); },
    });
    this.agentAndCcPaymentControllerApi.getComment().subscribe({
      next: (value) => { this.agentAndCcPaymentController.comment = value; if (value != null) { this.form.patchValue({ comment: value }); } },
      error: (error: unknown) => { console.error('agentAndCcPaymentController.comment', error); },
    });
    this.enumControllerApi.getPaymentMethodsforAgencyManagement().subscribe({
      next: (value) => { this.paymentMethodsforAgencyManagementOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsforAgencyManagement items', error); },
    });
  }

  protected agencyPaymentRecieveSettleBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: agentAndCcPaymentController.agencyPaymentRecieveSettleBill
    // business logic not yet extracted for agencyPaymentRecieveSettleBill — see eir::uir's module docs
    console.warn("agencyPaymentRecieveSettleBill: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected prepareNewBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: agentAndCcPaymentController.prepareNewBill
    // business logic not yet extracted for prepareNewBill — see eir::uir's module docs
    console.warn("prepareNewBill: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/agency_management/agency_deposit_bill.xhtml)
    this.submitting.set(false);
  }
}
