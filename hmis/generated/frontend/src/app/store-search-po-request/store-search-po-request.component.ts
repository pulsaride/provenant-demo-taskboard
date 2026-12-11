import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-store-search-po-request',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(widget): p:dataTable bound to searchController.bills not emitted: endpoint_not_available -->
    </form>
  `,
})
export class StoreSearchPoRequestComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
  // TODO(nav): outcome "store_reprint_order_request" unresolved: target_view_not_captured (source: src/main/webapp/resources/store/search/po_request.xhtml@802)
  // TODO(nav): outcome "store_reprint_order_request" unresolved: target_view_not_captured (source: src/main/webapp/resources/store/search/po_request.xhtml@1159)
  // TODO(nav): outcome "store_reprint_order_request" unresolved: target_view_not_captured (source: src/main/webapp/resources/store/search/po_request.xhtml@1538)
  // TODO(nav): outcome "store_reprint_order_request" unresolved: target_view_not_captured (source: src/main/webapp/resources/store/search/po_request.xhtml@1901)
  // TODO(nav): outcome "store_reprint_order_request" unresolved: target_view_not_captured (source: src/main/webapp/resources/store/search/po_request.xhtml@3252)
  // TODO(nav): outcome "store_reprint_order_request" unresolved: target_view_not_captured (source: src/main/webapp/resources/store/search/po_request.xhtml@4473)
  // TODO(nav): outcome "store_reprint_order_request" unresolved: target_view_not_captured (source: src/main/webapp/resources/store/search/po_request.xhtml@4917)
}
