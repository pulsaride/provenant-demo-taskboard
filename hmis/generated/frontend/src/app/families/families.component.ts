import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FamilyControllerApi } from '../api/family-controller.api';
import { FamilyControllerFamiliesView } from '../api/models';

@Component({
  selector: 'app-families',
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
      <!-- TODO(widget): p:dataTable bound to familyController.families not emitted: table_attributes_unsupported (column:sortBy) -->
    </form>
  `,
})
export class FamiliesComponent implements OnInit {
  protected readonly form = this.fb.nonNullable.group({
  });


  protected familyController: { families: FamilyControllerFamiliesView[] } = { families: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly familyControllerApi: FamilyControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.familyControllerApi.getFamilies().subscribe({
      next: (value) => { this.familyController.families = value;  },
      error: (error: unknown) => { console.error('familyController.families', error); },
    });
  }
}
