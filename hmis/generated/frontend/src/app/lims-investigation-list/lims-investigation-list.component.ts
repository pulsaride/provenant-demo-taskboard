import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { InvestigationControllerApi } from '../api/investigation-controller.api';
import { InvestigationControllerInvestigationListDtosView } from '../api/models';

@Component({
  selector: 'app-lims-investigation-list',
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
      <!-- TODO(widget): p:dataTable bound to investigationController.investigationListDtos not emitted: table_attributes_unsupported (column:headerText, column:sortBy) -->
    </form>
  `,
})
export class LimsInvestigationListComponent implements OnInit {
  protected readonly form = this.fb.nonNullable.group({
  });


  protected investigationController: { investigationListDtos: InvestigationControllerInvestigationListDtosView[] } = { investigationListDtos: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly investigationControllerApi: InvestigationControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method navigateToManageInvestigation(path): argument binding unproven, no call emitted (source: src/main/webapp/admin/lims/investigation_list.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.investigationControllerApi.getInvestigationListDtos().subscribe({
      next: (value) => { this.investigationController.investigationListDtos = value;  },
      error: (error: unknown) => { console.error('investigationController.investigationListDtos', error); },
    });
  }
}
