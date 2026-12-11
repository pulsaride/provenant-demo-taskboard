import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { UploadControllerApi } from '../api/upload-controller.api';
import { UploadControllerItemsView } from '../api/models';

@Component({
  selector: 'app-inward-uploads',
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
            <th style="width: 50px">No</th>
            <th>Name</th>
            <th style="width: 100px">Actions</th>
          </tr>
        </thead>
        <tbody>
          @for (u of uploadController.items; track $index) {
            <tr>
              <td>
                  {{ $index + 1 }}
              </td>
              <td>
                  {{ u.webContent?.name }}
              </td>
              <td>
                  <!-- TODO(ui_text): tooltip_attribute_noted:hideDelay -->
                  <!-- TODO(ui_text): tooltip_attribute_noted:showDelay -->
                  <span title="Edit">
      <!-- TODO(widget): p:command bound to toViewDiagnosisCardTemplateUpload not emitted: row_command_not_carried:property_action_listener -->
                    <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener -->
                  </span>
              </td>
            </tr>
          }
        </tbody>
      </table>
      <!-- TODO(p:commandButton class=ui-button-warning event=action) bound to uploadController.toViewDiagnosisCardTemplateUpload: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class InwardUploadsComponent implements OnInit {
  protected readonly form = this.fb.nonNullable.group({
  });


  protected uploadController: { items: UploadControllerItemsView[] } = { items: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly uploadControllerApi: UploadControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.uploadControllerApi.getItems().subscribe({
      next: (value) => { this.uploadController.items = value;  },
      error: (error: unknown) => { console.error('uploadController.items', error); },
    });
  }
}
