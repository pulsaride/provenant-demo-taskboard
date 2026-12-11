import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { ItemControllerApi } from '../api/item-controller.api';
import { SearchControllerApi } from '../api/search-controller.api';

@Component({
  selector: 'app-professional-payments-opd-search-professional-payment-due-1',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createDueFeeTableAndPaidFeeTable()" data-legacy-body>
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
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1520') && gates.gate('g1530')) {
        <div class="ui-panel">
          <div class="ui-panel-titlebar"><span class="ui-panel-title">OPD Doctor Payments And Due</span></div>
          <div class="ui-panel-content">
            <!-- TODO(ui_text): layout_attributes_unsupported:class -->
            <label>From Date</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="fromDate" type="text" formControlName="fromDate" />
            <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, inputStyleClass, navigator, pattern -->
            <label>To Date</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="toDate" type="text" formControlName="toDate" />
            <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, inputStyleClass, navigator, pattern -->
            <label>Speciality</label>
            <!-- TODO(widget): p:autoComplete bound to speciality not emitted: entity_converter_not_proven:source_shape -->
            <label>Doctor Name</label>
            <!-- TODO(widget): p:autoComplete bound to staff not emitted: entity_converter_not_proven:source_shape -->
            <label>Service Name</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="item" type="text" autocomplete="off" [value]="label_item()" (input)="suggest_item($any($event.target).value)" (blur)="blur_item()" />
      <ul role="listbox" [hidden]="suggestions_item().length === 0">@for (suggestion of suggestions_item(); track suggestion['value']) {<li role="option" (mousedown)="pick_item(suggestion)">{{ suggestion['label'] }}</li>}</ul>
            <!-- TODO(widget-attributes): attributes bound to item not reproduced: autocomplete_columns_not_carried, class, inputStyleClass, widgetVar -->
            <!-- TODO(ui_text): static_text_not_carried:inside_component -->
            <!-- TODO(ui_text): layout_attributes_unsupported:class -->
            <button type="submit" [disabled]="submitting()">Process</button>
            <!-- TODO(ui_text): command_text_not_carried -->
            <!-- TODO(ui_text): command_text_not_carried -->
            <br>
            <br>
            <div class="ui-panel noBorder summeryBorder">
              <div class="ui-panel-content">
                <!-- TODO(ui_text): layout_id_not_carried -->
                <div class="ui-panel">
                  <div class="ui-panel-titlebar"><span class="ui-panel-title">OPD Doctor Payments And Due</span></div>
                  <div class="ui-panel-content">
      <!-- TODO(widget): p:dataTable bound to searchController.billFees not emitted: table_attributes_unsupported (column:facet:No, column:headerText) -->
                  </div>
                </div>
                <div class="ui-panel">
                  <div class="ui-panel-content">
      <!-- TODO(widget): p:dataTable bound to searchController.billFeesDone not emitted: table_attributes_unsupported (column:facet:No, column:headerText) -->
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      }
    </form>
  `,
})
export class ProfessionalPaymentsOpdSearchProfessionalPaymentDue1Component implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    item: [''],
  });


  protected searchController: { fromDate: string | null; toDate: string | null; dueTotal: number | null; doneTotal: number | null } = { fromDate: null, toDate: null, dueTotal: null, doneTotal: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly itemControllerApi: ItemControllerApi,
    private readonly searchControllerApi: SearchControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/opd/professional_payments/opd_search_professional_payment_due_1.xhtml@4077)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-opd-professional-payments-opd-search-professional-payment-due-1-xhtml');
    this.searchControllerApi.getFromDate().subscribe({
      next: (value) => { this.searchController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('searchController.fromDate', error); },
    });
    this.searchControllerApi.getToDate().subscribe({
      next: (value) => { this.searchController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('searchController.toDate', error); },
    });
    this.searchControllerApi.getDueTotal().subscribe({
      next: (value) => { this.searchController.dueTotal = value;  },
      error: (error: unknown) => { console.error('searchController.dueTotal', error); },
    });
    this.searchControllerApi.getDoneTotal().subscribe({
      next: (value) => { this.searchController.doneTotal = value;  },
      error: (error: unknown) => { console.error('searchController.doneTotal', error); },
    });
  }

  protected createDueFeeTableAndPaidFeeTable(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_annotation_unproven: searchController.createDueFeeTableAndPaidFeeTable
    // business logic not yet extracted for createDueFeeTableAndPaidFeeTable — see eir::uir's module docs
    console.warn("createDueFeeTableAndPaidFeeTable: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected readonly suggestions_item = signal<readonly Record<string, string>[]>([]);
  protected readonly label_item = signal<string>('');

  protected suggest_item(text: string): void {
    this.label_item.set(text);
    this.form.get('item')?.setValue('');
    if (text.length < 1) {
      this.suggestions_item.set([]);
      return;
    }
    this.itemControllerApi.getCompleteOpdItemsByNamesAndCode({ query: text }).subscribe({
      next: (list) => this.suggestions_item.set(list ?? []),
      error: (error: unknown) => console.error('completeOpdItemsByNamesAndCode', error),
    });
  }

  protected pick_item(suggestion: Record<string, string>): void {
    this.label_item.set(suggestion['label']);
    this.form.get('item')?.setValue(suggestion['value']);
    this.suggestions_item.set([]);
  }

  protected blur_item(): void {
    this.suggestions_item.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('item')?.value === '') {
      this.label_item.set('');
    }
  }
}
