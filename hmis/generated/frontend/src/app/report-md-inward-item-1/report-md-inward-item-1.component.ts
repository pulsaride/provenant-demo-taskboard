import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { CategoryControllerApi } from '../api/category-controller.api';
import { MdInwardReportControllerApi } from '../api/md-inward-report-controller.api';
import { PaymentMethod } from '../api/models';

@Component({
  selector: 'app-report-md-inward-item-1',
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
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, navigator, pattern -->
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
      <!-- TODO(widget): p:autoComplete bound to institution not emitted: entity_converter_not_proven:force_selection_absent -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="site" formControlName="site" (change)="ajax_site_change()">
        <option [ngValue]="null">All Sites</option>
        @for (item of sitesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to site not reproduced: class, filter -->
      <!-- TODO(widget): p:autoComplete bound to dept not emitted: entity_converter_not_proven:source_shape -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="category" type="text" autocomplete="off" [value]="label_category()" (input)="suggest_category($any($event.target).value)" (blur)="blur_category()" />
      <ul role="listbox" [hidden]="suggestions_category().length === 0">@for (suggestion of suggestions_category(); track suggestion['value']) {<li role="option" (mousedown)="pick_category(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(widget-attributes): attributes bound to category not reproduced: autocomplete_columns_not_carried, class -->
      <!-- TODO(widget): p:autoComplete bound to item not emitted: entity_converter_not_proven:source_shape -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="showCreatedDate" type="checkbox" formControlName="showCreatedDate" />
      <label for="showCreatedDate">Show Created Date</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="showDischargeDate" type="checkbox" formControlName="showDischargeDate" />
      <label for="showDischargeDate">Show Discharge Date</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="showServiceDate" type="checkbox" formControlName="showServiceDate" />
      <label for="showServiceDate">Show Service Date</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="showDepartment" type="checkbox" formControlName="showDepartment" />
      <label for="showDepartment">Show Department</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="showCategory" type="checkbox" formControlName="showCategory" />
      <label for="showCategory">Show Category</label>
      <button type="button" (click)="createItemWithFeeByAddedDate1()" [disabled]="submitting()">Process by Bill Created Date</button>
      <button type="button" (click)="createItemWithFeeByDischargeDate1()" [disabled]="submitting()">Process by Discharge Date</button>
      <button type="button" (click)="createItemWithFeeByAddedDate2()" [disabled]="submitting()">Process by Added Date</button>
      <button type="button" (click)="createItemWithFeeByAddedDate1()" [disabled]="submitting()">Excel by Added Date </button>
      <button type="button" (click)="createItemWithFeeByDischargeDate1()" [disabled]="submitting()">Excel by Discharge Date </button>
      <button type="button" (click)="createItemWithFeeByAddedDate2()" [disabled]="submitting()">Excel by Created Date </button>
      <!-- TODO(widget): p:dataTable bound to mdInwardReportController.billfees not emitted: table_attributes_unsupported (column:headerText, column:rendered, column:sortBy) -->
      <!-- TODO(f:ajax event=dateSelect listener=#&#123;mdInwardReportController.makeBillNull&#125; process=&#64;this toDate update=tbl) bound to fromDate: ajax_process_search_expression:&#64;this toDate -->
      <!-- TODO(f:ajax event=dateSelect listener=#&#123;mdInwardReportController.makeBillNull&#125; process=&#64;this fromDate update=tbl) bound to toDate: ajax_process_search_expression:&#64;this fromDate -->
      <!-- TODO(p:ajax event=itemSelect process=acIx ct update=&#64;all) bound to mdInwardReportController.item: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=focus process=ct) bound to mdInwardReportController.item: ajax_owner_not_emitted -->
    </form>
  `,
})
export class ReportMdInwardItem1Component implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly sitesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    admissionType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    site: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    category: [''],
    showCreatedDate: [false],
    showDischargeDate: [false],
    showServiceDate: [false],
    showDepartment: [false],
    showCategory: [false],
  });


  protected mdInwardReportController: { fromDate: string | null; toDate: string | null; paymentMethod: PaymentMethod | null; paymentMethods: Record<string, string>[]; showCreatedDate: boolean | null; showDischargeDate: boolean | null; showServiceDate: boolean | null; showDepartment: boolean | null; showCategory: boolean | null; total: number | null } = { fromDate: null, toDate: null, paymentMethod: null, paymentMethods: [], showCreatedDate: null, showDischargeDate: null, showServiceDate: null, showDepartment: null, showCategory: null, total: null };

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
    this.mdInwardReportControllerApi.getShowCreatedDate().subscribe({
      next: (value) => { this.mdInwardReportController.showCreatedDate = value; /* TODO(read): scalar_control_not_proven: mdInwardReportController.showCreatedDate */ },
      error: (error: unknown) => { console.error('mdInwardReportController.showCreatedDate', error); },
    });
    this.mdInwardReportControllerApi.getShowDischargeDate().subscribe({
      next: (value) => { this.mdInwardReportController.showDischargeDate = value; /* TODO(read): scalar_control_not_proven: mdInwardReportController.showDischargeDate */ },
      error: (error: unknown) => { console.error('mdInwardReportController.showDischargeDate', error); },
    });
    this.mdInwardReportControllerApi.getShowServiceDate().subscribe({
      next: (value) => { this.mdInwardReportController.showServiceDate = value; /* TODO(read): scalar_control_not_proven: mdInwardReportController.showServiceDate */ },
      error: (error: unknown) => { console.error('mdInwardReportController.showServiceDate', error); },
    });
    this.mdInwardReportControllerApi.getShowDepartment().subscribe({
      next: (value) => { this.mdInwardReportController.showDepartment = value; /* TODO(read): scalar_control_not_proven: mdInwardReportController.showDepartment */ },
      error: (error: unknown) => { console.error('mdInwardReportController.showDepartment', error); },
    });
    this.mdInwardReportControllerApi.getShowCategory().subscribe({
      next: (value) => { this.mdInwardReportController.showCategory = value; /* TODO(read): scalar_control_not_proven: mdInwardReportController.showCategory */ },
      error: (error: unknown) => { console.error('mdInwardReportController.showCategory', error); },
    });
    this.mdInwardReportControllerApi.getTotal().subscribe({
      next: (value) => { this.mdInwardReportController.total = value;  },
      error: (error: unknown) => { console.error('mdInwardReportController.total', error); },
    });
    this.mdInwardReportControllerApi.getPaymentMethods().subscribe({
      next: (value) => { this.paymentMethodsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('mdInwardReportController.paymentMethods items', error); },
    });
  }

  protected createItemWithFeeByAddedDate1(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: mdInwardReportController.createItemWithFeeByAddedDate1
    // business logic not yet extracted for createItemWithFeeByAddedDate1 — see eir::uir's module docs
    console.warn("createItemWithFeeByAddedDate1: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createItemWithFeeByDischargeDate1(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: mdInwardReportController.createItemWithFeeByDischargeDate1
    // business logic not yet extracted for createItemWithFeeByDischargeDate1 — see eir::uir's module docs
    console.warn("createItemWithFeeByDischargeDate1: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createItemWithFeeByAddedDate2(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: mdInwardReportController.createItemWithFeeByAddedDate2
    // business logic not yet extracted for createItemWithFeeByAddedDate2 — see eir::uir's module docs
    console.warn("createItemWithFeeByAddedDate2: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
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

  protected ajax_site_change(): void {
    if (this.form.controls['site'].invalid) {
      this.form.controls['site'].markAsTouched();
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
