import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DesignComponentAssignmentControllerApi } from '../api/design-component-assignment-controller.api';
import { DesignComponentAssignmentControllerItemsView } from '../api/models';

@Component({
  selector: 'app-design-component-assignment-list',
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
      <!-- TODO(widget): p:dataTable bound to designComponentAssignmentController.items not emitted: table_attributes_unsupported (column:headerText, column:sortBy) -->
    </form>
  `,
})
export class DesignComponentAssignmentListComponent implements OnInit {
  protected readonly form = this.fb.nonNullable.group({
  });


  protected designComponentAssignmentController: { items: DesignComponentAssignmentControllerItemsView[] } = { items: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly designComponentAssignmentControllerApi: DesignComponentAssignmentControllerApi,
  ) {}
  // TODO(nav): outcome null -> no navigation, the page is shown again; action method delete(path): argument binding unproven, no call emitted (source: src/main/webapp/forms/design_component_assignment_list.xhtml)
  // TODO(nav): outcome "/forms/design_component_assignment_edit?faces-redirect=true" unresolved: target_view_not_captured; action method prepareEdit(path): argument binding unproven, no call emitted (source: src/main/webapp/forms/design_component_assignment_list.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.designComponentAssignmentControllerApi.getItems().subscribe({
      next: (value) => { this.designComponentAssignmentController.items = value;  },
      error: (error: unknown) => { console.error('designComponentAssignmentController.items', error); },
    });
  }
}
