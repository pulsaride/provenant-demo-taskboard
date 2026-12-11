import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-pharmacy-search-grn-return',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <div class="ui-panel pharma-search-results">
        <div class="ui-panel-titlebar">
          <span class="ui-panel-title">
            <div style="display:flex;justify-content:space-between;align-items:center;width:100%;"><span>GOOD RETURN NOTES</span><!-- TODO(ui_text): command_text_not_carried --></div>
          </span>
        </div>
        <div class="ui-panel-content">
          <div class="pharma-search-wrapper">
      <!-- TODO(widget): p:dataTable bound to pharmacyBillSearch.grnReturnSearchDtos not emitted: table_attributes_unsupported (column:sortBy, stickyHeader) -->
          </div>
        </div>
      </div>
    </form>
  `,
})
export class PharmacySearchGrnReturnComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
