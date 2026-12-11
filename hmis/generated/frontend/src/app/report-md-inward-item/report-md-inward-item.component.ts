import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { CategoryControllerApi } from '../api/category-controller.api';
import { MdInwardReportControllerApi } from '../api/md-inward-report-controller.api';
import { PaymentMethod } from '../api/models';

@Component({
  selector: 'app-report-md-inward-item',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="processInpatientServiceSummary()" data-legacy-body>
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
      <select id="dateFilterType" formControlName="dateFilterType" (change)="ajax_dateFilterType_change()">
        <option value="SERVICE_ADDED">Service Added Date</option>
        <option value="ADMITTED">Admitted Date</option>
        <option value="DISCHARGED">Discharged Date</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to dateFilterType not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, inputStyleClass, navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, inputStyleClass, navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="admissionType" formControlName="admissionType" (change)="ajax_admissionType_change()">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to admissionType not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentMethod" formControlName="paymentMethod" (change)="ajax_paymentMethod_change()">
        <option [ngValue]="null">All Payment Methods</option>
        @for (item of paymentMethodsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to paymentMethod not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="institution" formControlName="institution" (change)="ajax_institution_change()">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        @for (item of itemsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: autoWidth, class, filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="site" formControlName="site" (change)="ajax_site_change()">
        <option [ngValue]="null">All Sites</option>
        @for (item of sitesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to site not reproduced: class, filter -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="dept" formControlName="dept" (change)="ajax_dept_change()">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        @for (item of itemsOptions2(); track $index) {
          <option [ngValue]="item">{{ item.name }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to dept not reproduced: autoWidth, class, filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="category" type="text" autocomplete="off" [value]="label_category()" (input)="suggest_category($any($event.target).value)" (blur)="blur_category()" />
      <ul role="listbox" [hidden]="suggestions_category().length === 0">@for (suggestion of suggestions_category(); track suggestion['value']) {<li role="option" (mousedown)="pick_category(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(widget-attributes): attributes bound to category not reproduced: autocomplete_columns_not_carried, class, inputStyleClass -->
      <!-- TODO(widget): p:autoComplete bound to item not emitted: entity_converter_not_proven:source_shape -->
      <button type="submit" [disabled]="submitting()">Process</button>
      <button type="submit" [disabled]="submitting()">Download Excel </button>
      <!-- TODO(widget): p:dataTable bound to mdInwardReportController.itemWithFees not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to mdInwardReportController.itemWithFees not emitted: endpoint_not_available -->
      <span>{{ displayValues.itemHospitalTotal }}</span>
      <span>{{ displayValues.itemProfessionalTotal }}</span>
      <!-- TODO(f:ajax event=dateSelect listener=#&#123;mdInwardReportController.makeBillNull&#125; process=&#64;this toDate update=tbl) bound to fromDate: ajax_process_search_expression:&#64;this toDate -->
      <!-- TODO(f:ajax event=dateSelect listener=#&#123;mdInwardReportController.makeBillNull&#125; process=&#64;this fromDate update=tbl) bound to toDate: ajax_process_search_expression:&#64;this fromDate -->
      <!-- TODO(p:ajax event=itemSelect process=acIx ct update=&#64;all) bound to mdInwardReportController.item: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=focus process=ct) bound to mdInwardReportController.item: ajax_owner_not_emitted -->
    </form>
  `,
})
export class ReportMdInwardItemComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly itemsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly sitesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Department>); not extracted yet
  protected readonly itemsOptions2 = signal<ReadonlyArray<{ name: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { itemHospitalTotal: number; itemProfessionalTotal: number } = { itemHospitalTotal: 0, itemProfessionalTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    dateFilterType: [''],
    fromDate: [null as string | null],
    toDate: [null as string | null],
    admissionType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    site: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    dept: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    category: [''],
  });


  protected mdInwardReportController: { dateFilterType: string | null; fromDate: string | null; toDate: string | null; paymentMethod: PaymentMethod | null; paymentMethods: Record<string, string>[] } = { dateFilterType: null, fromDate: null, toDate: null, paymentMethod: null, paymentMethods: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly categoryControllerApi: CategoryControllerApi,
    private readonly mdInwardReportControllerApi: MdInwardReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.mdInwardReportControllerApi.getDateFilterType().subscribe({
      next: (value) => { this.mdInwardReportController.dateFilterType = value; if (value != null) { this.form.patchValue({ dateFilterType: value }); } },
      error: (error: unknown) => { console.error('mdInwardReportController.dateFilterType', error); },
    });
    this.mdInwardReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.mdInwardReportController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('mdInwardReportController.fromDate', error); },
    });
    this.mdInwardReportControllerApi.getToDate().subscribe({
      next: (value) => { this.mdInwardReportController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('mdInwardReportController.toDate', error); },
    });
    this.mdInwardReportControllerApi.getPaymentMethod().subscribe({
      next: (value) => { this.mdInwardReportController.paymentMethod = value;  },
      error: (error: unknown) => { console.error('mdInwardReportController.paymentMethod', error); },
    });
    this.mdInwardReportControllerApi.getPaymentMethods().subscribe({
      next: (value) => { this.mdInwardReportController.paymentMethods = value;  },
      error: (error: unknown) => { console.error('mdInwardReportController.paymentMethods', error); },
    });
    this.mdInwardReportControllerApi.getPaymentMethods().subscribe({
      next: (value) => { this.paymentMethodsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('mdInwardReportController.paymentMethods items', error); },
    });
  }

  protected processInpatientServiceSummary(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: mdInwardReportController.processInpatientServiceSummary
    // business logic not yet extracted for processInpatientServiceSummary — see eir::uir's module docs
    console.warn("processInpatientServiceSummary: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_dateFilterType_change(): void {
    if (this.form.controls['dateFilterType'].invalid) {
      this.form.controls['dateFilterType'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_not_available for mdInwardReportController.makeBillNull
  }

  protected ajax_admissionType_change(): void {
    if (this.form.controls['admissionType'].invalid) {
      this.form.controls['admissionType'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_not_available for mdInwardReportController.makeBillNull
  }

  protected ajax_paymentMethod_change(): void {
    if (this.form.controls['paymentMethod'].invalid) {
      this.form.controls['paymentMethod'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_not_available for mdInwardReportController.makeBillNull
  }

  protected ajax_institution_change(): void {
    if (this.form.controls['institution'].invalid) {
      this.form.controls['institution'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_not_available for mdInwardReportController.makeBillNull
  }

  protected ajax_site_change(): void {
    if (this.form.controls['site'].invalid) {
      this.form.controls['site'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_not_available for mdInwardReportController.makeBillNull
  }

  protected ajax_dept_change(): void {
    if (this.form.controls['dept'].invalid) {
      this.form.controls['dept'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_not_available for mdInwardReportController.makeBillNull
  }

  protected readonly suggestions_category = signal<readonly Record<string, string>[]>([]);
  protected readonly label_category = signal<string>('');

  protected suggest_category(text: string): void {
    this.label_category.set(text);
    this.form.get('category')?.setValue('');
    if (text.length < 1) {
      this.suggestions_category.set([]);
      return;
    }
    this.categoryControllerApi.getCompleteCategoryService({ query: text }).subscribe({
      next: (list) => this.suggestions_category.set(list ?? []),
      error: (error: unknown) => console.error('completeCategoryService', error),
    });
  }

  protected pick_category(suggestion: Record<string, string>): void {
    this.label_category.set(suggestion['label']);
    this.form.get('category')?.setValue(suggestion['value']);
    this.suggestions_category.set([]);
  }

  protected blur_category(): void {
    this.suggestions_category.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('category')?.value === '') {
      this.label_category.set('');
    }
  }
}
