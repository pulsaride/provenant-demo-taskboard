import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-store-search-grn',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(widget): p:dataTable bound to searchController.bills not emitted: endpoint_not_available -->
    </form>
  `,
})
export class StoreSearchGrnComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
  // TODO(nav): outcome "store_reprint_grn" unresolved: target_view_not_captured (source: src/main/webapp/resources/store/search/grn.xhtml@794)
  // TODO(nav): outcome "store_reprint_grn" unresolved: target_view_not_captured (source: src/main/webapp/resources/store/search/grn.xhtml@1859)
  // TODO(nav): outcome "store_reprint_grn" unresolved: target_view_not_captured (source: src/main/webapp/resources/store/search/grn.xhtml@2218)
  // TODO(nav): outcome "store_reprint_grn" unresolved: target_view_not_captured (source: src/main/webapp/resources/store/search/grn.xhtml@2570)
  // TODO(nav): outcome "store_reprint_grn" unresolved: target_view_not_captured (source: src/main/webapp/resources/store/search/grn.xhtml@3097)
  // TODO(nav): outcome "store_reprint_grn" unresolved: target_view_not_captured (source: src/main/webapp/resources/store/search/grn.xhtml@3452)
  // TODO(nav): outcome "store_reprint_grn" unresolved: target_view_not_captured (source: src/main/webapp/resources/store/search/grn.xhtml@4790)
  // TODO(nav): outcome "store_reprint_grn" unresolved: target_view_not_captured (source: src/main/webapp/resources/store/search/grn.xhtml@5994)
  // TODO(nav): outcome "store_reprint_grn" unresolved: target_view_not_captured (source: src/main/webapp/resources/store/search/grn.xhtml@6400)
}
