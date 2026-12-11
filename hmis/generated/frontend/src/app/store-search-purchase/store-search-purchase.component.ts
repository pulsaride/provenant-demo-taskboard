import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-store-search-purchase',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(widget): p:dataTable bound to searchController.bills not emitted: endpoint_not_available -->
    </form>
  `,
})
export class StoreSearchPurchaseComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
  // TODO(nav): outcome "store_reprint_purchase" unresolved: target_view_not_captured (source: src/main/webapp/resources/store/search/purchase.xhtml@776)
  // TODO(nav): outcome "store_reprint_purchase" unresolved: target_view_not_captured (source: src/main/webapp/resources/store/search/purchase.xhtml@1126)
  // TODO(nav): outcome "store_reprint_purchase" unresolved: target_view_not_captured (source: src/main/webapp/resources/store/search/purchase.xhtml@2469)
  // TODO(nav): outcome "store_reprint_purchase" unresolved: target_view_not_captured (source: src/main/webapp/resources/store/search/purchase.xhtml@3669)
  // TODO(nav): outcome "store_reprint_purchase" unresolved: target_view_not_captured (source: src/main/webapp/resources/store/search/purchase.xhtml@4081)
}
