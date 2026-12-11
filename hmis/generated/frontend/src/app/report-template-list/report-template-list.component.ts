import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ReportTemplateControllerApi } from '../api/report-template-controller.api';
import { ReportTemplateControllerItemsView } from '../api/models';

@Component({
  selector: 'app-report-template-list',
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
            <th>Name</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          @for (t of reportTemplateController.items; track $index) {
            <tr>
              <td>
                  {{ t.name }}
              </td>
              <td>
                  {{ t.code }}
              </td>
              <td>
      <!-- TODO(widget): p:command bound to navigateToEditReportTemplate not emitted: row_command_not_carried:property_action_listener -->
                  <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener -->
      <!-- TODO(widget): p:command bound to navigateToGenerateReport not emitted: row_command_not_carried:property_action_listener -->
                  <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener -->
              </td>
            </tr>
          }
        </tbody>
      </table>
    </form>
  `,
})
export class ReportTemplateListComponent implements OnInit {
  protected readonly form = this.fb.nonNullable.group({
  });


  protected reportTemplateController: { items: ReportTemplateControllerItemsView[] } = { items: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly reportTemplateControllerApi: ReportTemplateControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.reportTemplateControllerApi.getItems().subscribe({
      next: (value) => { this.reportTemplateController.items = value;  },
      error: (error: unknown) => { console.error('reportTemplateController.items', error); },
    });
  }
}
