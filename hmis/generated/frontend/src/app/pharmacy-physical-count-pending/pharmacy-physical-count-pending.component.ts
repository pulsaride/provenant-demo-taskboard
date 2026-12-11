import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-pharmacy-physical-count-pending',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <form [formGroup]="form" data-legacy-body>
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
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:subcontent -->
      <!-- TODO(widget): p:dataTable bound to pharmacyStockTakeController.pendingPhysicalCounts not emitted: endpoint_not_available -->
      <button type="button" routerLink="/pharmacy-stock-take-list">pharmacy-stock-take-list</button>
    </form>
  `,
})
export class PharmacyPhysicalCountPendingComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
  // TODO(nav): outcome null -> no navigation, the page is shown again; action method viewPhysicalCountById(path): argument binding unproven, no call emitted (source: src/main/webapp/pharmacy/pharmacy_physical_count_pending.xhtml)
  // TODO(nav): outcome "/pharmacy/pharmacy_stock_take_review?faces-redirect=true" -> /pharmacy-stock-take-review; action method viewPhysicalCountById(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/pharmacy/pharmacy_physical_count_pending.xhtml)
}
