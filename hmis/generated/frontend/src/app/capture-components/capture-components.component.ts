import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { CaptureComponentControllerApi } from '../api/capture-component-controller.api';
import { CaptureComponentControllerItemsView } from '../api/models';

@Component({
  selector: 'app-capture-components',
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
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Des</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          @for (i of captureComponentController.items; track $index) {
            <tr>
              <td>
                  {{ i.name }}
              </td>
              <td>
                  {{ i.description }}
              </td>
              <td>
      <!-- TODO(widget): p:command bound to navigateToEditCaptureComponent not emitted: row_command_not_carried:property_action_listener -->
                  <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener -->
              </td>
            </tr>
          }
        </tbody>
      </table>
    </form>
  `,
})
export class CaptureComponentsComponent implements OnInit {
  protected readonly form = this.fb.nonNullable.group({
  });


  protected captureComponentController: { items: CaptureComponentControllerItemsView[] } = { items: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly captureComponentControllerApi: CaptureComponentControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.captureComponentControllerApi.getItems().subscribe({
      next: (value) => { this.captureComponentController.items = value;  },
      error: (error: unknown) => { console.error('captureComponentController.items', error); },
    });
  }
}
