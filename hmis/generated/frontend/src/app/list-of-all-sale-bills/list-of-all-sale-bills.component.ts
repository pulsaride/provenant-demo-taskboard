import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { BillControllerApi } from '../api/bill-controller.api';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { BillType, PaymentMethod } from '../api/models';

@Component({
  selector: 'app-list-of-all-sale-bills',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="getPharmacySaleBills()" data-legacy-body>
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
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="institution" type="text" formControlName="institution" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="department" type="text" autocomplete="off" [value]="label_department()" (input)="suggest_department($any($event.target).value)" (blur)="blur_department()" />
      <ul role="listbox" [hidden]="suggestions_department().length === 0">@for (suggestion of suggestions_department(); track suggestion['value']) {<li role="option" (mousedown)="pick_department(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentMethod" formControlName="paymentMethod">
        <option [ngValue]="null">All</option>
        @for (item of paymentMethodsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="billType" formControlName="billType">
        <option [ngValue]="null">Retail + Wholesale</option>
        @for (item of pharmacySaleBillTypesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <button type="submit" [disabled]="submitting()">Fill </button>
      <!-- TODO(widget): p:dataTable bound to billController.bills not emitted: table_attributes_unsupported (column:rendered, column:sortBy, columnGroup, filteredValue, lazy) -->
    </form>
  `,
})
export class ListOfAllSaleBillsComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly pharmacySaleBillTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    institution: [''],
    department: [''],
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    billType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected billController: { fromDate: string | null; toDate: string | null; paymentMethod: PaymentMethod | null; billType: BillType | null; grosTotal: number | null; discount: number | null; netTotal: number | null } = { fromDate: null, toDate: null, paymentMethod: null, billType: null, grosTotal: null, discount: null, netTotal: null };

  protected enumController: { pharmacySaleBillTypes: Record<string, string>[] } = { pharmacySaleBillTypes: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly billControllerApi: BillControllerApi,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/pharmacy/list_of_all_sale_bills.xhtml@3730)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.billControllerApi.getFromDate().subscribe({
      next: (value) => { this.billController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('billController.fromDate', error); },
    });
    this.billControllerApi.getToDate().subscribe({
      next: (value) => { this.billController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('billController.toDate', error); },
    });
    this.billControllerApi.getPaymentMethod().subscribe({
      next: (value) => { this.billController.paymentMethod = value;  },
      error: (error: unknown) => { console.error('billController.paymentMethod', error); },
    });
    this.billControllerApi.getBillType().subscribe({
      next: (value) => { this.billController.billType = value;  },
      error: (error: unknown) => { console.error('billController.billType', error); },
    });
    this.enumControllerApi.getPharmacySaleBillTypes().subscribe({
      next: (value) => { this.enumController.pharmacySaleBillTypes = value;  },
      error: (error: unknown) => { console.error('enumController.pharmacySaleBillTypes', error); },
    });
    this.billControllerApi.getGrosTotal().subscribe({
      next: (value) => { this.billController.grosTotal = value;  },
      error: (error: unknown) => { console.error('billController.grosTotal', error); },
    });
    this.billControllerApi.getDiscount().subscribe({
      next: (value) => { this.billController.discount = value;  },
      error: (error: unknown) => { console.error('billController.discount', error); },
    });
    this.billControllerApi.getNetTotal().subscribe({
      next: (value) => { this.billController.netTotal = value;  },
      error: (error: unknown) => { console.error('billController.netTotal', error); },
    });
    this.enumControllerApi.getPaymentMethods$2().subscribe({
      next: (value) => { this.paymentMethodsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paymentMethods~2 items', error); },
    });
    this.enumControllerApi.getPharmacySaleBillTypes().subscribe({
      next: (value) => { this.pharmacySaleBillTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.pharmacySaleBillTypes items', error); },
    });
  }

  protected getPharmacySaleBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: billController.getPharmacySaleBills
    // business logic not yet extracted for getPharmacySaleBills — see eir::uir's module docs
    console.warn("getPharmacySaleBills: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected readonly suggestions_department = signal<readonly Record<string, string>[]>([]);
  protected readonly label_department = signal<string>('');

  protected suggest_department(text: string): void {
    this.label_department.set(text);
    this.form.get('department')?.setValue('');
    if (text.length < 1) {
      this.suggestions_department.set([]);
      return;
    }
    this.departmentControllerApi.getCompleteDept({ query: text }).subscribe({
      next: (list) => this.suggestions_department.set(list ?? []),
      error: (error: unknown) => console.error('completeDept', error),
    });
  }

  protected pick_department(suggestion: Record<string, string>): void {
    this.label_department.set(suggestion['label']);
    this.form.get('department')?.setValue(suggestion['value']);
    this.suggestions_department.set([]);
  }

  protected blur_department(): void {
    this.suggestions_department.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('department')?.value === '') {
      this.label_department.set('');
    }
  }
}
