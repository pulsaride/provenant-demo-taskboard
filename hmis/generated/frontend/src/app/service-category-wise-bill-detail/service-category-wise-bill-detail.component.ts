import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { CategoryControllerApi } from '../api/category-controller.api';
import { RoomCategoryControllerApi } from '../api/room-category-controller.api';
import { SearchControllerApi } from '../api/search-controller.api';

@Component({
  selector: 'app-service-category-wise-bill-detail',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createItemizedSalesReport()" data-legacy-body>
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
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, inputStyleClass, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, inputStyleClass, pattern -->
      <!-- TODO(widget): p:autoComplete bound to serviceDepartment not emitted: entity_converter_not_proven:force_selection_absent (maxResults) -->
      <!-- TODO(widget): p:autoComplete bound to billedDepartment not emitted: entity_converter_not_proven:force_selection_absent (maxResults) -->
      <!-- TODO(widget): p:selectBooleanButton bound to withProfessionalFee not emitted: widget_attributes_unsupported (offIcon, onIcon) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="category" type="text" autocomplete="off" [value]="label_category()" (input)="suggest_category($any($event.target).value)" (blur)="blur_category()" />
      <ul role="listbox" [hidden]="suggestions_category().length === 0">@for (suggestion of suggestions_category(); track suggestion['value']) {<li role="option" (mousedown)="pick_category(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(widget-attributes): attributes bound to category not reproduced: autocomplete_columns_not_carried, class, inputStyleClass, widgetVar -->
      <!-- TODO(widget): p:autoComplete bound to item not emitted: entity_converter_not_proven:force_selection_absent -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="visitType" formControlName="visitType">
        <option value="Any">Any</option>
        <option value="OP">Out Patients (OP)</option>
        <option value="IP">In Patients (IP)</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to visitType not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="methodType" formControlName="methodType">
        <option value="Any">Any</option>
        <option value="Credit">Credit</option>
        <option value="NonCredit">Non Credit</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to methodType not reproduced: class -->
      <button type="submit" [disabled]="submitting()">Process </button>
      <!-- TODO(widget): p:fileDownload bound to bundleAsPdf not emitted: widget_not_proven -->
      <!-- TODO(widget): output bound to searchController.bundle.reportTemplateRows not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to searchController.bundle.reportTemplateRows not emitted: table_attributes_unsupported (column:class, column:headerText, column:rendered) -->
      <!-- TODO(widget): p:dataTable bound to searchController.telephoneNumbers not emitted: repeat_source_unproven -->
      <!-- TODO(p:ajax event=itemSelect process=acCat update=gpItem) bound to category: ajax_event_unsupported:itemSelect -->
      <!-- TODO(p:commandLink class=mx-2 event=action) bound to searchController.navigateToOpdBillItemList: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandLink class=mx-2 event=action) bound to searchController.navigateToOpdBillItemList: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class ServiceCategoryWiseBillDetailComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    category: [''],
    visitType: [''],
    methodType: [''],
  });


  protected roomCategoryController: { items: Record<string, string>[] } = { items: [] };

  protected searchController: { fromDate: string | null; toDate: string | null; withProfessionalFee: boolean | null; visitType: string | null; methodType: string | null } = { fromDate: null, toDate: null, withProfessionalFee: null, visitType: null, methodType: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly categoryControllerApi: CategoryControllerApi,
    private readonly roomCategoryControllerApi: RoomCategoryControllerApi,
    private readonly searchControllerApi: SearchControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_non_literal_return; action method navigateToOpdBillItemList(path): argument binding unproven, no call emitted (source: src/main/webapp/reports/financialReports/service_category_wise_bill_detail.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.searchControllerApi.getFromDate().subscribe({
      next: (value) => { this.searchController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('searchController.fromDate', error); },
    });
    this.searchControllerApi.getToDate().subscribe({
      next: (value) => { this.searchController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('searchController.toDate', error); },
    });
    this.roomCategoryControllerApi.getItems().subscribe({
      next: (value) => { this.roomCategoryController.items = value;  },
      error: (error: unknown) => { console.error('roomCategoryController.items', error); },
    });
    this.searchControllerApi.getWithProfessionalFee().subscribe({
      next: (value) => { this.searchController.withProfessionalFee = value; /* TODO(read): scalar_control_not_proven: searchController.withProfessionalFee */ },
      error: (error: unknown) => { console.error('searchController.withProfessionalFee', error); },
    });
    this.searchControllerApi.getVisitType().subscribe({
      next: (value) => { this.searchController.visitType = value; if (value != null) { this.form.patchValue({ visitType: value }); } },
      error: (error: unknown) => { console.error('searchController.visitType', error); },
    });
    this.searchControllerApi.getMethodType().subscribe({
      next: (value) => { this.searchController.methodType = value; if (value != null) { this.form.patchValue({ methodType: value }); } },
      error: (error: unknown) => { console.error('searchController.methodType', error); },
    });
  }

  protected createItemizedSalesReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: searchController.createItemizedSalesReport
    // business logic not yet extracted for createItemizedSalesReport — see eir::uir's module docs
    console.warn("createItemizedSalesReport: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected readonly suggestions_category = signal<readonly Record<string, string>[]>([]);
  protected readonly label_category = signal<string>('');

  protected suggest_category(text: string): void {
    this.label_category.set(text);
    this.form.get('category')?.setValue('');
    if (text.length < 3) {
      this.suggestions_category.set([]);
      return;
    }
    this.categoryControllerApi.getCompleteCategory({ query: text }).subscribe({
      next: (list) => this.suggestions_category.set(list ?? []),
      error: (error: unknown) => console.error('completeCategory', error),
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
