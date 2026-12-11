import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-inward-bill-intrim-medicine-issue-table',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): table_source_not_modelled -->
      <!-- TODO(widget): call bound to billController.save not emitted: endpoint_not_available -->
      <button type="button" routerLink="/inward-pharmacy-reprint-bill-return-bht">inward-pharmacy-reprint-bill-return-bht</button>
      <button type="button" routerLink="/pharmacy-reprint-bill-sale-bht">pharmacy-reprint-bill-sale-bht</button>
      <!-- TODO(p:commandButton event=action process=commentContainer update=pageForm:pageMessages) bound to billController.save: ajax_update_target_unresolved:pageForm:pageMessages -->
    </form>
  `,
})
export class InwardBillIntrimMedicineIssueTableComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
