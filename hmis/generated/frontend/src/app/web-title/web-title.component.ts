import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-web-title',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <header class="py-3 border-bottom">
        <div class="container d-flex flex-wrap justify-content-center">
          <!-- TODO(ui_text): anchor_not_carried:href_not_in_context -->
          <!-- TODO(widget): p:graphicImage bound to imageByUpWebContentId not emitted: widget_not_proven -->
          <ul class="nav">
            <li class="nav-item ">
              <!-- TODO(ui_text): label_not_extracted -->
              <select id="language" formControlName="language">
                @for (item of itemsOptions(); track $index) {
                  <option [ngValue]="item.value">{{ item.label }}</option>
                }
              </select>
            </li>
          </ul>
        </div>
      </header>
      <!-- TODO(f:ajax event=change process=cmbLang update=&#64;all) bound to language: ajax_update_search_expression:&#64;all -->
    </form>
  `,
})
export class WebTitleComponent {
  // TODO(options): populate from the legacy items property (declared List<WebLanguage>); not extracted yet
  protected readonly itemsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    language: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  constructor(private readonly fb: FormBuilder) {}
}
