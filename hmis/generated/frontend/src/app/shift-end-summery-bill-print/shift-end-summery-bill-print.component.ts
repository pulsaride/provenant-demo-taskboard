import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-shift-end-summery-bill-print',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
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
      <label>Staff</label>
      <label class="mx-2">:</label>
      <span>{{ displayValues.nameWithTitle }}</span>
      <label>Shift Start Funds</label>
      <label>Start Date </label>
      <label class="mx-2">:</label>
      <span>{{ displayValues.billDate }}</span>
      <label>Start Time</label>
      <label class="mx-2">:</label>
      <span>{{ displayValues.billTime }}</span>
      <label>Start Total Value</label>
      <label class="mx-2">:</label>
      <label>Shift End Funds</label>
      <label>End Date </label>
      <label class="mx-2">:</label>
      <span>{{ displayValues.billDate }}</span>
      <label>End Time</label>
      <label class="mx-2">:</label>
      <span>{{ displayValues.billTime }}</span>
      <label>End Total Value</label>
      <label class="mx-2">:</label>
      <label>Starting Funds</label>
      <label>Start Funds </label>
      <label class="mx-2">:</label>
      <label>Additions (+)</label>
      <label>Transfered In</label>
      <label class="mx-2">:</label>
      <label>Bank Withdrawal</label>
      <label class="mx-2">:</label>
      <label>Billed Bill (In Shift)</label>
      <label class="mx-2">:</label>
      <label>Deductions (-)</label>
      <label>Transfered Out</label>
      <label class="mx-2">:</label>
      <label>Bank Deposits</label>
      <label class="mx-2">:</label>
      <label>Total Of End Shift Bill</label>
      <label class="mx-2">:</label>
      <!-- TODO(p:commandButton class=ui-button-info mx-2 event=action) bound to offset:18453: ajax_owner_not_emitted -->
    </form>
  `,
})
export class ShiftEndSummeryBillPrintComponent {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { nameWithTitle: string; billDate: string; billTime: string } = { nameWithTitle: '', billDate: '', billTime: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
