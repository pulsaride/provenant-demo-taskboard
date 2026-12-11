import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-cc-original-bill-reprint',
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
      <!-- TODO(widget): ui:repeat bound to billSearch.bill not emitted: repeat_source_unproven -->
      <!-- TODO(widget): ui:repeat bound to billSearch.bill not emitted: repeat_source_unproven -->
      <!-- TODO(widget): ui:repeat bound to billSearch.bill not emitted: repeat_source_unproven -->
      <!-- TODO(widget): ui:repeat bound to billSearch.bill not emitted: repeat_source_unproven -->
      <button type="button" routerLink="/collecting-centre-view-cc-bill-view">collecting-centre-view-cc-bill-view</button>
      <button type="button" routerLink="/webapp-home">webapp-home</button>
    </form>
  `,
})
export class CcOriginalBillReprintComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
