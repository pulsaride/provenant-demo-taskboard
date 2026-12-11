import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { CollectingCentreControllerApi } from '../api/collecting-centre-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { CollectingCentreControllerBillView } from '../api/models';

@Component({
  selector: 'app-pay-collecting-centre',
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
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="collectingCentre" type="text" formControlName="collectingCentre" />
      <!-- TODO(widget-attributes): attributes bound to collectingCentre not reproduced: autocomplete_columns_not_carried, class, inputStyleClass -->
      <button type="button" (click)="prepairColectingCentrePaymentDetails()" [disabled]="submitting()">To Pay</button>
      <label class="ui-outputlabel-info">Collecting Center</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="collectingCentre" type="text" formControlName="collectingCentre" />
      <!-- TODO(widget-attributes): attributes bound to collectingCentre not reproduced: autocomplete_columns_not_carried, class, inputStyleClass -->
      <label class="ui-outputlabel-info">Amount</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="netTotal" type="text" formControlName="netTotal" class="ui-inputtext-info" />
      <!-- TODO(widget-attributes): attributes bound to netTotal not reproduced: autocomplete, onfocus -->
      <label class="ui-outputlabel-info">Payment Method</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentMethod" formControlName="paymentMethod">
        <option [ngValue]="null">Select Payment Method</option>
        @for (item of paymentMethodsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <label class="ui-outputlabel-info">Description</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="comments" formControlName="comments" class="ui-inputtextarea-info" class="w-100"></textarea>
      <button type="button" (click)="navigateToPayToCollectingCentre()" [disabled]="submitting()">New Bill</button>
      <button type="button" (click)="settlePaymentBillToCollectingCentrePaymenMade()" [disabled]="submitting()">settlePaymentBillToCollectingCentrePaymenMade</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <button type="button" (click)="navigateToPayToCollectingCentre()" [disabled]="submitting()">New Bill</button>
      <!-- TODO(f:ajax event=itemSelect process=creditCom1) bound to collectingCentre: ajax_event_unsupported:itemSelect -->
      <!-- TODO(f:ajax event=itemSelect process=creditCom) bound to collectingCentre: ajax_event_unsupported:itemSelect -->
      <!-- TODO(p:commandButton class=ui-button-info event=action) bound to offset:8013: ajax_owner_not_emitted -->
    </form>
  `,
})
export class PayCollectingCentreComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    collectingCentre: [''],
    netTotal: [0],
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    comments: [''],
  });


  protected collectingCentreController: { bill: CollectingCentreControllerBillView | null } = { bill: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly collectingCentreControllerApi: CollectingCentreControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.collectingCentreControllerApi.getBill().subscribe({
      next: (value) => { this.collectingCentreController.bill = value;  },
      error: (error: unknown) => { console.error('collectingCentreController.bill', error); },
    });
    this.enumControllerApi.getPaymentMethods$1().subscribe({
      next: (value) => { this.paymentMethodsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paymentMethods~1 items', error); },
    });
  }

  protected prepairColectingCentrePaymentDetails(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: collectingCentreController.prepairColectingCentrePaymentDetails
    // business logic not yet extracted for prepairColectingCentrePaymentDetails — see eir::uir's module docs
    console.warn("prepairColectingCentrePaymentDetails: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToPayToCollectingCentre(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: collectingCentreController.navigateToPayToCollectingCentre
    // business logic not yet extracted for navigateToPayToCollectingCentre — see eir::uir's module docs
    console.warn("navigateToPayToCollectingCentre: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /pay-collecting-centre; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/collecting_centre/pay_collecting_centre.xhtml)
    this.submitting.set(false);
  }

  protected settlePaymentBillToCollectingCentrePaymenMade(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: collectingCentreController.settlePaymentBillToCollectingCentrePaymenMade
    // business logic not yet extracted for settlePaymentBillToCollectingCentrePaymenMade — see eir::uir's module docs
    console.warn("settlePaymentBillToCollectingCentrePaymenMade: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
