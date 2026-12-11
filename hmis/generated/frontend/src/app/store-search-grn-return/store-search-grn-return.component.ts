import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-store-search-grn-return',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(widget): p:dataTable bound to searchController.bills not emitted: endpoint_not_available -->
    </form>
  `,
})
export class StoreSearchGrnReturnComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
  // TODO(nav): outcome "store_reprint_grn_return" unresolved: target_view_not_captured (source: src/main/webapp/resources/store/search/grn_return.xhtml@799)
  // TODO(nav): outcome "store_reprint_grn_return" unresolved: target_view_not_captured (source: src/main/webapp/resources/store/search/grn_return.xhtml@1149)
  // TODO(nav): outcome "store_reprint_grn_return" unresolved: target_view_not_captured (source: src/main/webapp/resources/store/search/grn_return.xhtml@1513)
  // TODO(nav): outcome "store_reprint_grn_return" unresolved: target_view_not_captured (source: src/main/webapp/resources/store/search/grn_return.xhtml@1873)
  // TODO(nav): outcome "store_reprint_grn_return" unresolved: target_view_not_captured (source: src/main/webapp/resources/store/search/grn_return.xhtml@3218)
  // TODO(nav): outcome "store_reprint_grn_return" unresolved: target_view_not_captured (source: src/main/webapp/resources/store/search/grn_return.xhtml@4424)
  // TODO(nav): outcome "store_reprint_grn_return" unresolved: target_view_not_captured (source: src/main/webapp/resources/store/search/grn_return.xhtml@4837)
}
