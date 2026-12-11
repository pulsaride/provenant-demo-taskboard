import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-pharmacy-search-grn',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <div class="ui-panel pharma-search-results">
        <div class="ui-panel-titlebar">
          <span class="ui-panel-title">
            <div style="display:flex;justify-content:space-between;align-items:center;width:100%;"><span>GOOD RECEIVE NOTE</span><!-- TODO(ui_text): command_text_not_carried --></div>
          </span>
        </div>
        <div class="ui-panel-content">
          <div class="pharma-search-wrapper">
      <!-- TODO(widget): p:dataTable bound to pharmacyBillSearch.grnSearchDtos not emitted: table_attributes_unsupported (column:sortBy, stickyHeader) -->
          </div>
        </div>
      </div>
    </form>
  `,
})
export class PharmacySearchGrnComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
  // TODO(nav): outcome (none) unresolved: action_method_non_literal_return; action method navigateToViewBillByAtomicBillTypeByBillId(path): argument binding unproven, no call emitted (source: src/main/webapp/resources/pharmacy/search/grn.xhtml)
}
