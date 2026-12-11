import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ItemsDistributorsControllerApi } from '../api/items-distributors-controller.api';
import { ItemsDistributorsControllerSearchKeywordView } from '../api/models';

@Component({
  selector: 'app-pharmacy-item-by-distributor',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createItemDistributorTable()" data-legacy-body>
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
      <button type="submit" [disabled]="submitting()">Search</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="institution" type="text" formControlName="institution" />
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="itemName" type="text" formControlName="itemName" />
      <!-- TODO(widget-attributes): attributes bound to itemName not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="code" type="text" formControlName="code" />
      <!-- TODO(widget-attributes): attributes bound to code not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="category" type="text" formControlName="category" />
      <!-- TODO(widget-attributes): attributes bound to category not reproduced: autocomplete -->
      <!-- TODO(widget): p:dataTable bound to itemsDistributorsController.searchItems not emitted: endpoint_not_available -->
    </form>
  `,
})
export class PharmacyItemByDistributorComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    institution: [''],
    itemName: [''],
    code: [''],
    category: [''],
  });


  protected itemsDistributorsController: { searchKeyword: ItemsDistributorsControllerSearchKeywordView | null } = { searchKeyword: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly itemsDistributorsControllerApi: ItemsDistributorsControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.itemsDistributorsControllerApi.getSearchKeyword().subscribe({
      next: (value) => { this.itemsDistributorsController.searchKeyword = value; if (value) { this.form.patchValue(value as unknown as typeof this.form.value); } },
      error: (error: unknown) => { console.error('itemsDistributorsController.searchKeyword', error); },
    });
  }

  protected createItemDistributorTable(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: field toDepartment: entity_relation: itemsDistributorsController.createItemDistributorTable
    // business logic not yet extracted for createItemDistributorTable — see eir::uir's module docs
    console.warn("createItemDistributorTable: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
