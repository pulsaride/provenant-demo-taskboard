import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-bill',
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
      <input id="deptId" type="text" formControlName="deptId" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to deptId not reproduced: autocomplete -->
      <button type="button" class="ui-button-primary w-100" (click)="searchByDeptId()" [disabled]="submitting()">Search by Dept ID</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="id" type="text" formControlName="id" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to id not reproduced: autocomplete -->
      <button type="button" class="ui-button-primary w-100" (click)="searchById()" [disabled]="submitting()">Search by Bill ID</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="bhtNo" type="text" formControlName="bhtNo" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to bhtNo not reproduced: autocomplete -->
      <button type="button" class="ui-button-primary w-100" (click)="searchByBhtNumber()" [disabled]="submitting()">Search by BHT No</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="insId" type="text" formControlName="insId" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to insId not reproduced: autocomplete -->
      <button type="button" class="ui-button-primary w-100" (click)="searchByInsId()" [disabled]="submitting()">Search by Ins ID</button>
      <button type="button" class="ui-button-primary w-100" (click)="createSearchBill()" [disabled]="submitting()">Search</button>
      <!-- TODO(widget): p:dataTable bound to searchController.bills not emitted: table_attributes_unsupported (column:sortBy) -->
    </form>
  `,
})
export class SearchBillComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    deptId: [''],
    id: [0],
    bhtNo: [''],
    insId: [''],
  });


  constructor(private readonly fb: FormBuilder) {}
  // TODO(nav): outcome null -> no navigation, the page is shown again; action method navigateToReversePharmacyDirectIssueToInpatientsById(path): argument binding unproven, no call emitted (source: src/main/webapp/dataAdmin/search_bill.xhtml)
  // TODO(nav): outcome "/dataAdmin/pharmacy_bill_reverse_bht?faces-redirect=true" -> /pharmacy-bill-reverse-bht; action method navigateToReversePharmacyDirectIssueToInpatientsById(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/dataAdmin/search_bill.xhtml)

  protected searchByDeptId(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: field toDepartment: entity_relation: searchController.searchByDeptId
    // business logic not yet extracted for searchByDeptId — see eir::uir's module docs
    console.warn("searchByDeptId: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected searchById(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: field toDepartment: entity_relation: searchController.searchById
    // business logic not yet extracted for searchById — see eir::uir's module docs
    console.warn("searchById: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected searchByBhtNumber(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: field toDepartment: entity_relation: searchController.searchByBhtNumber
    // business logic not yet extracted for searchByBhtNumber — see eir::uir's module docs
    console.warn("searchByBhtNumber: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected searchByInsId(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: field toDepartment: entity_relation: searchController.searchByInsId
    // business logic not yet extracted for searchByInsId — see eir::uir's module docs
    console.warn("searchByInsId: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createSearchBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: field toDepartment: entity_relation: searchController.createSearchBill
    // business logic not yet extracted for createSearchBill — see eir::uir's module docs
    console.warn("createSearchBill: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
