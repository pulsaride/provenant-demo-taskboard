import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-mobile-template',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(ui_text): head_not_carried:meta -->
      <!-- TODO(ui_text): stylesheet_not_carried -->
      <!-- TODO(ui_text): stylesheet_not_carried -->
      <div id="top"></div>
      <div id="content" class="center_content"> Content </div>
      <div id="bottom"></div>
    </form>
  `,
})
export class MobileTemplateComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
