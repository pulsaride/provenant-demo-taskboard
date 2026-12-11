import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-resources-store-search-pre-bill',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(widget): p:dataTable bound to searchController.bills not emitted: endpoint_not_available -->
    </form>
  `,
})
export class ResourcesStoreSearchPreBillComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
  // TODO(nav): outcome "store_reprint_bill_pre" unresolved: target_view_not_captured (source: src/main/webapp/resources/store/search/pre_bill.xhtml@772)
  // TODO(nav): outcome "store_reprint_bill_pre" unresolved: target_view_not_captured (source: src/main/webapp/resources/store/search/pre_bill.xhtml@1120)
  // TODO(nav): outcome "store_reprint_bill_pre" unresolved: target_view_not_captured (source: src/main/webapp/resources/store/search/pre_bill.xhtml@1472)
  // TODO(nav): outcome "store_reprint_bill_pre" unresolved: target_view_not_captured (source: src/main/webapp/resources/store/search/pre_bill.xhtml@2815)
  // TODO(nav): outcome "store_reprint_bill_pre" unresolved: target_view_not_captured (source: src/main/webapp/resources/store/search/pre_bill.xhtml@4014)
  // TODO(nav): outcome "store_reprint_bill_pre" unresolved: target_view_not_captured (source: src/main/webapp/resources/store/search/pre_bill.xhtml@4425)
}
