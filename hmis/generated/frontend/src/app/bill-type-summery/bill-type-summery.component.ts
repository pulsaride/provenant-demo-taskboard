import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { BillSearchApi } from '../api/bill-search.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { SessionControllerApi } from '../api/session-controller.api';
import { BillClassType, BillType } from '../api/models';

@Component({
  selector: 'app-bill-type-summery',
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
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, inputStyleClass, navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, inputStyleClass, navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="institution" formControlName="institution">
        <option [ngValue]="null">All Departments</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="department" formControlName="department">
        <option [ngValue]="null">All Departments</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="billType" formControlName="billType">
        <option [ngValue]="null">All Types</option>
        @for (item of billTypesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to billType not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="billClassType" formControlName="billClassType">
        <option [ngValue]="null">All Types</option>
        <!-- TODO(options): not emitted: enum_options_not_proven:item_value_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to billClassType not reproduced: class -->
      <!-- TODO(widget): p:autoComplete bound to user not emitted: entity_converter_not_proven:source_shape -->
      <button type="button" (click)="processCashierBillSummery()" [disabled]="submitting()">Process </button>
      <button type="button" (click)="clearSearchFIelds()" [disabled]="submitting()">Clear </button>
      <!-- TODO(widget): p:dataTable bound to billSearch.billSummeries not emitted: table_attributes_unsupported (column:sortBy) -->
      <!-- TODO(f:ajax event=dateSelect process=tblBills  cmbUser update=tblBills toDate fromDate) bound to fromDate: ajax_process_target_unresolved:tblBills -->
      <!-- TODO(f:ajax event=dateSelect process=tblBills cmbUser update=tblBills toDate fromDate) bound to toDate: ajax_process_target_unresolved:tblBills -->
    </form>
  `,
})
export class BillTypeSummeryComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly billTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    billType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    billClassType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected billSearch: { fromDate: string | null; toDate: string | null; billType: BillType | null; billClassType: BillClassType | null } = { fromDate: null, toDate: null, billType: null, billClassType: null };

  protected enumController: { billClassTypes: Record<string, string>[] } = { billClassTypes: [] };

  protected sessionController: { loggableDepartments: Record<string, string>[] } = { loggableDepartments: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
    private readonly billSearchApi: BillSearchApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly sessionControllerApi: SessionControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.billSearchApi.getFromDate().subscribe({
      next: (value) => { this.billSearch.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('billSearch.fromDate', error); },
    });
    this.billSearchApi.getToDate().subscribe({
      next: (value) => { this.billSearch.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('billSearch.toDate', error); },
    });
    this.sessionControllerApi.getLoggableDepartments().subscribe({
      next: (value) => { this.sessionController.loggableDepartments = value;  },
      error: (error: unknown) => { console.error('sessionController.loggableDepartments', error); },
    });
    this.billSearchApi.getBillType().subscribe({
      next: (value) => { this.billSearch.billType = value;  },
      error: (error: unknown) => { console.error('billSearch.billType', error); },
    });
    this.billSearchApi.getBillClassType().subscribe({
      next: (value) => { this.billSearch.billClassType = value;  },
      error: (error: unknown) => { console.error('billSearch.billClassType', error); },
    });
    this.enumControllerApi.getBillClassTypes().subscribe({
      next: (value) => { this.enumController.billClassTypes = value;  },
      error: (error: unknown) => { console.error('enumController.billClassTypes', error); },
    });
    this.enumControllerApi.getBillTypes$1().subscribe({
      next: (value) => { this.billTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.billTypes~1 items', error); },
    });
  }

  protected processCashierBillSummery(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: billSearch.processCashierBillSummery
    // business logic not yet extracted for processCashierBillSummery — see eir::uir's module docs
    console.warn("processCashierBillSummery: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected clearSearchFIelds(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: billSearch.clearSearchFIelds
    // business logic not yet extracted for clearSearchFIelds — see eir::uir's module docs
    console.warn("clearSearchFIelds: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
