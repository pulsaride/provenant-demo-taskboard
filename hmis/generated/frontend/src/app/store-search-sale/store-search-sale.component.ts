import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-store-search-sale',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(widget): p:dataTable bound to searchController.bills not emitted: endpoint_not_available -->
    </form>
  `,
})
export class StoreSearchSaleComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
  // TODO(nav): outcome "pharmacy_reprint_bill_sale" unresolved: target_view_not_captured (source: src/main/webapp/resources/store/search/sale.xhtml@773)
  // TODO(nav): outcome "pharmacy_reprint_bill_sale" unresolved: target_view_not_captured (source: src/main/webapp/resources/store/search/sale.xhtml@1131)
  // TODO(nav): outcome "pharmacy_reprint_bill_sale" unresolved: target_view_not_captured (source: src/main/webapp/resources/store/search/sale.xhtml@2481)
  // TODO(nav): outcome "pharmacy_reprint_bill_sale" unresolved: target_view_not_captured (source: src/main/webapp/resources/store/search/sale.xhtml@3685)
  // TODO(nav): outcome "pharmacy_reprint_bill_sale" unresolved: target_view_not_captured (source: src/main/webapp/resources/store/search/sale.xhtml@4103)
}
