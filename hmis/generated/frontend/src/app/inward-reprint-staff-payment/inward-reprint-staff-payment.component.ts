import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-inward-reprint-staff-payment',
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
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:content -->
      <span>{{ displayValues.address }}</span>
      <span>{{ displayValues.ageAsString }}</span>
      <span>{{ displayValues.phone }}</span>
      <span>{{ displayValues.deptId }}</span>
      <span>{{ displayValues.paymentMethod }}</span>
      <!-- TODO(widget): p:dataTable bound to inwardSearch.billItems not emitted: table_attributes_unsupported (column:headerText) -->
      <button type="button" routerLink="/inward-bill-staff-payment-cancel">inward-bill-staff-payment-cancel</button>
      <!-- TODO(p:commandButton class=ui-badge-info event=action) bound to offset:8535: ajax_owner_not_emitted -->
    </form>
  `,
})
export class InwardReprintStaffPaymentComponent {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { address: string; ageAsString: string; phone: string; deptId: string; paymentMethod: unknown } = { address: '', ageAsString: '', phone: '', deptId: '', paymentMethod: null };
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
