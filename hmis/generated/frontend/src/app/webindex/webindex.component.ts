import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-webindex',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <div class="row">
        <div class="col-12">
          <!-- TODO(widget): p:graphicImage bound to imageByUpWebContentId not emitted: widget_not_proven -->
        </div>
      </div>
      <div class="row">
        <div class="col-4">
          <div class="card m-3 h1">
            <div class="row my-auto">
              <div class="col-2 my-auto"><span class="material-symbols-outlined"> phone_in_talk </span></div>
              <div class="col-9 my-auto"><!-- TODO(ui_text): text_expression_not_carried --></div>
            </div>
          </div>
        </div>
        <div class="col-4">
          <!-- TODO(widget): p:graphicImage bound to imageByUpWebContentId not emitted: widget_not_proven -->
          <!-- TODO(ui_text): unescaped_output_not_carried -->
        </div>
        <div class="col-4">
          <div class="row ">
            <div class="col-2 my-auto"><span class="material-symbols-outlined mx-3"> phone_in_talk </span></div>
            <div class="col-9 my-auto "><span class="material-symbols-outlined"><!-- TODO(ui_text): unescaped_output_not_carried --></span></div>
          </div>
        </div>
      </div>
    </form>
  `,
})
export class WebindexComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
